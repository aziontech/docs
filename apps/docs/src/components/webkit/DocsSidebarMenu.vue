<template>
	<MenuRoot
		v-if="visibleGroups.length || levelGroups.length || pushedDrill"
		:key="drilled ? 'level' : 'flat'"
		ref="menuRef"
		v-model:expanded="expanded"
		v-model:path="path"
		:role="presentation ? 'presentation' : undefined"
		:aria-label="ariaLabel"
	>
		<MenuBack>{{ backText }}</MenuBack>
		<MenuGroup v-if="flatBack">
			<MenuItem
				:label="flatBackText"
				icon="pi pi-chevron-left"
				:href="backHref"
				@click="onFlatBack"
			/>
		</MenuGroup>

		<MenuGroup
			v-for="(group, index) in rootGroups"
			:key="group.label ?? index"
			:label="group.label ?? ''"
		>
			<DocsSidebarRows
				:nodes="group.items"
				:active-id="activeId"
				:trees="visibleTrees"
				:drillable="drillable"
				:no-matches-label="noMatchesLabel"
				:stage-labels="stages"
				:version-labels="versionLabels"
				@navigate="onNavigate"
			/>
		</MenuGroup>

		<MenuGroup v-if="levelGroups.length">
			<MenuSub :data-node-id="LEVEL_ID">
				<MenuSubTrigger kind="drill" :label="baseLabel" />
				<MenuSubContent>
					<MenuGroup
						v-for="(group, index) in levelGroups"
						:key="group.label ?? index"
						:label="group.label ?? ''"
					>
						<DocsSidebarRows
							:nodes="group.items"
							:active-id="activeId"
							:trees="visibleTrees"
							:drillable="drillable"
							:no-matches-label="noMatchesLabel"
							:stage-labels="stages"
							:version-labels="versionLabels"
							@navigate="onNavigate"
						/>
					</MenuGroup>
				</MenuSubContent>
			</MenuSub>
		</MenuGroup>
	</MenuRoot>
	<p v-else class="px-(--spacing-sm) py-(--spacing-xs) text-body-sm text-(--text-muted)">
		{{ noMatchesLabel }}
	</p>
</template>

<script setup lang="ts">
import MenuBack from '@aziontech/webkit/menu-back';
import MenuGroup from '@aziontech/webkit/menu-group';
import MenuItem from '@aziontech/webkit/menu-item';
import MenuRoot from '@aziontech/webkit/menu-root';
import MenuSub from '@aziontech/webkit/menu-sub';
import MenuSubContent from '@aziontech/webkit/menu-sub-content';
import MenuSubTrigger from '@aziontech/webkit/menu-sub-trigger';
import { computed, nextTick, onMounted, ref, watch } from 'vue';

import DocsSidebarRows from './DocsSidebarRows.vue';

import type { PlatformVersion, Stage } from '~/nav/versions';

import type { MenuGroupNode, MenuNode, SidebarParent } from '~/nav/resolve';

interface Props {
	/** The menu's groups, already resolved for this language. */
	groups: MenuGroupNode[];
	/** Id of the row for the page being read. */
	activeId?: string;
	/** Rows expanded on first render. */
	initialExpanded?: string[];
	/** Accessible name for the menu. */
	ariaLabel?: string;
	/** Renders as presentation, for a host that owns the landmark. */
	presentation?: boolean;
	/** Free-text filter applied to row labels. */
	filter?: string;
	/** Shown when the filter matches nothing. */
	noMatchesLabel?: string;
	catalogGroups?: MenuGroupNode[] | null;
	/** Where to fetch the menu of every tree a row can open. */
	treesHref?: string;
	backLabel?: string;
	/** Names a destination that is not the docs root; "{name}" is the level popped back to. */
	backToPattern?: string;
	levelLabel?: string;
	levelHref?: string;
	/** Where the way back leads without script: the docs root, or the parent tree's page. */
	backHref?: string;
	/** A nested tree's parent: the level the page's own tree is pushed onto, above the catalog. */
	parentLevel?: SidebarParent | null;
	/** The platform version whose rows show; the host owns the choice and passes it in. */
	version?: PlatformVersion;
	/** Words for the stage tags. */
	stageLabels?: Record<Stage, string>;
	/** Short names for the version tags (`v3`, `v4`). */
	versionLabels?: Record<PlatformVersion, string>;
}

const props = withDefaults(defineProps<Props>(), {
	activeId: '',
	initialExpanded: () => [],
	ariaLabel: 'Menu',
	presentation: false,
	filter: '',
	noMatchesLabel: 'No rows match.',
	catalogGroups: null,
	treesHref: '',
	backLabel: '',
	backToPattern: 'Back to {name}',
	levelLabel: '',
	levelHref: '',
	backHref: '',
	parentLevel: null,
	version: 'v4',
	stageLabels: () => ({
		experimental: 'Experimental',
		preview: 'Preview',
		deprecated: 'Deprecated',
	}),
	versionLabels: () => ({ v3: 'v3.x', v4: 'v4.x', v6: 'v6.x' }),
});

