/** Checks each `<TablePricing>` in the built HTML against the pricing API: its tiers, the price
 * per region in the tab's currency, and the title's unit when the API names one. Expected values
 * come from the API response, never from `src/data/pricing.js`. Run after `pnpm build:local`:
 * `pnpm lint:pricing [dist-dir]`. Exits 1 on a mismatch and 2 when the check cannot run. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { isTag, type Element } from 'domhandler';
import glob from 'fast-glob';
import matter from 'gray-matter';
import { DomUtils, parseDocument } from 'htmlparser2';
import { remark } from 'remark';
import remarkMdx from 'remark-mdx';
import { visit } from 'unist-util-visit';

import { attr, str, type MdNode } from '../src/util/markdownTwin/nodes';

const DOCS_ROOT = fileURLToPath(new URL('../', import.meta.url));
const REPO_ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const PRICING_API = 'https://vef4esszhdq.map.azionedge.net/api/pricing/get/product_slug/';
const FETCH_TIMEOUT_MS = 30_000;
const FETCH_ATTEMPTS = 2;

/** The API region each column header stands for. A header missing here is reported, so a new
 * column cannot slip through unchecked. */
const REGION_BY_COLUMN: Record<string, string> = {
	'United States': 'United States',
	EUA: 'United States',
	Canada: 'Canada',
	Canadá: 'Canada',
	Europe: 'Europe',
	Europa: 'Europe',
	Brazil: 'Brazil',
	Brasil: 'Brazil',
	Latam: 'Latam',
	'Other regions': 'All Other Regions',
	'Outras regiões': 'All Other Regions',
	'Outras Regiões': 'All Other Regions',
	Price: 'No Region',
	Preços: 'No Region',
};

/** Brazilian Portuguese words of a unit, read as their English counterparts. */
const UNIT_WORDS: Record<string, string> = {
	por: 'per',
	hora: 'hour',
	horas: 'hours',
	segundo: 'second',
	segundos: 'seconds',
	milhão: 'million',
	milhões: 'million',
	zona: 'zone',
	unidade: 'unit',
};

/** Units the English title and the API word differently on purpose, accepted as written. Each
 * entry holds both strings exactly, so a change on either side fails the check again. */
const UNIT_ALIASES: Record<string, { api: string; page: string }> = {
	'workload/workload_workloads': { api: 'per Unit', page: 'per workload' },
	'connector/connector_shielded_connectors': { api: 'per Unit', page: '' },
};

interface ApiRow {
	metric_name: string;
	metric_slug: string;
	tier_name: string;
	region: string;
	american_dollar?: string | number;
	american_dollar_formatted?: string;
	brazilian_real?: string | number;
	brazilian_real_formatted?: string;
}

interface Finding {
	file: string;
	line: number;
	message: string;
}

interface Row {
	label: string;
	/** One value per table column, in column order: the price, or `null` for no price. */
	values: (number | null)[];
}

const findings: Finding[] = [];
let checkedTables = 0;
const setupErrors: string[] = [];
const apiCache = new Map<string, Promise<ApiRow[]>>();
/** The unit of each English table, by `product_slug/metric_slug`, for the pt-br comparison. */
const englishUnits = new Map<string, string>();

const collapse = (value: string) => value.replace(/\s+/g, ' ').trim();
const unitOf = (title: string) => title.match(/\(([^)]*)\)\s*$/)?.[1] ?? '';
const describe = (values: (number | null)[]) =>
	values.map((value) => (value === null ? '—' : String(value))).join(' | ');

/** A unit reduced to compare across languages and number formats: "por 1.000 segundos" and
 * "per 1,000 seconds" both read "per 1000 seconds". */
function normalizeUnit(unit: string): string {
	return unit
		.toLowerCase()
		.replace(/(\d)[.,](?=\d{3}\b)/g, '$1')
		.split(/\s+/)
		.filter(Boolean)
		.map((word) => UNIT_WORDS[word] ?? word)
		.join(' ');
}

function textOf(element: Element): string {
	return collapse(DomUtils.textContent(element));
}

function byTestId(root: Element, testId: string): Element[] {
	return DomUtils.findAll((element) => element.attribs['data-testid'] === testId, root.children);
}

function expectedFormat(lang: string, coin: string): { pattern: RegExp; example: string } {
	if (coin === 'real') return { pattern: /^R\$ [\d.]+(,\d+)?$/, example: 'R$ 1,50' };
	if (lang === 'en') return { pattern: /^\$[\d,]+(\.\d+)?$/, example: '$0.30' };
	return { pattern: /^[\d.]+(,\d+)? USD$/, example: '0,30 USD' };
}

