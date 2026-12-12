import { describe, expect, test } from 'vitest';

import {
	buildNavIndex,
	resolveBreadcrumb,
	resolveHubList,
	resolveNeighbours,
	resolvePageAvailability,
	resolveSidebar,
	resolveVersionLinks,
	targetPermalink,
	walkTree,
	type NavData,
	type PageIndex,
} from './resolve';
import { navNode, navTree, platformVersionList, type NavNode } from './schema';
import {
	DEFAULT_VERSION_IDS,
	LISTED_VERSION_IDS,
	VERSION_IDS,
	coversListedVersions,
	isListedVersion,
	declaredVersionsOf,
	pageVersionOf,
	shownVersion,
} from './versions';

const pages: PageIndex = new Map([
	['root', { en: { permalink: '/documentation/product/', title: 'Product' } }],
	['quickstart', { en: { permalink: '/documentation/product/quickstart/', title: 'Quickstart' } }],
	[
		'hub',
		{
			en: { permalink: '/documentation/product/reference/', title: 'Product reference' },
			'pt-br': { permalink: '/documentacao/produto/referencia/', title: 'Referência do produto' },
		},
	],
	[
		'settings',
		{
			en: {
				permalink: '/documentation/product/settings/',
				title: 'Settings',
				description: 'Look up every setting.',
			},
			'pt-br': {
				permalink: '/documentacao/produto/configuracoes/',
				title: 'Configurações',
				description: 'Consulte cada configuração.',
			},
		},
	],
	['legacy', { en: { permalink: '/documentation/product/legacy/', title: 'Legacy' } }],
	[
		'shared',
		{
			en: {
				permalink: '/documentation/other/shared/',
				title: 'Shared',
				description: 'Owned elsewhere.',
			},
		},
	],
	['overview', { en: { permalink: '/documentation/product/feature/', title: 'Feature' } }],
	['deep', { en: { permalink: '/documentation/product/deep/', title: 'Deep' } }],
	['limits', { en: { permalink: '/documentation/product/limits/', title: 'Limits' } }],
]);

function data(items: NavNode[]): NavData {
	const tree = navTree.parse({
		id: 'product',
		title: { en: 'Product' },
		path: { en: 'product', 'pt-br': 'produto' },
		root: 'root',
		groups: [{ items }],
	});
	return { root: { groups: [] }, trees: new Map([['product', tree]]), pages };
}

const reference: NavNode = {
	label: { en: 'Reference', 'pt-br': 'Referência' },
	page: 'hub',
	slug: { en: 'reference', 'pt-br': 'referencia' },
	landing: true,
	items: [
		{ page: 'settings', label: { en: 'Settings', 'pt-br': 'Configurações' } },
		{ page: 'legacy', hidden: true },
		{ page: 'shared', linkOnly: true },
		{ placeholder: true, label: { en: 'Soon' } },
		{
			href: 'https://example.com/registry',
			label: { en: 'Registry' },
			description: { en: 'The public registry.' },
		},
	],
};

const nav = data([
	{ page: 'root', label: { en: 'Overview' } },
	{ page: 'quickstart' },
	reference,
	{ page: 'limits' },
]);

describe('navNode landing', () => {
	test('accepts a landing row that is a page with children', () => {
		expect(navNode.safeParse(reference).success).toBe(true);
	});

	test('rejects a landing row with no page or no children', () => {
		expect(navNode.safeParse({ ...reference, page: undefined }).success).toBe(false);
		expect(navNode.safeParse({ ...reference, items: [] }).success).toBe(false);
	});

	test('rejects a landing row whose sub-group has no page', () => {
		const row = { ...reference, items: [{ label: { en: 'Group' }, items: [{ page: 'deep' }] }] };
		expect(navNode.safeParse(row).success).toBe(false);
	});
});