const query = computed(() => props.filter.trim().toLowerCase());

// The server renders with the page's version, or the current one when the page covers several, so
// rows of another version are already out of the served markup; a stored choice reaches this prop
// in the mount tick.
const stages = computed(() => props.stageLabels);
const versionLabels = computed(() => props.versionLabels);

/** No restriction (absent or empty) means every version. */
const matchesVersion = (versions: PlatformVersion[] | undefined) =>
	!versions || versions.length === 0 || versions.includes(props.version);

/**
 * Rows that apply to the chosen version. The page being read defines the version, so its own row
 * and the rows above it always match; nothing needs holding in place.
 */
function byVersion(nodes: MenuNode[]): MenuNode[] {
	return nodes.flatMap((source) => {
		if (!matchesVersion(source.versions)) return [];
		// A row whose page has a counterpart in the chosen version leads there.
		const swapped = source.versionHrefs?.[props.version];
		const node = swapped ? { ...source, href: swapped } : source;
		if (!node.children?.length) return [node];
		const children = byVersion(node.children);
		if (children.length) return [{ ...node, children }];
		// A parent whose rows are all out stays only as the link it is, never as an empty fold.
		return node.href ? [{ ...node, children: undefined }] : [];
	});
}

function groupsByVersion(groups: MenuGroupNode[] | null | undefined): MenuGroupNode[] {
	return (groups ?? [])
		.map((group) => ({ ...group, items: byVersion(group.items) }))
		.filter((group) => group.items.length > 0);
}

const pageGroups = computed(() => groupsByVersion(props.groups));
const catalog = computed(() => (props.catalogGroups ? groupsByVersion(props.catalogGroups) : null));
const fetchedTrees = computed<Record<string, MenuGroupNode[]>>(() =>
	Object.fromEntries(
		Object.entries(trees.value).map(([id, groups]) => [id, groupsByVersion(groups)])
	)
);

const path = ref<string[]>([]);
const drilled = ref(false);

function prune(nodes: MenuNode[]): MenuNode[] {
	return nodes.flatMap((node) => {
		if (path.value.includes(node.id)) return [node];
		const own = node.label.toLowerCase().includes(query.value);
		const kids = node.children ? prune(node.children) : [];
		if (own) return [node];
		if (kids.length) return [{ ...node, children: kids }];
		return [];
	});
}

const visibleGroups = computed(() => {
	if (!query.value) return pageGroups.value;
	return pageGroups.value
		.map((group) => ({ ...group, items: prune(group.items) }))
		.filter((group) => group.items.length > 0);
});

const LEVEL_ID = 'docs-sidebar-level';

const trees = ref<Record<string, MenuGroupNode[]>>({});
const treesStatus = ref<'idle' | 'loading' | 'ready' | 'error'>('idle');

/** A failed load drops the drill affordance, so no row offers a level it cannot open. */
const drillable = computed(() => treesStatus.value !== 'error');

watch(drillable, (able) => {
	if (!able) path.value = drilled.value ? [LEVEL_ID] : [];
});

function loadTrees() {
	if (!props.treesHref || treesStatus.value === 'loading' || treesStatus.value === 'ready') return;
	treesStatus.value = 'loading';
	fetch(props.treesHref)
		.then((response) => (response.ok ? response.json() : Promise.reject(new Error('unavailable'))))
		.then((data) => {
			trees.value = data as Record<string, MenuGroupNode[]>;
			treesStatus.value = 'ready';
		})
		.catch(() => {
			treesStatus.value = 'error';
		});
}

const visibleTrees = computed<Record<string, MenuGroupNode[]>>(() => {
	if (!query.value) return fetchedTrees.value;
	const out: Record<string, MenuGroupNode[]> = {};
	for (const [id, groups] of Object.entries(fetchedTrees.value)) {
		out[id] = groups
			.map((group) => ({ ...group, items: prune(group.items) }))
			.filter((group) => group.items.length > 0);
	}
	return out;
});

const hasCatalog = computed(() => Boolean(catalog.value?.length));

const rootGroups = computed<MenuGroupNode[]>(() => {
	if (!hasCatalog.value) return visibleGroups.value;
	return drilled.value ? (catalog.value ?? []) : visibleGroups.value;
});

/** Only over a catalog, and only while levels can open: a failed load mounts the page's tree
 * alone, as before. */
const parent = computed(() => (hasCatalog.value && drillable.value ? props.parentLevel : null));

const visibleParentGroups = computed<MenuGroupNode[]>(() => {
	const groups = groupsByVersion(parent.value?.groups);
	if (!query.value) return groups;
	return groups
		.map((group) => ({ ...group, items: prune(group.items) }))
		.filter((group) => group.items.length > 0);
});

/** The level over the catalog: the parent tree's when nested, else the page's own. */
const levelGroups = computed<MenuGroupNode[]>(() => {
	if (!drilled.value) return [];
	return parent.value ? visibleParentGroups.value : visibleGroups.value;
});

const baseLabel = computed(() => parent.value?.title ?? props.levelLabel);
const baseHref = computed(() => parent.value?.href ?? props.levelHref);

