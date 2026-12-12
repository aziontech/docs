import { guideKind, type GuideKind } from './schema';
import type {
	Lang,
	Localized,
	LocalizedSegment,
	NavGroup,
	NavNode,
	NavRoot,
	NavTree,
	NavVideos,
	TopNav,
} from './schema';
import {
	CURRENT_VERSION,
	DEFAULT_VERSION_IDS,
	OPT_IN_VERSION_IDS,
	PLATFORM_VERSIONS,
	VERSION_IDS,
	coversListedVersions,
	sortVersions,
	withCurrentFallback,
	type PageAvailability,
	type PlatformVersion,
	type Stage,
} from './versions';

export interface PageFacts {
	permalink?: string;
	title?: string;
	description?: string;
	updated?: string;
	/** Frontmatter: the platform versions the page is compatible with; overrides its tree's. */
	versions?: PlatformVersion[];
	/** Frontmatter: the page's release stage; overrides its tree's. */
	stage?: Stage;
	/** Frontmatter: the equivalent page (a namespace) in each version where this page does not apply. */
	counterpart?: Partial<Record<PlatformVersion, string>>;
}

export type PageIndex = Map<string, Partial<Record<Lang, PageFacts>>>;

export interface MenuNode {
	id: string;
	label: string;
	icon?: string;
	href?: string;
	target?: '_self' | '_blank';
	tagValue?: string;
	opensTree?: string;
	/** Only when the row restricts: the page's own versions, else its tree's. Absent means every version. */
	versions?: PlatformVersion[];
	/** Only when the row's own page restricts by frontmatter, not when it merely inherits its tree's restriction. */
	ownVersions?: PlatformVersion[];
	/** Only when the row stands for a staged tree or a page that declares its own stage. */
	stage?: Stage;
	/** Where the row leads in a version its page does not cover: the page's counterpart there. */
	versionHrefs?: Partial<Record<PlatformVersion, string>>;
	children?: MenuNode[];
}

export interface MenuGroupNode {
	label?: string;
	items: MenuNode[];
}

export interface NavData {
	root: NavRoot;
	trees: Map<string, NavTree>;
	topnav?: TopNav;
	videos?: NavVideos;
	pages: PageIndex;
}

export interface SidebarHeader {
	title: string;
	href?: string;
	backHref: string;
	backLabel: string;
}

/** The level beneath a nested tree's own on the desktop drill stack: its parent tree. */
export interface SidebarParent {
	groups: MenuGroupNode[];
	title: string;
	href?: string;
	/** Id of the parent's row that opens the nested tree; the stack mounts through it. */
	drillId: string;
	/** The nested tree, so its rows can fill that level before every tree's menu loads. */
	tree: string;
}

export interface SidebarModel {
	groups: MenuGroupNode[];
	activeId: string;
	expandedIds: string[];
	treeId: string | null;
	header: SidebarHeader | null;
	catalog: MenuGroupNode[] | null;
	parent: SidebarParent | null;
}

export interface SidebarLabels {
	allProducts: string;
}

export interface NavLocation {
	treeId: string;
	nodeId: string;
	ancestors: string[];
	node: NavNode;
}

export type NavIndex = Map<string, NavLocation>;

export interface WalkEntry {
	tree: NavTree;
	group: NavGroup;
	groupIndex: number;
	node: NavNode;
	nodeId: string;
	ancestors: string[];
	segments: string[];
	depth: number;
}

export const DOCS_BASE: Record<Lang, string> = { en: 'documentation', 'pt-br': 'documentacao' };

/** The navigation JSON lives under the docs scope so the edge routes and purges it with the docs. */
export const sidebarTreesHref = (lang: Lang) => `/${lang}/${DOCS_BASE[lang]}/sidebar-trees.json`;

/** The label of the index row a dropdown that is itself a page gets: the page opens the dropdown. */
const OVERVIEW: Record<Lang, string> = { en: 'Overview', 'pt-br': 'Visão geral' };

export const COMING_SOON = 'documentation_coming_soon';

export function text(value: Localized | undefined, lang: Lang): string | undefined {
	if (!value) return undefined;
	return (lang === 'en' ? value.en : (value['pt-br'] ?? value.en)) || undefined;
}

export function segmentText(value: LocalizedSegment | undefined, lang: Lang): string | undefined {
	if (!value) return undefined;
	if (typeof value === 'string') return value;
	return (lang === 'en' ? value.en : (value['pt-br'] ?? value.en)) || undefined;
}

export function trimSlashes(value: string): string {
	return value.replace(/^\/+/, '').replace(/\/+$/, '');
}

export function withSlashes(value: string): string {
	const inner = trimSlashes(value);
	return inner ? `/${inner}/` : '/';
}