describe('landing rows in the sidebar', () => {
	const sidebar = (pathname: string) =>
		resolveSidebar(nav, buildNavIndex(nav, 'en'), pathname, 'en', { allProducts: 'All' });

	test('a landing row gets no Overview row', () => {
		const group = sidebar('/en/documentation/product/settings/').groups[0].items[2];
		expect(group.children?.map((row) => row.label)).toEqual([
			'Settings',
			'Shared',
			'Soon',
			'Registry',
		]);
	});

	test('a page with children that is not a landing keeps its Overview row', () => {
		const withOverview = data([
			{ label: { en: 'Feature' }, page: 'overview', items: [{ page: 'deep' }] },
		]);
		const model = resolveSidebar(
			withOverview,
			buildNavIndex(withOverview, 'en'),
			'/en/documentation/product/feature/',
			'en',
			{
				allProducts: 'All',
			}
		);
		expect(model.groups[0].items[0].children?.[0].label).toBe('Overview');
		expect(model.activeId).toMatch(/__index$/);
	});

	test('on the hub page the group is open and no row is selected', () => {
		const model = sidebar('/en/documentation/product/reference/');
		expect(model.activeId).toBe('');
		expect(model.expandedIds).toContain(model.groups[0].items[2].id);
	});

	test('a child page of the hub is still selected', () => {
		expect(sidebar('/en/documentation/product/settings/').activeId).toMatch(/settings$/);
	});
});

describe('landing rows in the breadcrumb and the page sequence', () => {
	const index = buildNavIndex(nav, 'en');

	test('the group crumb links the hub', () => {
		expect(resolveBreadcrumb(nav, index, '/en/documentation/product/settings/', 'en')[1]).toEqual({
			label: 'Reference',
			url: '/en/documentation/product/reference/',
		});
	});

	test('the hub is skipped by previous and next', () => {
		expect(
			resolveNeighbours(nav, index, '/en/documentation/product/quickstart/', 'en').next?.text
		).toBe('Settings');
		expect(resolveNeighbours(nav, index, '/en/documentation/product/reference/', 'en')).toEqual({});
	});
});

describe('targetPermalink', () => {
	const permalinkOf = (items: NavNode[], page: string, lang: 'en' | 'pt-br' = 'en') => {
		const tree = data(items).trees.get('product')!;
		const entry = walkTree(tree, lang).find((row) => row.node.page === page)!;
		return targetPermalink(data(items), entry, lang);
	};

	test('a slug names the row under its parent', () => {
		expect(permalinkOf([reference], 'hub')).toBe('/documentation/product/reference/');
		expect(permalinkOf([reference], 'hub', 'pt-br')).toBe('/documentacao/produto/referencia/');
	});

	test('a segment alone lands the row at the segment root', () => {
		const row = { ...reference, slug: undefined, segment: 'versions' };
		expect(permalinkOf([row], 'hub')).toBe('/documentation/product/versions/');
	});

	test('a segment and a slug land the row under the segment, beside its children', () => {
		const row = { ...reference, segment: 'versions', slug: { en: 'previous' } };
		expect(permalinkOf([row], 'hub')).toBe('/documentation/product/versions/previous/');
		expect(permalinkOf([row], 'settings')).toBe('/documentation/product/versions/settings/');
	});
});