/** The number a rendered price cell holds, or `undefined` when it is not a price. "Included"
 * stands for zero. Reais and Brazilian Portuguese dollars use a decimal comma. */
function parsePrice(cell: string): number | undefined {
	if (cell === 'Included' || cell === 'Incluído') return 0;
	const digits = cell.match(/^(?:R\$\s?|\$)?([\d.,]+)(?:\s?USD)?$/)?.[1];
	if (!digits) return undefined;
	const decimalComma = cell.startsWith('R$') || cell.endsWith('USD');
	const normalized = decimalComma
		? digits.replace(/\./g, '').replace(',', '.')
		: digits.replace(/,/g, '');
	const value = Number(normalized);
	return Number.isFinite(value) ? value : undefined;
}

function apiPrice(row: ApiRow, coin: string): number {
	const raw =
		coin === 'real'
			? (row.brazilian_real_formatted ?? row.brazilian_real)
			: (row.american_dollar_formatted ?? row.american_dollar);
	return Number(raw);
}

async function fetchProduct(productSlug: string): Promise<ApiRow[]> {
	let lastError: unknown;
	for (let attempt = 1; attempt <= FETCH_ATTEMPTS; attempt++) {
		try {
			const response = await fetch(PRICING_API + encodeURIComponent(productSlug), {
				signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
			});
			if (!response.ok) throw new Error(`HTTP ${response.status}`);
			const data = await response.json();
			if (!Array.isArray(data)) throw new Error('the response is not a list');
			return data as ApiRow[];
		} catch (error) {
			lastError = error;
		}
	}
	throw new Error(
		`the pricing API did not answer for product_slug "${productSlug}" after ${FETCH_ATTEMPTS} attempts: ${String(lastError)}`
	);
}

function apiRows(productSlug: string): Promise<ApiRow[]> {
	if (!apiCache.has(productSlug)) apiCache.set(productSlug, fetchProduct(productSlug));
	return apiCache.get(productSlug)!;
}

/** The pages that render `<TablePricing>`, English first so the pt-br units have a reference. */
function pricingPages(): { file: string; lang: string; permalink: string }[] {
	return glob
		.sync('src/content/docs/*/**/*.mdx', { cwd: DOCS_ROOT, absolute: true })
		.filter((file) => fs.readFileSync(file, 'utf8').includes('<TablePricing'))
		.map((file) => {
			const lang = path.relative(path.join(DOCS_ROOT, 'src/content/docs'), file).split(path.sep)[0];
			const { permalink } = matter.read(file).data as { permalink?: string };
			if (!permalink) throw new Error(`${file} has no permalink`);
			return { file, lang, permalink };
		})
		.sort((a, b) => Number(b.lang === 'en') - Number(a.lang === 'en'));
}

