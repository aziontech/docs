import { z } from 'astro/zod';

export const LANGS = ['en', 'pt-br'] as const;
export type Lang = (typeof LANGS)[number];

const localized = z.object({
	en: z.string().min(1),
	'pt-br': z.string().min(1).optional(),
});

export type Localized = z.infer<typeof localized>;

/** Kept literal so the inferred types match PlatformVersion and Stage in versions.ts. */
const platformVersionId = z.enum(['v3', 'v4', 'v6']);
/** The platform versions a tree or page is compatible with; absent means all. */
export const platformVersionList = z.array(platformVersionId).min(1);
export const stageValue = z.enum(['experimental', 'preview', 'deprecated']);
/** The equivalent in each version where the owner does not apply: a tree id on a tree, a page namespace on a page. */
export const counterpartMap = z.partialRecord(platformVersionId, z.string().min(1));

const segmentString = z.string().regex(/^[a-z0-9-]+$/);

const httpUrl = z.url({ protocol: /^https?$/ });

const localizedSegment = z.union([
	segmentString,
	z.object({ en: segmentString, 'pt-br': segmentString.optional() }),
]);

export type LocalizedSegment = z.infer<typeof localizedSegment>;

/** The content types the guides hub files a page under: the catalog kinds a guide can be. */
export const guideKind = z.enum([
	'tutorial',
	'how-to-guide',
	'multi-product-guide',
	'use-case',
	'architecture',
]);
export type GuideKind = z.infer<typeof guideKind>;

const baseNode = z.object({
	page: z.string().min(1).optional(),
	tree: z.string().min(1).optional(),
	href: httpUrl.optional(),
	query: z.string().min(1).optional(),
	hash: z
		.string()
		.min(1)
		.regex(/^[a-z0-9-]+$/)
		.optional(),
	label: localized.optional(),
	/** The versions an external link holds for, such as one reference per API version; a page row takes its page's. */
	versions: platformVersionList.optional(),
	slug: localized.optional(),
	icon: z.string().min(1).optional(),
	tag: z.string().min(1).optional(),
	segment: localizedSegment.optional(),
	linkOnly: z.boolean().optional(),
	/** The owning section's llms.txt: the row links the index the section publishes for agents. */
	llms: z.boolean().optional(),
	/** The documentation home of the current language. */
	home: z.boolean().optional(),
	placeholder: z.boolean().optional(),
	products: z.array(z.string().min(1)).optional(),
	kind: guideKind.optional(),
	/** The catalog product this row stands for when it owns no tree: a Product nested as a dropdown row inside its Platform resource. */
	product: segmentString.optional(),
	/** The page stays located in this tree (sidebar, breadcrumb) but the row is not rendered: a page reached from another page, not from the menu, such as an API v3 page from its v4 counterpart's notice or a Reference Architecture page from its use case. */
	hidden: z.boolean().optional(),
	/** The dropdown's page is where its breadcrumb crumb lands: a hub listing the rows, with no Overview row of its own in the sidebar. */
	landing: z.boolean().optional(),
	/** What an external link holds, for the hub that lists it; a page or tree row takes its own description instead. */
	description: localized.optional(),
});

export type NavNode = z.infer<typeof baseNode> & { items?: NavNode[] };

export const navNode: z.ZodType<NavNode> = baseNode
	.extend({ items: z.lazy(() => z.array(navNode)).optional() })
	.refine((n) => [n.page, n.tree, n.href, n.llms, n.home].filter(Boolean).length <= 1, {
		message:
			'a row points at a page, a tree, an href, the section llms.txt or the docs home — never more than one',
	})
	.refine(
		(n) =>
			Boolean(n.page || n.tree || n.href || n.llms || n.home || n.items?.length || n.placeholder),
		{
			message: 'a row needs a destination or children',
		}
	)
	.refine((n) => Boolean(n.label || n.page || n.tree), {
		message: 'a row with no page or tree needs an explicit label',
	})
	.refine((n) => !n.landing || Boolean(n.page && n.items?.length), {
		message: 'a landing row is a page with children',
	})
	.refine((n) => !n.landing || (n.items ?? []).every((row) => !row.items?.length || row.page), {
		message: 'a landing row lists each sub-group by its page, so every sub-group needs one',
	})
	.refine((n) => !n.description || Boolean(n.href), {
		message: 'only an external link carries its own description',
	})
	.refine((n) => !n.versions || Boolean(n.href), {
		message: 'only an external link carries its own versions; a page declares them in frontmatter',
	});

export const navGroup = z.object({
	label: localized.optional(),
	segment: localizedSegment.optional(),
	items: z.array(navNode).min(1),
});

export type NavGroup = z.infer<typeof navGroup>;

export const navTree = z.object({
	id: z.string().regex(/^[a-z0-9-]+$/),
	title: localized,
	description: localized.optional(),
	parent: z.string().min(1).default('root'),
	path: localized,
	root: z.string().min(1).optional(),
	inline: z.boolean().optional(),
	/**
	 * Whether the section's name goes in the `<title>` suffix: `Glossary - Azion KV Store docs`.
	 * False where page names are already unique site-wide and the suffix only spends characters.
	 */
	titleSuffix: z.boolean().optional().default(true),
	/** The platform versions the whole section is compatible with; absent means all. Pages inherit it and may override it in frontmatter. */
	versions: platformVersionList.optional(),
	/** The release stage of the whole section; absent means generally available. */
	stage: stageValue.optional(),
	/** The equivalent section (a tree id) in each version where this one does not apply. */
	counterpart: counterpartMap.optional(),
	groups: z.array(navGroup).min(1),
});

export type NavTree = z.infer<typeof navTree>;

export const navRoot = z.object({ groups: z.array(navGroup).min(1) });

export type NavRoot = z.infer<typeof navRoot>;

const topNavColumn = z.object({
	label: localized,
	items: z.array(z.object({ tree: z.string().min(1) })).min(1),
});

export const topNav = z.object({
	products: z.array(topNavColumn).min(1),
	devtools: z.array(topNavColumn).min(1),
	devtoolsHome: z.string().min(1).optional(),
	guides: z.string().min(1),
});

export type TopNav = z.infer<typeof topNav>;

export const navVideos = z.array(
	z.object({
		href: httpUrl,
		title: localized,
		description: localized.optional(),
		products: z.array(z.string().min(1)).optional(),
		kind: guideKind.optional(),
	})
);

export type NavVideos = z.infer<typeof navVideos>;

export const navRedirects = z.record(
	z.string(),
	z.object({
		page: z.string().min(1).optional(),
		tree: z.string().min(1).optional(),
		path: z.string().min(1).optional(),
		reason: z.string().min(1),
	})
);

export type NavRedirects = z.infer<typeof navRedirects>;

export const navExempt = z.record(z.string(), z.string().min(1));

export type NavExempt = z.infer<typeof navExempt>;