/** With no catalog beneath it, the menu's own tree is the level a pop lands on. */
const baseIsTree = computed(() => !hasCatalog.value && Boolean(props.levelLabel));

/** Label of every row that opens a level, so Back can name the one beneath the current. */
const drillLabels = computed(() => {
	const out = new Map<string, string>();
	const walk = (nodes: MenuNode[]) => {
		for (const node of nodes) {
			if (node.opensTree) out.set(node.id, node.label);
			if (node.children?.length) walk(node.children);
		}
	};
	for (const group of props.groups) walk(group.items);
	for (const group of props.catalogGroups ?? []) walk(group.items);
	for (const group of parent.value?.groups ?? []) walk(group.items);
	for (const groups of Object.values(trees.value)) for (const group of groups) walk(group.items);
	return out;
});

const backText = computed(() => {
	const below = path.value[path.value.length - 2];
	const name =
		below === undefined
			? baseIsTree.value
				? props.levelLabel
				: ''
			: below === LEVEL_ID
				? baseLabel.value
				: (drillLabels.value.get(below) ?? '');
	return name ? props.backToPattern.replace('{name}', name) : props.backLabel;
});

/**
 * Over a catalog the page's tree is a level, but a drill level renders through a teleport only
 * the client has, so the first paint draws the tree at the root with this row above it. The stack
 * is mounted only when the reader leaves, never on hydration: served and hydrated markup match.
 */
const flatBack = computed(() => hasCatalog.value && !drilled.value && pageGroups.value.length > 0);

/** What Back reads once the stack is mounted, so the row and the level name the same place. */
const flatBackText = computed(() =>
	parent.value ? props.backToPattern.replace('{name}', parent.value.title) : props.backLabel
);

/** Mounts the page's tree as a level over the catalog, so the menu's own Back heads it. */
function mountStack() {
	// A nested tree opens through its parent's row. Its rows fill that level now, so it never
	// waits on the tree menus; their load replaces them with the same rows and ids.
	if (parent.value) trees.value = { ...trees.value, [parent.value.tree]: props.groups };
	path.value = parent.value ? [LEVEL_ID, parent.value.drillId] : [LEVEL_ID];
	drilled.value = true;
}

function onFlatBack(event: MouseEvent) {
	event.preventDefault();
	mountStack();
	// The stack mounts in place (restored levels play no entrance); one painted frame of it gives
	// the pop a position to slide from.
	nextTick(() => requestAnimationFrame(() => requestAnimationFrame(() => menuRef.value?.pop?.())));
}

/** A level the reader pushed, above the product level the page mounts at. */
const pushedDrill = computed(() => path.value.length > (drilled.value ? 1 : 0));

function foldIds(nodes: MenuNode[], out: string[] = []): string[] {
	for (const node of nodes) {
		if (node.children?.length) {
			out.push(node.id);
			foldIds(node.children, out);
		}
	}
	return out;
}

const menuRef = ref<{ $el?: HTMLElement; pop?: () => void } | null>(null);
/** Only what the server expanded — the page's ancestors — so hydration opens nothing new. */
const expanded = ref<string[]>([...props.initialExpanded]);

onMounted(() => {
	loadTrees();
	// The served rail draws the tree flat with a row back, since a level renders through a
	// teleport only the client has. Once hydrated, the stack replaces it, so the way back is
	// always the menu's own Back button, whether the reader just landed or popped back here.
	if (!flatBack.value) return;
	mountStack();
	nextTick(() => {
		const row = menuRef.value?.$el?.ownerDocument
			.getElementById('left-sidebar')
			?.querySelector<HTMLElement>('[aria-current="page"]');
		row?.scrollIntoView({ block: 'nearest' });
	});
});

watch(path, (value, previous) => {
	if (value.length > previous.length) loadTrees();
	if (!drilled.value || value.length > 0 || previous.length === 0) return;
	nextTick(() => {
		const root = menuRef.value?.$el;
		if (!root) return;
		const rows = Array.from(root.children)
			.filter((child) => child.tagName === 'SECTION')
			.flatMap((section) => Array.from(section.querySelectorAll<HTMLAnchorElement>('a[href]')));
		const landing = rows.find((row) => row.getAttribute('href') === baseHref.value) ?? rows[0];
		landing?.focus();
	});
});

let restore: string[] | null = null;
watch(query, (value, previous) => {
	if (value && !previous) restore = [...expanded.value];
	if (value) {
		expanded.value = [
			...visibleGroups.value.flatMap((group) => foldIds(group.items)),
			...Object.values(visibleTrees.value).flatMap((groups) =>
				groups.flatMap((group) => foldIds(group.items))
			),
		];
		return;
	}
	if (restore) {
		expanded.value = restore;
		restore = null;
	}
});

function onNavigate(event: Event, node: MenuNode) {
	if (typeof window === 'undefined' || !window.AzAnalytics?.trackClick) return;
	window.AzAnalytics.trackClick('sidebar', {
		text: node.label,
		href: node.href,
		isExternal: node.target === '_blank',
	});
}
</script>