describe('resolveHubList', () => {
	const index = buildNavIndex(nav, 'en');

	test('lists the page and link rows in order, without hidden or placeholder rows', () => {
		expect(resolveHubList(nav, index, '/en/documentation/product/reference/', 'en')).toEqual([
			{
				label: 'Settings',
				href: '/en/documentation/product/settings/',
				description: 'Look up every setting.',
				target: '_self',
			},
			{
				label: 'Shared',
				href: '/en/documentation/other/shared/',
				description: 'Owned elsewhere.',
				target: '_self',
			},
			{
				label: 'Registry',
				href: 'https://example.com/registry',
				description: 'The public registry.',
				target: '_blank',
			},
		]);
	});

	test('rejects a description on a row that is not an external link', () => {
		expect(navNode.safeParse({ page: 'settings', description: { en: 'Not here.' } }).success).toBe(
			false
		);
	});

	test('lists a sub-group by its own page', () => {
		const nested = data([
			{
				...reference,
				items: [
					{ label: { en: 'Feature' }, page: 'overview', landing: true, items: [{ page: 'deep' }] },
				],
			},
		]);
		expect(
			resolveHubList(
				nested,
				buildNavIndex(nested, 'en'),
				'/en/documentation/product/reference/',
				'en'
			)
		).toEqual([
			{
				label: 'Feature',
				href: '/en/documentation/product/feature/',
				description: undefined,
				target: '_self',
			},
		]);
	});

	test('lists a tree row by its root page and the tree description', () => {
		const withTree = data([{ ...reference, items: [{ tree: 'other' }] }]);
		withTree.trees.set(
			'other',
			navTree.parse({
				id: 'other',
				title: { en: 'Other tool' },
				description: { en: 'Another section.' },
				path: { en: 'other' },
				root: 'shared',
				groups: [{ items: [{ page: 'shared' }] }],
			})
		);
		expect(
			resolveHubList(
				withTree,
				buildNavIndex(withTree, 'en'),
				'/en/documentation/product/reference/',
				'en'
			)
		).toEqual([
			{
				label: 'Other tool',
				href: '/en/documentation/other/shared/',
				description: 'Another section.',
				target: '_self',
			},
		]);
	});

	test('returns nothing for a page that is not a landing', () => {
		expect(resolveHubList(nav, index, '/en/documentation/product/settings/', 'en')).toBeUndefined();
		expect(resolveHubList(nav, index, '/en/documentation/missing/', 'en')).toBeUndefined();
	});

	test('takes the labels and descriptions of the reader language', () => {
		const pt = buildNavIndex(nav, 'pt-br');
		expect(
			resolveHubList(nav, pt, '/pt-br/documentacao/produto/referencia/', 'pt-br')?.[0]
		).toEqual({
			label: 'Configurações',
			href: '/pt-br/documentacao/produto/configuracoes/',
			description: 'Consulte cada configuração.',
			target: '_self',
		});
	});
});