/** Every component that renders a table, in the order the page renders them. */
function tableComponents(source: string): MdNode[] {
	const tree = remark().use(remarkMdx).parse(source) as MdNode;
	const nodes: MdNode[] = [];
	visit(tree as never, (node: MdNode) => {
		if (
			(node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') &&
			(node.name === 'TablePricing' || node.name === 'PricingTable')
		) {
			nodes.push(node);
		}
	});
	return nodes;
}

function expectedRows(rows: ApiRow[], regions: string[], coin: string): Row[] {
	const byTier = new Map<string, Map<string, number[]>>();
	for (const row of rows) {
		const tier = byTier.get(row.tier_name) ?? new Map<string, number[]>();
		const prices = tier.get(row.region) ?? [];
		prices.push(apiPrice(row, coin));
		tier.set(row.region, prices);
		byTier.set(row.tier_name, tier);
	}
	const expected: Row[] = [];
	for (const [tier, prices] of byTier) {
		// A tier the API lists twice for one region is two rows on the page.
		const occurrences = Math.max(...[...prices.values()].map((list) => list.length));
		for (let index = 0; index < occurrences; index++) {
			expected.push({
				label: collapse(tier),
				values: regions.map((region) => prices.get(region)?.[index] ?? null),
			});
		}
	}
	return expected;
}

async function checkTable(
	node: MdNode,
	table: Element,
	page: { file: string; lang: string },
	report: (message: string) => void
): Promise<void> {
	const productSlug = str(node, 'product_slug') ?? '';
	const metricSlug = str(node, 'metric_slug') ?? '';
	const coin = str(node, 'coin') ?? 'dolar';
	const key = `${productSlug}/${metricSlug}`;
	checkedTables++;

	const headers = byTestId(table, 'data-table__head-cell').map(textOf);
	const title = headers[0] ?? '';
	const columns = headers.slice(1);
	const regions = columns.map((column) => REGION_BY_COLUMN[column]);
	columns.forEach((column, index) => {
		if (!regions[index])
			report(`column "${column}" names no known region. Add it to REGION_BY_COLUMN`);
	});
	if (regions.some((region) => !region)) return;

	const rows = (await apiRows(productSlug)).filter((row) => row.metric_slug === metricSlug);
	if (rows.length === 0) {
		report(`the pricing API returns no rows for ${key}, so the table renders empty`);
		return;
	}

	// The unit in the title.
	const metricNames = [...new Set(rows.map((row) => row.metric_name))];
	if (metricNames.length > 1)
		report(`the pricing API names ${key} in ${metricNames.length} ways: ${metricNames.join('; ')}`);
	const apiUnit = unitOf(metricNames[0]);
	const pageUnit = unitOf(title);
	if (page.lang === 'en') {
		englishUnits.set(key, pageUnit);
		const alias = UNIT_ALIASES[key];
		const aliased = alias && alias.api === apiUnit && alias.page === pageUnit;
		if (apiUnit && !aliased && normalizeUnit(apiUnit) !== normalizeUnit(pageUnit)) {
			report(
				`title "${title}" states the unit "${pageUnit || 'none'}", but the pricing API bills ${key} "${apiUnit}" (metric "${metricNames[0]}"). Change the title's unit to "${apiUnit}"`
			);
		}
	} else if (apiUnit && englishUnits.has(key)) {
		const englishUnit = englishUnits.get(key)!;
		if (normalizeUnit(pageUnit) !== normalizeUnit(englishUnit)) {
			report(
				`title "${title}" states the unit "${pageUnit || 'none'}", but the English table states "${englishUnit}". Translate the English unit`
			);
		}
	}

	// Regions the API prices that the table has no column for.
	for (const region of new Set(rows.map((row) => row.region))) {
		if (!regions.includes(region))
			report(`the pricing API prices ${key} in "${region}", but the table has no column for it`);
	}

	// The rows and their prices.
	const format = expectedFormat(page.lang, coin);
	const rendered: Row[] = [];
	for (const rowElement of byTestId(table, 'data-table__body').flatMap((body) =>
		byTestId(body, 'data-table__row')
	)) {
		const cells = byTestId(rowElement, 'data-table__cell').map(textOf);
		const [label = '', ...prices] = cells;
		if (!label || label === 'undefined')
			report(`a row has no tier label ("${label}"). The tier name has no translation`);
		if (prices.length !== columns.length) {
			report(
				`row "${label}" has ${prices.length} prices for ${columns.length} columns, so its prices sit under the wrong regions`
			);
			continue;
		}
		const values = prices.map((price) => {
			const value = parsePrice(price);
			const included = price === 'Included' || price === 'Incluído';
			if (value === undefined) report(`row "${label}" shows "${price}", which is not a price`);
			else if (!included && !format.pattern.test(price))
				report(`row "${label}" shows "${price}". This tab writes prices like "${format.example}"`);
			else if (!included && value === 0)
				report(
					`row "${label}" shows "${price}" for a zero price. A zero reads "${page.lang === 'en' ? 'Included' : 'Incluído'}"`
				);
			return value ?? null;
		});
		rendered.push({ label, values });
	}

	const expected = expectedRows(rows, regions, coin);
	const matchLabels = page.lang === 'en';
	const keyOf = (row: Row) => `${matchLabels ? row.label : ''}|${describe(row.values)}`;
	const unmatched = [...rendered];
	const missing: Row[] = [];
	for (const row of expected) {
		const index = unmatched.findIndex((candidate) => keyOf(candidate) === keyOf(row));
		if (index >= 0) unmatched.splice(index, 1);
		else missing.push(row);
	}
	for (const row of missing) {
		const shown = matchLabels
			? unmatched.find((candidate) => candidate.label === row.label)
			: undefined;
		if (shown) {
			unmatched.splice(unmatched.indexOf(shown), 1);
			report(
				`tier "${row.label}": the page shows ${describe(shown.values)}, the pricing API gives ${describe(row.values)} (${columns.join(' | ')})`
			);
		} else {
			report(
				`tier "${row.label}" with ${describe(row.values)} (${columns.join(' | ')}) is in the pricing API but not on the page`
			);
		}
	}
	for (const row of unmatched) {
		report(
			`row "${row.label}" with ${describe(row.values)} (${columns.join(' | ')}) matches no tier of ${key} in the pricing API`
		);
	}
}

async function checkPage(page: { file: string; lang: string; permalink: string }, distDir: string) {
	const relativeFile = path.relative(REPO_ROOT, page.file);
	const htmlFile = path.join(distDir, page.lang, page.permalink, 'index.html');
	if (!fs.existsSync(htmlFile)) {
		setupErrors.push(
			`no built page at ${htmlFile} for ${relativeFile}. Run pnpm build:local first`
		);
		return;
	}

	const components = tableComponents(fs.readFileSync(page.file, 'utf8'));
	const dom = parseDocument(fs.readFileSync(htmlFile, 'utf8'));
	const tables = DomUtils.findAll(
		(element) => isTag(element) && element.attribs['data-testid'] === 'data-table',
		dom.children
	);

	// Tables are paired with their components by order, so the pairing is checked first.
	if (tables.length !== components.length) {
		findings.push({
			file: relativeFile,
			line: 1,
			message: `the built page has ${tables.length} tables and the MDX renders ${components.length}. The check cannot pair them`,
		});
		return;
	}
	for (let index = 0; index < components.length; index++) {
		const node = components[index];
		const line = (node.position as { start: { line: number } } | undefined)?.start.line ?? 1;
		const report = (message: string) => findings.push({ file: relativeFile, line, message });
		const title = textOf(byTestId(tables[index], 'data-table__head-cell')[0] ?? tables[index]);
		const metric = collapse(String(attr(node, 'metric') ?? ''));
		if (title !== metric) {
			report(
				`table ${index + 1} of the built page is titled "${title}", where the MDX writes "${metric}". The check cannot pair the tables`
			);
			return;
		}
		if (node.name === 'TablePricing') await checkTable(node, tables[index], page, report);
	}
}

function annotationEscape(value: string, property = false): string {
	const escaped = value.replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');
	return property ? escaped.replace(/:/g, '%3A').replace(/,/g, '%2C') : escaped;
}

async function main() {
	const distDir = path.resolve(process.argv[2] ?? path.join(DOCS_ROOT, 'dist'));
	const pages = pricingPages();
	try {
		for (const page of pages) await checkPage(page, distDir);
	} catch (error) {
		setupErrors.push(String(error instanceof Error ? error.message : error));
	}

	const inGitHub = process.env.GITHUB_ACTIONS === 'true';
	for (const finding of findings) {
		console.log(`${finding.file}:${finding.line} ${finding.message}`);
		if (inGitHub) {
			const properties = [
				`file=${annotationEscape(finding.file, true)}`,
				`line=${finding.line}`,
				`title=${annotationEscape('Pricing table out of sync with the pricing API', true)}`,
			].join(',');
			console.log(`::error ${properties}::${annotationEscape(finding.message)}`);
		}
	}
	for (const message of setupErrors) {
		console.log(`Could not check the pricing tables: ${message}`);
		if (inGitHub)
			console.log(`::error title=Pricing check could not run::${annotationEscape(message)}`);
	}

	const summary = setupErrors.length
		? `The pricing check could not run (${setupErrors.length} problem${setupErrors.length === 1 ? '' : 's'})`
		: findings.length
			? `Found ${findings.length} pricing table issue${findings.length === 1 ? '' : 's'} in ${checkedTables} tables on ${pages.length} pages`
			: `The ${checkedTables} pricing tables on ${pages.length} pages match the pricing API`;

	if (process.env.GITHUB_STEP_SUMMARY) {
		const body = [
			'## Pricing tables',
			'',
			`${summary}.`,
			...(findings.length
				? [
						'',
						'| Where | Problem |',
						'| --- | --- |',
						...findings.map(
							(finding) =>
								`| \`${finding.file}:${finding.line}\` | ${finding.message.replace(/\|/g, '\\|')} |`
						),
						'',
						'Tiers and prices come from the pricing API at build time. Titles are written in the MDX.',
					]
				: []),
		];
		fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${body.join('\n')}\n`);
	}

	// The summary line comes last: it is the line a reader, or a script, looks for.
	console.log(summary);
	process.exit(setupErrors.length ? 2 : findings.length ? 1 : 0);
}

main().catch((error) => {
	console.log(`Could not check the pricing tables: ${String(error)}`);
	process.exit(2);
});
