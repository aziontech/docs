import type { APIRoute, GetStaticPaths } from 'astro';

import { setupInstructions } from '~/data/setup-instructions';
import { DOCS_BASE } from '~/nav/resolve';
import { LANGS } from '~/nav/schema';

/** The instructions the short setup prompt points an agent at, in US English for every language. */

export const getStaticPaths = (() =>
	LANGS.map((lang) => ({ params: { lang, docs: DOCS_BASE[lang] } }))) satisfies GetStaticPaths;

export const GET: APIRoute = () =>
	new Response(setupInstructions('setup'), {
		headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
	});