describe('platform versions', () => {
	const versioned: PageIndex = new Map([
		['root', { en: { permalink: '/documentation/product/', title: 'Product' } }],
		[
			'apps',
			{
				en: {
					permalink: '/documentation/product/apps/',
					title: 'Apps',
					versions: ['v4'],
					counterpart: { v6: 'apps_v6' },
				},
			},
		],
		[
			'apps_v6',
			{
				en: {
					permalink: '/documentation/product/apps/v6/',
					title: 'Apps',
					versions: ['v6'],
					stage: 'preview',
					counterpart: { v4: 'apps' },
				},
			},
		],
		[
			'environments',
			{
				en: {
					permalink: '/documentation/product/environments/',
					title: 'Environments',
					versions: ['v6'],
					stage: 'preview',
				},
			},
		],
		[
			'certs',
			{
				en: { permalink: '/documentation/product/certs/', title: 'Certs', versions: ['v3', 'v4'] },
			},
		],
		[
			'legacy',
			{ en: { permalink: '/documentation/product/legacy/', title: 'Legacy', versions: ['v3'] } },
		],
		[
			'balancer',
			{
				en: {
					permalink: '/documentation/product/balancer/',
					title: 'Balancer',
					versions: ['v3', 'v4'],
					counterpart: { v6: 'balancer_v6' },
				},
			},
		],
		[
			'balancer_v6',
			{
				en: {
					permalink: '/documentation/product/balancer/v6/',
					title: 'Balancer',
					versions: ['v6'],
					stage: 'preview',
					counterpart: { v4: 'balancer', v3: 'balancer' },
				},
			},
		],
		[
			'balancer_quickstart',
			{
				en: {
					permalink: '/documentation/product/balancer/quickstart/',
					title: 'Balancer quickstart',
				},
			},
		],
		[
			'model',
			{
				en: {
					permalink: '/documentation/product/model/',
					title: 'Model',
					versions: ['v6'],
					stage: 'preview',
					counterpart: { v4: 'apps' },
				},
			},
		],
		[
			'model_versions',
			{
				en: {
					permalink: '/documentation/product/model/versions/',
					title: 'Model versions',
					versions: ['v6'],
					stage: 'preview',
				},
			},
		],
	]);
	const tree = navTree.parse({
		id: 'product',
		title: { en: 'Product' },
		path: { en: 'product' },
		root: 'root',
		groups: [
			{
				items: [
					{ page: 'root' },
					{ page: 'apps' },
					{ page: 'apps_v6', hidden: true },
					{ page: 'environments' },
					{ page: 'certs' },
					{ page: 'legacy' },
					{
						page: 'balancer',
						segment: { en: 'balancer' },
						items: [
							{ page: 'balancer_v6', label: { en: 'Overview' }, hidden: true },
							{ page: 'balancer_quickstart' },
						],
					},
					{
						page: 'model',
						segment: { en: 'model' },
						items: [{ page: 'model_versions' }],
					},
					{ href: 'https://api.example.com/', label: { en: 'Reference' }, versions: ['v3', 'v4'] },
					{ href: 'https://api.example.com/v6', label: { en: 'Reference' }, versions: ['v6'] },
				],
			},
		],
	});
	const nav: NavData = {
		root: { groups: [] },
		trees: new Map([['product', tree]]),
		pages: versioned,
	};
	const rows = () =>
		resolveSidebar(nav, buildNavIndex(nav, 'en'), '/en/documentation/product/', 'en', {
			allProducts: 'All',
		}).groups[0].items;
	const row = (label: string, index = 0) => rows().filter((item) => item.label === label)[index];

	test('v6 is valid in the frontmatter and the trees, and listed in the select', () => {
		expect(platformVersionList.safeParse(['v6']).success).toBe(true);
		expect(navTree.safeParse({ ...tree, versions: ['v6'], counterpart: { v4: 'x' } }).success).toBe(
			true
		);
		expect(VERSION_IDS).toContain('v6');
		expect(LISTED_VERSION_IDS).toContain('v6');
		expect(isListedVersion('v6')).toBe(true);
		expect(isListedVersion('v4')).toBe(true);
	});

	test('a page of every listed version is unrestricted', () => {
		expect(coversListedVersions(['v3', 'v4', 'v6'])).toBe(true);
		expect(coversListedVersions(['v3', 'v4'])).toBe(false);
		expect(coversListedVersions(['v4'])).toBe(false);
	});

	test('a page of v3 and v4 with no v6 page of its own also shows in the v6 menu, with no version tag', () => {
		expect(row('Certs').versions).toEqual(['v6', 'v4', 'v3']);
		expect(row('Certs').ownVersions).toBeUndefined();
	});

	test('a row whose page has a v6 page of its own stays out of the v6 menu, where its v6 row stands in', () => {
		expect(row('Apps', 0).versions).toEqual(['v4']);
		expect(row('Legacy').versions).toEqual(['v3']);
	});

	test('a page of the current version serves the v6 reader unless it has a v6 page of its own', () => {
		const at = (path: string) => resolvePageAvailability(nav, buildNavIndex(nav, 'en'), path, 'en');
		expect(at('/en/documentation/product/certs/').versions).toEqual(['v4', 'v3']);
		expect(at('/en/documentation/product/certs/').serves).toEqual(['v6', 'v4', 'v3']);
		expect(at('/en/documentation/product/').serves).toEqual(['v6', 'v4', 'v3']);
		expect(at('/en/documentation/product/apps/').serves).toEqual(['v4']);
		expect(at('/en/documentation/product/apps/v6/').serves).toEqual(['v6']);
		expect(at('/en/documentation/product/legacy/').serves).toEqual(['v3']);
	});

	test('a page that serves v6 through the current version does not define the version', () => {
		expect(pageVersionOf({ versions: ['v4'], serves: ['v6', 'v4'] })).toBeUndefined();
		expect(pageVersionOf({ versions: ['v4'], serves: ['v4'] })).toBe('v4');
		expect(pageVersionOf({ versions: ['v6'], serves: ['v6'] })).toBe('v6');
		expect(declaredVersionsOf({ versions: ['v4'], serves: ['v6', 'v4'], declared: true })).toEqual([
			'v6',
			'v4',
		]);
		expect(shownVersion('v6', ['v6', 'v4', 'v3'])).toBe('v6');
	});

	test('a page of the current version and an older one carries no version tag', () => {
		expect(row('Apps').ownVersions).toBeUndefined();
		expect(row('Legacy').ownVersions).toEqual(['v3']);
	});

	test('a parent whose page has a v6 page of its own stays in the v6 menu and leads there', () => {
		const parent = row('Balancer');
		expect(parent.versions).toEqual(['v6', 'v4', 'v3']);
		const overview = parent.children![0];
		expect(overview.versions).toEqual(['v6', 'v4', 'v3']);
		expect(overview.versionHrefs).toEqual({ v6: '/en/documentation/product/balancer/v6/' });
		expect(parent.children!.map((child) => child.label)).toEqual([
			'Overview',
			'Balancer quickstart',
		]);
	});

	test('a v6 parent whose page has a v4 counterpart stays out of the v4 menu', () => {
		const parent = row('Model');
		expect(parent.versions).toEqual(['v6']);
		const overview = parent.children![0];
		expect(overview.versions).toEqual(['v6']);
		expect(overview.versionHrefs).toEqual({ v4: '/en/documentation/product/apps/' });
	});

	test('on the v6 page of a parent, the parent opens and its Overview row is the active one', () => {
		const sidebar = resolveSidebar(
			nav,
			buildNavIndex(nav, 'en'),
			'/en/documentation/product/balancer/v6/',
			'en',
			{ allProducts: 'All' }
		);
		const parent = sidebar.groups[0].items.find((item) => item.label === 'Balancer')!;
		expect(sidebar.activeId).toBe(parent.children![0].id);
		expect(sidebar.expandedIds).toContain(parent.id);
	});

	test('a row leads to the counterpart of its page in a version the page does not cover', () => {
		expect(row('Apps').versionHrefs).toEqual({ v6: '/en/documentation/product/apps/v6/' });
		expect(row('Certs').versionHrefs).toBeUndefined();
		expect(
			resolveVersionLinks(nav, 'en', [
				'/en/documentation/product/apps/',
				'/en/documentation/product/certs/',
			])
		).toEqual({ '/en/documentation/product/apps/': { v6: '/en/documentation/product/apps/v6/' } });
	});

	test('an external link holds for the versions it declares', () => {
		expect(row('Reference', 0).versions).toEqual(['v4', 'v3']);
		expect(row('Reference', 1).versions).toEqual(['v6']);
		expect(row('Reference', 1).href).toBe('https://api.example.com/v6');
		expect(navNode.safeParse({ page: 'apps', versions: ['v6'] }).success).toBe(false);
	});

	test('only a page that declares its versions hands them to the menu', () => {
		expect(declaredVersionsOf({ versions: ['v4', 'v6'], declared: true })).toEqual(['v4', 'v6']);
		expect(declaredVersionsOf({ versions: ['v4', 'v3'], declared: false })).toBeUndefined();
		expect(declaredVersionsOf(null)).toBeUndefined();
	});

	test('a hidden v6 row stands in for the visible v4 row', () => {
		const stand = rows().filter((item) => item.label === 'Apps');
		expect(stand).toHaveLength(2);
		expect(stand[1].versions).toEqual(['v6']);
		expect(stand[1].stage).toBe('preview');
	});

	test('a page that exists only in v6 is a visible row restricted to v6', () => {
		expect(row('Environments').versions).toEqual(['v6']);
		expect(row('Environments').ownVersions).toEqual(['v6']);
	});

	test('previous and next skip a page of v6 only on a page of the current version', () => {
		const step = (path: string) => resolveNeighbours(nav, buildNavIndex(nav, 'en'), path, 'en');
		expect(step('/en/documentation/product/apps/').next?.link).toBe(
			'/en/documentation/product/certs/'
		);
		expect(step('/en/documentation/product/certs/').previous?.link).toBe(
			'/en/documentation/product/apps/'
		);
	});

	test('previous and next of a page of v6 only reach the pages that serve v6', () => {
		const step = resolveNeighbours(
			nav,
			buildNavIndex(nav, 'en'),
			'/en/documentation/product/environments/',
			'en'
		);
		expect(step.previous?.link).toBe('/en/documentation/product/');
		expect(step.next?.link).toBe('/en/documentation/product/certs/');
	});

	test('the availability of a v6 page names its v4 counterpart', () => {
		const availability = resolvePageAvailability(
			nav,
			buildNavIndex(nav, 'en'),
			'/en/documentation/product/apps/v6/',
			'en'
		);
		expect(availability.versions).toEqual(['v6']);
		expect(availability.stage).toBe('preview');
		expect(availability.counterparts.v4?.href).toBe('/en/documentation/product/apps/');
	});

	test('a page with no versions covers every version but v6, which is opt-in', () => {
		const availability = resolvePageAvailability(
			nav,
			buildNavIndex(nav, 'en'),
			'/en/documentation/product/',
			'en'
		);
		expect(availability.versions).toEqual(['v4', 'v3']);
		expect(availability.declared).toBe(false);
		expect(DEFAULT_VERSION_IDS).toEqual(['v4', 'v3']);
	});

	test('a page with no versions still shows in the v6 menu', () => {
		expect(row('Product').versions).toBeUndefined();
	});

	test('a page that declares its versions says so', () => {
		const availability = resolvePageAvailability(
			nav,
			buildNavIndex(nav, 'en'),
			'/en/documentation/product/certs/',
			'en'
		);
		expect(availability.declared).toBe(true);
	});

	test('the select shows the choice where the page covers it, else the page version', () => {
		expect(shownVersion('v6', ['v6'])).toBe('v6');
		expect(shownVersion('v6', ['v4', 'v3'])).toBe('v4');
		expect(shownVersion('v6', ['v3'])).toBe('v3');
		expect(shownVersion('v3', ['v4', 'v3'])).toBe('v3');
		expect(shownVersion('v4', ['v6'])).toBe('v6');
		expect(shownVersion('v4', ['v4', 'v3'])).toBe('v4');
	});

	describe('a page that leaves out a version its tree declares', () => {
		const toolPages: PageIndex = new Map([
			['tools', { en: { permalink: '/documentation/tools/', title: 'Tools' } }],
			[
				'purge',
				{
					en: { permalink: '/documentation/tools/purge/', title: 'Purge', versions: ['v3', 'v4'] },
				},
			],
			[
				'config',
				{ en: { permalink: '/documentation/tools/config/', title: 'Config', versions: ['v4'] } },
			],
		]);
		const tools: NavData = {
			root: { groups: [] },
			trees: new Map([
				[
					'tools',
					navTree.parse({
						id: 'tools',
						title: { en: 'Tools' },
						path: { en: 'tools' },
						root: 'tools',
						versions: ['v3', 'v4', 'v6'],
						groups: [{ items: [{ page: 'tools' }, { page: 'purge' }, { page: 'config' }] }],
					}),
				],
			]),
			pages: toolPages,
		};
		const at = (path: string) =>
			resolvePageAvailability(tools, buildNavIndex(tools, 'en'), path, 'en');
		const toolRow = (label: string) =>
			resolveSidebar(tools, buildNavIndex(tools, 'en'), '/en/documentation/tools/', 'en', {
				allProducts: 'All',
			}).groups[0].items.find((item) => item.label === label);

		test('does not serve that version through the current one', () => {
			expect(at('/en/documentation/tools/purge/').serves).toEqual(['v4', 'v3']);
			expect(at('/en/documentation/tools/config/').serves).toEqual(['v4']);
			expect(at('/en/documentation/tools/').serves).toEqual(['v6', 'v4', 'v3']);
		});

		test('stays out of the menu of that version', () => {
			expect(toolRow('Purge')?.versions).toEqual(['v4', 'v3']);
			expect(toolRow('Config')?.versions).toEqual(['v4']);
		});
	});
});