function slugify(value: string): string {
	return value
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

function pageFacts(data: NavData, namespace: string, lang: Lang): PageFacts | undefined {
	const entry = data.pages.get(namespace);
	if (!entry) return undefined;
	return entry[lang] ?? entry.en;
}

function hasOwnLanguage(data: NavData, namespace: string, lang: Lang): boolean {
	return Boolean(data.pages.get(namespace)?.[lang]?.permalink);
}

function lastSegment(permalink: string): string {
	const parts = trimSlashes(permalink).split('/');
	return parts[parts.length - 1] ?? '';
}

function nodeLabel(data: NavData, node: NavNode, lang: Lang): string {
	const explicit = text(node.label, lang);
	if (explicit) return explicit;
	if (node.tree) {
		const tree = data.trees.get(node.tree);
		if (tree) return text(tree.title, lang) ?? node.tree;
	}
	if (node.page) {
		const facts = pageFacts(data, node.page, lang);
		if (facts?.title) return facts.title;
		return node.page;
	}
	return node.tree ?? node.page ?? '';
}

function nodeHref(data: NavData, node: NavNode, lang: Lang, owner?: NavTree): string | undefined {
	// A row may land on a section of its target page: `hash` carries the heading's
	// slug, which rehype-slug derives from the heading text and keeps identical in
	// both locales when the heading is a product name. Order matters: path?query#hash.
	const withQuery = (href: string | undefined) => {
		if (!href) return href;
		const q = node.query ? `?${node.query}` : '';
		const h = node.hash ? `#${node.hash}` : '';
		return `${href}${q}${h}`;
	};

	if (node.href) return node.href;
	if (node.llms) return owner ? `${treeBase(owner, lang)}llms.txt` : undefined;
	if (node.home) return `/${lang}/${DOCS_BASE[lang]}/`;
	if (node.tree) {
		const tree = data.trees.get(node.tree);
		if (!tree) return undefined;
		if (tree.root) return pageHref(data, tree.root, lang);
		return pageHref(data, COMING_SOON, lang);
	}
	if (node.page) return withQuery(pageHref(data, node.page, lang));
	if (node.placeholder) return pageHref(data, COMING_SOON, lang);
	return undefined;
}

export function pageHref(data: NavData, namespace: string, lang: Lang): string | undefined {
	const own = data.pages.get(namespace)?.[lang]?.permalink;
	if (own) return `/${lang}${withSlashes(own)}`;
	const fallback = data.pages.get(namespace)?.en?.permalink;
	if (fallback) return `/en${withSlashes(fallback)}`;
	return undefined;
}

/** The section's URL base: where its llms.txt and its rootless index live. */
function treeBase(tree: NavTree, lang: Lang): string {
	return `/${lang}/${DOCS_BASE[lang]}/${trimSlashes(text(tree.path, lang) ?? tree.id)}/`;
}

export function treeHref(data: NavData, tree: NavTree, lang: Lang): string | undefined {
	if (tree.root) return pageHref(data, tree.root, lang);
	return treeBase(tree, lang);
}

function nodeIdentity(node: NavNode, lang: Lang, index: number): string {
	if (node.page) return node.page;
	if (node.tree) return `tree:${node.tree}`;
	if (node.href) return `href:${slugify(node.href)}`;
	if (node.llms) return 'llms';
	if (node.home) return 'home';
	const label = text(node.label, lang);
	return label ? slugify(label) : `row-${index}`;
}

export function walkTree(tree: NavTree, lang: Lang): WalkEntry[] {
	const out: WalkEntry[] = [];

	tree.groups.forEach((group, groupIndex) => {
		const visit = (
			nodes: NavNode[],
			ancestors: string[],
			parentId: string,
			segments: string[],
			depth: number
		) => {
			nodes.forEach((node, index) => {
				const nodeId = `${parentId}/${nodeIdentity(node, lang, index)}`;
				out.push({ tree, group, groupIndex, node, nodeId, ancestors, segments, depth });
				if (node.items?.length) {
					const own = segmentText(node.segment, lang);
					visit(
						node.items,
						[...ancestors, nodeId],
						nodeId,
						own ? [...segments, own] : segments,
						depth + 1
					);
				}
			});
		};
		const groupSegment = segmentText(group.segment, lang);
		visit(group.items, [], tree.id, groupSegment ? [groupSegment] : [], 1);
	});

	return out;
}

export function targetPermalink(data: NavData, entry: WalkEntry, lang: Lang): string | undefined {
	const { tree, node, segments } = entry;
	if (!node.page || node.linkOnly || node.placeholder) return undefined;

	const treePath = trimSlashes(text(tree.path, lang) ?? tree.id);
	if (tree.root && node.page === tree.root) return `/${DOCS_BASE[lang]}/${treePath}/`;

	const explicit = text(node.slug, lang);
	const segment = segmentText(node.segment, lang);
	const current =
		data.pages.get(node.page)?.[lang]?.permalink ?? data.pages.get(node.page)?.en?.permalink;
	const slug =
		segment && explicit
			? `${segment}/${explicit}`
			: (segment ??
				explicit ??
				(current ? lastSegment(current) : slugify(nodeLabel(data, node, lang))));

	return `/${[DOCS_BASE[lang], treePath, ...segments, slug].filter(Boolean).join('/')}/`;
}

export function buildNavIndex(data: NavData, lang: Lang): NavIndex {
	const byPermalink: NavIndex = new Map();

	for (const tree of data.trees.values()) {
		for (const entry of walkTree(tree, lang)) {
			const { node } = entry;
			if (!node.page || node.placeholder || node.linkOnly) continue;
			const href = pageHref(data, node.page, lang);
			if (!href || byPermalink.has(href)) continue;
			byPermalink.set(href, {
				treeId: tree.id,
				nodeId: entry.nodeId,
				ancestors: entry.ancestors,
				node,
			});
		}
	}

	return byPermalink;
}

function inlineTree(data: NavData, node: NavNode): NavTree | undefined {
	const tree = node.tree ? data.trees.get(node.tree) : undefined;
	return tree?.inline ? tree : undefined;
}

function openedTree(
	data: NavData,
	node: NavNode,
	href: string | undefined,
	ctx: MenuContext
): string | undefined {
	if (node.href || node.llms || node.home || node.placeholder || !href) return undefined;
	const target = ctx.index.get(normalize(href))?.treeId;
	if (!target || target === ctx.treeId) return undefined;
	return data.trees.get(target)?.inline ? undefined : target;
}

interface MenuContext {
	activePath: string;
	activeId: string;
	expanded: string[];
	comingSoonHref?: string;
	index: NavIndex;
	treeId: string | null;
}

/** The versions a row restricts to (page frontmatter, else the tree it sits in or opens); undefined = all. */
function nodeVersions(
	data: NavData,
	node: NavNode,
	lang: Lang,
	owner: NavTree | undefined
): PlatformVersion[] | undefined {
	const target = node.tree && !node.page ? data.trees.get(node.tree) : undefined;
	const declared =
		node.versions ??
		(node.page ? pageFacts(data, node.page, lang)?.versions : undefined) ??
		target?.versions ??
		(target ? undefined : owner?.versions);
	if (!declared?.length) return undefined;
	const sorted = sortVersions(declared);
	return coversListedVersions(sorted) ? undefined : sorted;
}

/** The stage a row shows: the tree it opens, or the page's own frontmatter stage. Never inherited by every row of a staged tree. */
function nodeStage(data: NavData, node: NavNode, lang: Lang): Stage | undefined {
	if (node.page) return pageFacts(data, node.page, lang)?.stage;
	return node.tree ? data.trees.get(node.tree)?.stage : undefined;
}

/**
 * The versions the row tags itself with: the ones its own page declares in frontmatter, only when
 * they leave out the current platform version, so `[v3, v4]` gets no tag. Undefined = no tag.
 */
function nodeOwnVersions(data: NavData, node: NavNode, lang: Lang): PlatformVersion[] | undefined {
	const declared = node.page ? pageFacts(data, node.page, lang)?.versions : undefined;
	if (!declared?.length) return undefined;
	const sorted = sortVersions(declared);
	if (coversListedVersions(sorted) || sorted.includes(CURRENT_VERSION)) return undefined;
	return sorted;
}

/** Where a link to a page leads in each version the page does not cover: its counterpart there. */
export function pageVersionHrefs(
	data: NavData,
	namespace: string,
	lang: Lang,
	owner?: NavTree
): Partial<Record<PlatformVersion, string>> | undefined {
	const facts = pageFacts(data, namespace, lang);
	if (!facts?.counterpart) return undefined;
	const covered = sortVersions(facts.versions ?? owner?.versions ?? DEFAULT_VERSION_IDS);
	const out: Partial<Record<PlatformVersion, string>> = {};
	for (const version of VERSION_IDS) {
		const target = covered.includes(version) ? undefined : facts.counterpart[version];
		const href = target ? pageHref(data, target, lang) : undefined;
		if (href) out[version] = href;
	}
	return Object.keys(out).length ? out : undefined;
}

/** A row's counterpart links: its page's, or those of the root page of the tree it opens. */
function rowVersionHrefs(
	data: NavData,
	node: NavNode,
	lang: Lang,
	owner: NavTree | undefined
): Partial<Record<PlatformVersion, string>> | undefined {
	if (node.page) return pageVersionHrefs(data, node.page, lang, owner);
	const target = node.tree ? data.trees.get(node.tree) : undefined;
	return target?.root ? pageVersionHrefs(data, target.root, lang, target) : undefined;
}

/** The counterpart links of the given hrefs, keyed by href, for links that follow the chosen version. */
export function resolveVersionLinks(
	data: NavData,
	lang: Lang,
	hrefs: readonly string[]
): Record<string, Partial<Record<PlatformVersion, string>>> {
	const wanted = new Set(hrefs.map(normalize));
	const out: Record<string, Partial<Record<PlatformVersion, string>>> = {};
	for (const namespace of data.pages.keys()) {
		const href = pageHref(data, namespace, lang);
		if (!href || !wanted.has(normalize(href))) continue;
		const links = pageVersionHrefs(data, namespace, lang);
		if (links) out[href] = links;
	}
	return out;
}

/** Whether a hidden row of another version stands in for a visible row of the current one. */
function replacesVisibleRow(
	data: NavData,
	node: NavNode,
	versions: PlatformVersion[] | undefined,
	lang: Lang,
	owner: NavTree | undefined
): boolean {
	if (!versions || versions.includes(CURRENT_VERSION) || !node.page || !owner) return false;
	const current = pageFacts(data, node.page, lang)?.counterpart?.[CURRENT_VERSION];
	if (!current) return false;
	const visible = (nodes: NavNode[] | undefined): boolean =>
		(nodes ?? []).some((row) => (row.page === current && !row.hidden) || visible(row.items));
	return owner.groups.some((group) => visible(group.items));
}

function toMenuNodes(
	data: NavData,
	nodes: NavNode[],
	lang: Lang,
	parentId: string,
	ctx: MenuContext,
	ancestors: string[],
	owner: NavTree | undefined = ctx.treeId ? data.trees.get(ctx.treeId) : undefined,
	parentPage?: string
): MenuNode[] {
	const out: MenuNode[] = [];

	nodes.forEach((node, index) => {
		const id = `${parentId}/${nodeIdentity(node, lang, index)}`;
		const label = nodeLabel(data, node, lang);
		if (!label) return;

		const versions = nodeVersions(data, node, lang, owner);
		const stage = nodeStage(data, node, lang);
		const ownVersions = nodeOwnVersions(data, node, lang);

		// A hidden row that stands in for the page of its own parent never shows: the parent's
		// Overview row leads to it through the parent's counterpart, and is the active row on it.
		const standsInForParent =
			node.hidden &&
			Boolean(node.page && parentPage) &&
			pageFacts(data, node.page!, lang)?.counterpart?.[CURRENT_VERSION] === parentPage;
		// A hidden row stays hidden, unless it exists only in another version and stands in for a
		// visible row of the current one: then the client shows it when that version is chosen.
		if (
			node.hidden &&
			(standsInForParent || !replacesVisibleRow(data, node, versions, lang, owner))
		) {
			const href = nodeHref(data, node, lang, owner);
			if (href && normalize(href) === ctx.activePath) {
				ctx.expanded.push(...ancestors);
				if (standsInForParent) ctx.activeId = `${parentId}__index`;
			}
			return;
		}

		const inlined = inlineTree(data, node);
		const rows = inlined ? inlined.groups.flatMap((group) => group.items) : node.items;
		const href = inlined ? undefined : nodeHref(data, node, lang, owner);
		const external = Boolean(node.href || node.llms);
		const children = rows?.length
			? toMenuNodes(data, rows, lang, id, ctx, [...ancestors, id], inlined ?? owner, node.page)
			: undefined;

		const claimsActive = Boolean(href) && href !== ctx.comingSoonHref;
		if (claimsActive && normalize(href!) === ctx.activePath) {
			if (!node.landing) ctx.activeId = children?.length ? `${id}__index` : id;
			ctx.expanded.push(...ancestors, ...(children?.length ? [id] : []));
		}

		const tagValue =
			node.tag ??
			(node.page && !hasOwnLanguage(data, node.page, lang) && lang !== 'en' ? 'EN' : undefined);

		const opensTree = openedTree(data, node, href, ctx);
		const versionHrefs = href && !external ? rowVersionHrefs(data, node, lang, owner) : undefined;
		// A page row also serves the opt-in versions it has no page of its own in; a link keeps its own.
		const served =
			versions && (node.page || node.tree)
				? withCurrentFallback(
						versions,
						(version) =>
							Boolean((versionHrefs ?? rowVersionHrefs(data, node, lang, owner))?.[version]),
						owner?.versions
					)
				: versions;

		if (children?.length) {
			// A parent stays in the menu of an opt-in version where its page has a counterpart: no row
			// can stand in for a parent, so its Overview row leads to the counterpart instead. A parent
			// of an opt-in version alone stays out of the other menus, even with a counterpart there.
			const parentVersions =
				served && versionHrefs
					? sortVersions([
							...new Set([
								...served,
								...(Object.keys(versionHrefs) as PlatformVersion[]).filter((version) =>
									OPT_IN_VERSION_IDS.includes(version)
								),
							]),
						])
					: served;
			if (href && !node.landing) {
				children.unshift({
					id: `${id}__index`,
					label: OVERVIEW[lang],
					href,
					target: external ? '_blank' : '_self',
					tagValue,
					opensTree,
					...(parentVersions && { versions: parentVersions }),
					...(ownVersions && { ownVersions }),
					...(stage && { stage }),
					...(versionHrefs && { versionHrefs }),
				});
			}
			out.push({
				id,
				label,
				icon: node.icon,
				children,
				...(parentVersions && { versions: parentVersions }),
				...(ownVersions && { ownVersions }),
				...(stage && { stage }),
			});
			return;
		}

		out.push({
			id,
			label,
			icon: node.icon,
			href,
			target: external ? '_blank' : '_self',
			tagValue,
			opensTree,
			...(served && { versions: served }),
			...(ownVersions && { ownVersions }),
			...(stage && { stage }),
			...(versionHrefs && { versionHrefs }),
		});
	});

	return out;
}

function normalize(pathname: string): string {
	return withSlashes(pathname.split('?')[0].split('#')[0]);
}

function groupsToMenu(
	data: NavData,
	groups: NavGroup[],
	lang: Lang,
	idPrefix: string,
	ctx: MenuContext
): MenuGroupNode[] {
	return groups
		.map((group) => ({
			label: text(group.label, lang),
			items: toMenuNodes(data, group.items, lang, idPrefix, ctx, []),
		}))
		.filter((group) => group.items.length > 0);
}

function withSectionTitle(groups: MenuGroupNode[], title: string | undefined): MenuGroupNode[] {
	if (!title || groups.length === 0 || groups[0].label) return groups;
	return [{ ...groups[0], label: title }, ...groups.slice(1)];
}

export function resolveTreeMenus(
	data: NavData,
	index: NavIndex,
	lang: Lang
): Record<string, MenuGroupNode[]> {
	const comingSoonHref = pageHref(data, COMING_SOON, lang);
	const out: Record<string, MenuGroupNode[]> = {};

	for (const tree of data.trees.values()) {
		if (tree.inline) continue;
		const groups = groupsToMenu(data, tree.groups, lang, tree.id, {
			activePath: '',
			activeId: '',
			expanded: [],
			comingSoonHref,
			index,
			treeId: tree.id,
		});
		out[tree.id] = withSectionTitle(groups, text(tree.title, lang));
	}

	return out;
}

export function resolveSidebar(
	data: NavData,
	index: NavIndex,
	pathname: string,
	lang: Lang,
	labels: SidebarLabels
): SidebarModel {
	const activePath = normalize(pathname);
	const location = index.get(activePath);
	const located = location ? data.trees.get(location.treeId) : undefined;
	const tree = located?.inline ? undefined : located;

	const ctx: MenuContext = {
		activePath,
		activeId: '',
		expanded: [],
		comingSoonHref: pageHref(data, COMING_SOON, lang),
		index,
		treeId: tree?.id ?? null,
	};

	if (!tree) {
		const groups = groupsToMenu(data, data.root.groups, lang, 'root', ctx);
		return {
			groups,
			activeId: ctx.activeId,
			expandedIds: unique(ctx.expanded),
			treeId: null,
			header: null,
			catalog: null,
			parent: null,
		};
	}

	const back = backRow(data, tree, lang, labels);
	const groups = withSectionTitle(
		groupsToMenu(data, tree.groups, lang, tree.id, ctx),
		text(tree.title, lang)
	);
	const catalog = groupsToMenu(data, data.root.groups, lang, 'root', {
		activePath,
		activeId: '',
		expanded: [],
		comingSoonHref: ctx.comingSoonHref,
		index,
		treeId: null,
	});

	return {
		groups,
		activeId: ctx.activeId,
		expandedIds: unique(ctx.expanded),
		treeId: tree.id,
		header: {
			title: text(tree.title, lang) ?? tree.id,
			href: tree.root ? pageHref(data, tree.root, lang) : undefined,
			backHref: back?.href ?? `/${lang}/${DOCS_BASE[lang]}/`,
			backLabel: back?.label ?? labels.allProducts,
		},
		catalog,
		parent: parentLevel(data, index, tree, lang, ctx.comingSoonHref),
	};
}

/**
 * A tree nested under another (each developer tool under the hub) mounts one level deeper on
 * desktop, so Back steps to the parent before the docs root. Null when no parent row opens it.
 */
function parentLevel(
	data: NavData,
	index: NavIndex,
	tree: NavTree,
	lang: Lang,
	comingSoonHref: string | undefined
): SidebarParent | null {
	const parent = tree.parent && tree.parent !== 'root' ? data.trees.get(tree.parent) : undefined;
	if (!parent || parent.inline) return null;

	const title = text(parent.title, lang) ?? parent.id;
	const groups = withSectionTitle(
		groupsToMenu(data, parent.groups, lang, parent.id, {
			activePath: '',
			activeId: '',
			expanded: [],
			comingSoonHref,
			index,
			treeId: parent.id,
		}),
		title
	);

	const opener = (nodes: MenuNode[]): string | undefined => {
		for (const node of nodes) {
			if (node.opensTree === tree.id) return node.id;
			const nested = node.children && opener(node.children);
			if (nested) return nested;
		}
		return undefined;
	};
	const drillId = groups.map((group) => opener(group.items)).find(Boolean);
	if (!drillId) return null;

	return {
		groups,
		title,
		href: parent.root ? pageHref(data, parent.root, lang) : undefined,
		drillId,
		tree: tree.id,
	};
}

function backRow(
	data: NavData,
	tree: NavTree,
	lang: Lang,
	labels: SidebarLabels
): MenuNode | undefined {
	const parentId = tree.parent || 'root';
	if (parentId === 'root') {
		return {
			id: `${tree.id}#back`,
			label: labels.allProducts,
			icon: 'pi pi-arrow-left',
			href: `/${lang}/${DOCS_BASE[lang]}/`,
			target: '_self',
		};
	}
	const parent = data.trees.get(parentId);
	if (!parent) return undefined;
	const href = parent.root ? pageHref(data, parent.root, lang) : pageHref(data, COMING_SOON, lang);
	return {
		id: `${tree.id}#back`,
		label: text(parent.title, lang) ?? parentId,
		icon: 'pi pi-arrow-left',
		href,
		target: '_self',
	};
}

function unique(values: string[]): string[] {
	return [...new Set(values)];
}

export interface TopNavEntry {
	label: string;
	href?: string;
	description?: string;
}

export interface TopNavColumn {
	label: string;
	items: TopNavEntry[];
}

export interface TopNavModel {
	products: TopNavColumn[];
	devtools: TopNavColumn[];
	devtoolsHome?: TopNavEntry;
	guides?: TopNavEntry;
}

export function buildTopNav(data: NavData, lang: Lang): TopNavModel | null {
	const config = data.topnav;
	if (!config) return null;

	const entry = (treeId: string): TopNavEntry | undefined => {
		const tree = data.trees.get(treeId);
		if (!tree) return undefined;
		return {
			label: text(tree.title, lang) ?? treeId,
			href: treeHref(data, tree, lang),
			description: text(tree.description, lang),
		};
	};

	// A hub landing sits under a trigger (desktop) and a directory row (mobile) that already
	// carry the hub's title, so it takes the label the hub tree gives its own root row
	// ("Overview"); the tree title would only repeat its parent.
	const hubEntry = (treeId: string): TopNavEntry | undefined => {
		const base = entry(treeId);
		const tree = data.trees.get(treeId);
		if (!base || !tree?.root) return base;
		const rootRow = walkTree(tree, lang).find((row) => row.node.page === tree.root);
		return rootRow ? { ...base, label: nodeLabel(data, rootRow.node, lang) } : base;
	};

	const columns = (list: typeof config.products): TopNavColumn[] =>
		list.map((column) => ({
			label: text(column.label, lang) ?? '',
			items: column.items.map((item) => entry(item.tree)).filter(Boolean) as TopNavEntry[],
		}));

	return {
		products: columns(config.products),
		devtools: columns(config.devtools),
		devtoolsHome: config.devtoolsHome ? hubEntry(config.devtoolsHome) : undefined,
		guides: entry(config.guides),
	};
}

export interface HubTool extends TopNavEntry {
	/** The tool's tree id, which keys its presentation (icon, call-to-action label) on the hub page. */
	id: string;
}

export interface HubGroup {
	label: string;
	/** The anchor id of the group's title on the hub page, derived from the label. */
	slug: string;
	/** A language-independent key for the group: its English URL segment, else its English label slug. */
	key: string;
	items: HubTool[];
}

/** A hub tree's rows, in the labeled sections its rail shows: a labeled group (Developer tools)
 * or a dropdown row inside an unlabeled group (Use Cases); the Overview row is skipped. A row
 * that points at a tree yields that tree's root; a row that points at a page yields the page.
 * Cross-links and placeholders are not the hub's own rows. */
export function buildHubDirectory(data: NavData, treeId: string, lang: Lang): HubGroup[] {
	const hub = data.trees.get(treeId);
	if (!hub) return [];
	const sections: NavGroup[] = hub.groups.flatMap((group) =>
		group.label
			? [group]
			: group.items
					.filter((row) => row.label && row.items?.length)
					.map((row) => ({ label: row.label, segment: row.segment, items: row.items ?? [] }))
	);
	return sections
		.map((group) => ({
			label: text(group.label, lang) ?? '',
			slug: slugify(text(group.label, lang) ?? ''),
			key: segmentText(group.segment, 'en') ?? slugify(text(group.label, 'en') ?? ''),
			items: group.items.flatMap((row): HubTool[] => {
				const tree = row.tree ? data.trees.get(row.tree) : undefined;
				if (tree) {
					return [
						{
							id: tree.id,
							label: nodeLabel(data, row, lang),
							href: treeHref(data, tree, lang),
							description: rowDescription(data, row, lang),
						},
					];
				}
				if (!row.page || row.linkOnly || row.placeholder || row.hidden || row.page === hub.root)
					return [];
				const href = pageHref(data, row.page, lang);
				if (!href) return [];
				return [
					{
						id: row.page,
						label: nodeLabel(data, row, lang),
						href,
						description: rowDescription(data, row, lang),
					},
				];
			}),
		}))
		.filter((group) => group.label && group.items.length > 0);
}

function rowDescription(data: NavData, row: NavNode, lang: Lang): string | undefined {
	const tree = row.tree ? data.trees.get(row.tree) : undefined;
	if (tree) return text(tree.description, lang);
	if (row.page) return pageFacts(data, row.page, lang)?.description || undefined;
	return text(row.description, lang);
}

export interface HubListEntry {
	label: string;
	href: string;
	description?: string;
	target: '_self' | '_blank';
}

export function resolveHubList(
	data: NavData,
	index: NavIndex,
	pathname: string,
	lang: Lang
): HubListEntry[] | undefined {
	const location = index.get(normalize(pathname));
	if (!location?.node.landing) return undefined;

	const owner = data.trees.get(location.treeId);
	return (location.node.items ?? []).flatMap((row): HubListEntry[] => {
		if (row.hidden || row.placeholder) return [];
		const href = nodeHref(data, row, lang, owner);
		if (!href) return [];
		return [
			{
				label: nodeLabel(data, row, lang),
				href,
				description: rowDescription(data, row, lang),
				target: row.href || row.llms ? '_blank' : '_self',
			},
		];
	});
}

/**
 * What a page tells the version select and the page header: its compatible versions (its own,
 * else its tree's, else every version that is not opt-in), its stage, and where each incompatible version's equivalent lives.
 */
export function resolvePageAvailability(
	data: NavData,
	index: NavIndex,
	pathname: string,
	lang: Lang
): PageAvailability {
	const activePath = normalize(pathname);
	const location = index.get(activePath);
	const tree = location ? data.trees.get(location.treeId) : undefined;

	let namespace = location?.node.page;
	if (!namespace) {
		for (const [key, entry] of data.pages) {
			const permalink = entry[lang]?.permalink ?? entry.en?.permalink;
			if (permalink && `/${lang}${withSlashes(permalink)}` === activePath) {
				namespace = key;
				break;
			}
		}
	}
	const facts = namespace ? pageFacts(data, namespace, lang) : undefined;

	const declaredVersions = facts?.versions ?? tree?.versions;
	const versions = sortVersions(declaredVersions ?? DEFAULT_VERSION_IDS);
	const stage = facts?.stage ?? tree?.stage;

	const counterparts: PageAvailability['counterparts'] = {};
	for (const version of VERSION_IDS) {
		if (versions.includes(version)) continue;
		const pageTarget = facts?.counterpart?.[version];
		if (pageTarget) {
			const href = pageHref(data, pageTarget, lang);
			if (href) {
				counterparts[version] = {
					href,
					label: pageFacts(data, pageTarget, lang)?.title ?? pageTarget,
				};
				continue;
			}
		}
		const treeTarget = tree?.counterpart?.[version];
		const target = treeTarget ? data.trees.get(treeTarget) : undefined;
		const href = target ? treeHref(data, target, lang) : undefined;
		if (target && href)
			counterparts[version] = { href, label: text(target.title, lang) ?? target.id };
	}

	// A version names its own home page; the others land on the docs home of the language.
	const home = `/${lang}/${DOCS_BASE[lang]}/`;
	const homes = Object.fromEntries(
		PLATFORM_VERSIONS.map((entry) => [
			entry.id,
			('home' in entry ? pageHref(data, entry.home, lang) : undefined) ?? home,
		])
	) as Record<PlatformVersion, string>;

	return {
		versions,
		serves: withCurrentFallback(
			versions,
			(version) => Boolean(counterparts[version]),
			tree?.versions
		),
		declared: declaredVersions !== undefined,
		...(stage && { stage }),
		counterparts,
		homes,
	};
}

export interface Crumb {
	label: string;
	url?: string;
}

export function resolveBreadcrumb(
	data: NavData,
	index: NavIndex,
	pathname: string,
	lang: Lang
): Crumb[] {
	const activePath = normalize(pathname);
	const location = index.get(activePath);
	if (!location) return [];

	const tree = data.trees.get(location.treeId);
	if (!tree) return [];

	const crumbs: Crumb[] = [
		{
			label: text(tree.title, lang) ?? tree.id,
			url: tree.root ? pageHref(data, tree.root, lang) : undefined,
		},
	];

	const byId = new Map(walkTree(tree, lang).map((entry) => [entry.nodeId, entry]));
	for (const ancestorId of location.ancestors) {
		const ancestor = byId.get(ancestorId);
		if (!ancestor) continue;
		crumbs.push({
			label: nodeLabel(data, ancestor.node, lang),
			url: ancestor.node.page ? pageHref(data, ancestor.node.page, lang) : undefined,
		});
	}

	const self = byId.get(location.nodeId);
	if (self) crumbs.push({ label: nodeLabel(data, self.node, lang), url: activePath });

	return crumbs;
}

export interface Neighbour {
	text: string;
	link: string;
}

export function resolveNeighbours(
	data: NavData,
	index: NavIndex,
	pathname: string,
	lang: Lang
): { previous?: Neighbour; next?: Neighbour } {
	const activePath = normalize(pathname);
	const location = index.get(activePath);
	if (!location) return {};

	const tree = data.trees.get(location.treeId);
	if (!tree) return {};

	const leaves = walkTree(tree, lang)
		.filter(
			(entry) =>
				entry.node.page &&
				!entry.node.placeholder &&
				!entry.node.linkOnly &&
				!entry.node.hidden &&
				!entry.node.landing
		)
		.map((entry) => ({
			nodeId: entry.nodeId,
			text: nodeLabel(data, entry.node, lang),
			link: pageHref(data, entry.node.page!, lang),
			serves: rowServes(data, entry.node, lang, tree),
		}))
		.filter((leaf): leaf is Neighbour & { nodeId: string; serves: PlatformVersion[] | undefined } =>
			Boolean(leaf.link)
		);

	const at = leaves.findIndex((leaf) => leaf.nodeId === location.nodeId);
	if (at === -1) return {};

	const own = leaves[at].serves;
	const readsCurrent = !own || own.includes(CURRENT_VERSION);
	const readable = (leaf: (typeof leaves)[number]) =>
		!leaf.serves ||
		(readsCurrent
			? !leaf.serves.every((version) => OPT_IN_VERSION_IDS.includes(version))
			: own.every((version) => leaf.serves!.includes(version)));
	const pick = (leaf: (typeof leaves)[number] | undefined) =>
		leaf ? { text: leaf.text, link: leaf.link } : undefined;

	return {
		previous: pick(leaves.slice(0, at).filter(readable).at(-1)),
		next: pick(leaves.slice(at + 1).find(readable)),
	};
}

function rowServes(
	data: NavData,
	node: NavNode,
	lang: Lang,
	owner: NavTree
): PlatformVersion[] | undefined {
	const versions = nodeVersions(data, node, lang, owner);
	return (
		versions &&
		withCurrentFallback(
			versions,
			(version) => Boolean(rowVersionHrefs(data, node, lang, owner)?.[version]),
			owner.versions
		)
	);
}

export function buildDirectory(
	data: NavData,
	lang: Lang,
	labels: { reference: string; guides: string; devtools: string }
): MenuGroupNode[] {
	const model = buildTopNav(data, lang);
	if (!model) return [];

	const entryNode = (entry: TopNavEntry, id: string): MenuNode => ({
		id,
		label: entry.label,
		href: entry.href,
		target: '_self',
	});

	const groups: MenuGroupNode[] = [];

	const rest: MenuNode[] = [
		{
			id: 'directory/reference',
			label: labels.reference,
			href: `/${lang}/${DOCS_BASE[lang]}/`,
			target: '_self',
		},
	];
	if (model.guides?.href) {
		rest.push({
			id: 'directory/guides',
			label: labels.guides,
			href: model.guides.href,
			target: '_self',
		});
	}
	if (model.devtools.length) {
		const tools = model.devtools.flatMap((column) => column.items);
		// The hub landing leads the list; buildTopNav already names it after the hub root row.
		const home: MenuNode[] = model.devtoolsHome?.href
			? [entryNode(model.devtoolsHome, 'directory/devtools/home')]
			: [];
		rest.push({
			id: 'directory/devtools',
			label: labels.devtools,
			children: [
				...home,
				...tools.map((tool, index) => entryNode(tool, `directory/devtools/${index}`)),
			],
		});
	}
	if (rest.length) groups.push({ items: rest });

	return groups;
}

export type { GuideKind };

const GUIDE_KINDS: GuideKind[] = guideKind.options;

export interface CatalogEntry {
	label: string;
	href: string;
	/** The page's namespace; unset on a video. */
	page?: string;
	description?: string;
	kind: GuideKind;
	products: string[];
	topic: string;
	updated?: string;
	external?: boolean;
	/** Set when the entry is a video rather than a page; the kind says what it teaches. */
	format?: 'video';
	/** The versions the page declares, only when it is restricted to a subset of them. */
	versions?: PlatformVersion[];
}

export interface GuidesHomeModel {
	entries: CatalogEntry[];
	kinds: GuideKind[];
	products: { id: string; label: string }[];
}

/** Every id a catalog row may be tagged with, and its label: a tree, or a Product that owns no tree
 * because it lives as a dropdown row (`product`) inside its Platform resource. A tree wins over a row. */
export function productLabels(data: NavData, lang: Lang): Map<string, string> {
	const out = new Map<string, string>();
	for (const tree of data.trees.values()) out.set(tree.id, text(tree.title, lang) ?? tree.id);
	for (const tree of data.trees.values()) {
		for (const { node } of walkTree(tree, lang)) {
			if (node.product && !out.has(node.product))
				out.set(node.product, nodeLabel(data, node, lang));
		}
	}
	return out;
}

/** The catalog ids a Guides and tutorials hub lists: the id itself and, when it names a tree, every
 * Product nested in that tree as a dropdown row (`product`), so a resource hub lists its Products' guides. */
export function productFamily(data: NavData, id: string): string[] {
	const tree = data.trees.get(id);
	if (!tree) return [id];
	const nested = walkTree(tree, 'en').flatMap(({ node }) => (node.product ? [node.product] : []));
	return [...new Set([id, ...nested])];
}

export function buildGuidesHome(data: NavData, treeId: string, lang: Lang): GuidesHomeModel {
	const tree = data.trees.get(treeId);
	const entries: CatalogEntry[] = [];
	const tagged = new Set<string>();
	const labels = productLabels(data, lang);
	const productLabel = (id: string) => labels.get(id) ?? id;

	const push = (entry: CatalogEntry) => {
		for (const product of entry.products) tagged.add(product);
		entries.push(entry);
	};

	for (const group of tree?.groups ?? []) {
		for (const area of group.items) {
			const areaLabel = nodeLabel(data, area, lang);
			for (const sub of area.items ?? []) {
				for (const row of sub.items ?? []) {
					if (!row.page) continue;
					const href = pageHref(data, row.page, lang);
					if (!href) continue;
					const products = row.products ?? [];
					const facts = pageFacts(data, row.page, lang);
					const versions =
						facts?.versions && !coversListedVersions(facts.versions) ? facts.versions : undefined;
					push({
						label: nodeLabel(data, row, lang),
						href,
						page: row.page,
						description: facts?.description,
						...(versions && { versions }),
						kind: row.kind ?? sub.kind ?? area.kind ?? 'tutorial',
						products,
						topic: products[0] ? productLabel(products[0]) : areaLabel,
						updated: facts?.updated,
					});
				}
			}
		}
	}

	for (const video of data.videos ?? []) {
		const products = video.products ?? [];
		push({
			label: text(video.title, lang) ?? video.href,
			href: video.href,
			description: text(video.description, lang),
			kind: video.kind ?? 'tutorial',
			products,
			topic: products[0] ? productLabel(products[0]) : 'YouTube',
			external: true,
			format: 'video',
		});
	}

	entries.sort((a, b) => a.label.localeCompare(b.label, lang));
	const present = new Set(entries.map((entry) => entry.kind));

	return {
		entries,
		kinds: GUIDE_KINDS.filter((kind) => present.has(kind)),
		products: [...tagged]
			.map((id) => ({ id, label: productLabel(id) }))
			.sort((a, b) => a.label.localeCompare(b.label, lang)),
	};
}
