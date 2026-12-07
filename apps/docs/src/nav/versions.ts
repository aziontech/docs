/**
 * Platform versions a docs page can be compatible with, and the release stage it carries.
 * No Astro dependency: the client (the version select, the page header) imports it too.
 */
export const PLATFORM_VERSIONS = [
	// The interface names a version by its release line: `label` in sentences (the banner, the
	// agent outputs), `short` in the select and the menu's tags. Authored prose keeps "API v4".
	// A version with `listed: false` is valid in the frontmatter and the trees, and its pages build,
	// but the select, the menu filter, and the agent outputs leave it out until it is listed.
	{
		id: 'v6',
		label: 'API v6.x',
		short: 'v6.x',
		stage: 'preview',
		optIn: true, // covers only the pages that declare it
		home: 'documentation_products_devtools_azion_api_overview_v6', // where choosing it lands
	},
	{ id: 'v4', label: 'API v4.x', short: 'v4.x', current: true },
	{ id: 'v3', label: 'API v3.x', short: 'v3.x', stage: 'deprecated' },
] as const;

export type PlatformVersion = 'v3' | 'v4' | 'v6';

/** A page with no stage is generally available. */
export type Stage = 'experimental' | 'preview' | 'deprecated';

export const CURRENT_VERSION: PlatformVersion = 'v4';
export const VERSION_STORAGE_KEY = 'docs-platform-version';
/** The query parameter a link can carry to open the docs in a version: `?api=v3`. */
export const VERSION_PARAM = 'api';

/** Every version id, in the order of PLATFORM_VERSIONS. */
export const VERSION_IDS: PlatformVersion[] = PLATFORM_VERSIONS.map((version) => version.id);

/** The versions a page with no `versions` covers: every version that is not opt-in. */
export const DEFAULT_VERSION_IDS: PlatformVersion[] = PLATFORM_VERSIONS.filter(
	(version) => !('optIn' in version) || !version.optIn
).map((version) => version.id);

/** The opt-in versions: a page covers one only when it declares it. */
export const OPT_IN_VERSION_IDS: PlatformVersion[] = PLATFORM_VERSIONS.filter(
	(version) => 'optIn' in version && version.optIn
).map((version) => version.id);

/**
 * The versions a page serves: the ones it covers, plus each opt-in version it has no page of its
 * own in, when it covers the current version. The reader of that version reads the current page.
 * A page that leaves out a version its tree declares has opted out of it, and does not serve it.
 */
export function withCurrentFallback(
	versions: readonly PlatformVersion[],
	hasOwnPage: (version: PlatformVersion) => boolean,
	treeVersions?: readonly PlatformVersion[]
): PlatformVersion[] {
	if (!versions.includes(CURRENT_VERSION)) return [...versions];
	const fallback = OPT_IN_VERSION_IDS.filter(
		(version) =>
			!versions.includes(version) && !treeVersions?.includes(version) && !hasOwnPage(version)
	);
	return sortVersions([...versions, ...fallback]);
}

/** The versions a reader can choose: the select lists them, and a stored choice or `?api=` must be one. */
export const LISTED_VERSION_IDS: PlatformVersion[] = PLATFORM_VERSIONS.filter(
	(version) => !('listed' in version) || version.listed
).map((version) => version.id);

/** What a page tells the version select and the page header. */
export interface PageAvailability {
	/** Every compatible version, in the order of PLATFORM_VERSIONS. */
	versions: PlatformVersion[];
	/** The versions the page serves: `versions`, plus each opt-in version that reads it in place of a page of its own. */
	serves: PlatformVersion[];
	/** Whether the page or its tree declares its versions; else they are DEFAULT_VERSION_IDS. */
	declared: boolean;
	/** The page's own stage, else its tree's. */
	stage?: Stage;
	/** The equivalent page in each version where this page does NOT apply. */
	counterparts: Partial<Record<PlatformVersion, { href: string; label: string }>>;
	/** The page a reader lands on per version when this page has no equivalent in it. */
	homes: Record<PlatformVersion, string>;
}

export function isPlatformVersion(value: unknown): value is PlatformVersion {
	return typeof value === 'string' && (VERSION_IDS as string[]).includes(value);
}

/** Whether a reader can choose the version in the select. */
export function isListedVersion(value: unknown): value is PlatformVersion {
	return typeof value === 'string' && (LISTED_VERSION_IDS as string[]).includes(value);
}

/**
 * Whether a list covers every version a reader can choose. Such a page is unrestricted: the menu
 * shows it in every version, and it carries no version tag and no version note.
 */
export function coversListedVersions(versions: readonly PlatformVersion[]): boolean {
	return LISTED_VERSION_IDS.every((id) => versions.includes(id));
}

/** Order a list of versions as PLATFORM_VERSIONS does, without duplicates. */
export function sortVersions(versions: readonly PlatformVersion[]): PlatformVersion[] {
	return VERSION_IDS.filter((id) => versions.includes(id));
}

/** The one version a page serves, or undefined when it serves several: such a page defines the context. */
export function pageVersionOf(
	availability:
		{ versions: readonly PlatformVersion[]; serves?: readonly PlatformVersion[] } | null | undefined
): PlatformVersion | undefined {
	const served = availability?.serves ?? availability?.versions;
	return served?.length === 1 ? served[0] : undefined;
}

/** The versions a page declares, or undefined when it declares none and the menu keeps the choice. */
export function declaredVersionsOf(
	availability:
		| (Pick<PageAvailability, 'versions' | 'declared'> & { serves?: readonly PlatformVersion[] })
		| null
		| undefined
): PlatformVersion[] | undefined {
	return availability?.declared ? [...(availability.serves ?? availability.versions)] : undefined;
}

/** The version the select shows: the choice if the page covers it, else current, else the newest covered. */
export function shownVersion(
	chosen: PlatformVersion,
	versions: readonly PlatformVersion[]
): PlatformVersion {
	if (versions.includes(chosen)) return chosen;
	if (versions.includes(CURRENT_VERSION)) return CURRENT_VERSION;
	return sortVersions(versions)[0] ?? chosen;
}
