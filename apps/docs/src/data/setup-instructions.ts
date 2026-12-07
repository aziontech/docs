import { SITE_URL } from '~/consts';
import type { Lang } from '~/data/docs-home/types';
import { DOCS_BASE } from '~/nav/resolve';

/**
 * The instructions a short setup prompt points an agent at (`.../prompt.md`). Each one is complete
 * on its own: the agent may reach no other page, and a summarizing fetch tool must not lose a URL.
 * `setup` serves the documentation and devtools homes; `mcp` serves the MCP overview.
 */
export type SetupInstructionsKey = 'setup' | 'mcp';

const server = (area: string) => `https://${area}-mcp.azion.com/mcp`;

/** The pages the instructions send an agent to, by permalink after the docs base of each language. */
const DOC_PATHS = {
	cli: { en: 'devtools/cli', 'pt-br': 'devtools/cli' },
	init: { en: 'devtools/cli/init', 'pt-br': 'devtools/cli/init' },
	link: { en: 'devtools/cli/link-command', 'pt-br': 'devtools/cli/link-comando' },
	presets: { en: 'devtools/cli/resources/presets', 'pt-br': 'devtools/cli/recursos/presets' },
	deploy: { en: 'devtools/cli/deploy', 'pt-br': 'devtools/cli/deploy' },
	vue: {
		en: 'guides/application-development/frameworks/vue',
		'pt-br': 'guias/desenvolvimento-de-aplicacoes/frameworks/vue',
	},
	troubleshooting: {
		en: 'devtools/cli/troubleshooting',
		'pt-br': 'devtools/cli/solucao-de-problemas',
	},
	apiVersion: {
		en: 'fundamentals/account-api-version',
		'pt-br': 'fundamentos/account-api-version',
	},
	apiV6: { en: 'devtools/api/v6', 'pt-br': 'devtools/api/v6' },
} satisfies Record<string, Record<Lang, string>>;

/** The Markdown twin of a page, which an agent reads whole: `https://.../<permalink>.md`. */
const doc = (page: keyof typeof DOC_PATHS, lang: Lang) =>
	`${SITE_URL}/${lang}/${DOCS_BASE[lang]}/${DOC_PATHS[page][lang]}.md`;

/** The MCP connection steps; `last` closes the numbered list when the steps stand alone. */
function mcpSteps(lang: Lang, last?: string): string[] {
	const agentSetup = `${SITE_URL}/${lang}/${DOCS_BASE[lang]}/agent-setup/`;
	const writeServers = ['build', 'secure', 'observe', 'storage'].map(
		(a) => `   - ${a}: ${server(a)}`
	);
	if (lang === 'pt-br') {
		return [
			'1. Peça ao usuário um personal token da Azion (criado em https://console.azion.com/personal-tokens). Nunca grave o token em um arquivo que vá para um commit: registre os servidores na configuração de usuário do seu cliente, não na do projeto.',
			`2. Adicione o servidor de docs, que só lê: ${server(
				'docs'
			)}, transporte HTTP, cabeçalho \`Authorization: Token <personal token>\`. O esquema \`Bearer\` falha com 401.`,
			'3. Pergunte quais destes o usuário precisa e adicione só esses, da mesma forma. Eles alteram a conta, então faça uma prévia de cada escrita com `dry_run` antes:',
			...writeServers,
			'',
			`   Numa conta que usa a API v6, os servidores build e storage e as ferramentas de Firewall e WAF do servidor secure respondem \`Feature Not Available\`. Para esses recursos, use a API v6 da Azion: ${doc(
				'apiV6',
				lang
			)}`,
			'4. Confirme que cada servidor conecta, usando a verificação do seu próprio cliente. Servidores adicionados durante uma sessão podem só carregar as ferramentas depois de reiniciar o cliente: se for o caso, avise o usuário.',
			...(last ? [`5. ${last}`] : []),
			'',
			'No Claude Code, um comando por servidor:',
			'',
			'```bash',
			`claude mcp add --transport http --scope user azion-docs ${server(
				'docs'
			)} --header "Authorization: Token <personal token>"`,
			'claude mcp list',
			'```',
			'',
			`Outros clientes (Cursor, Codex, Gemini CLI, Devin Desktop e outros): ${agentSetup}`,
		];
	}
	return [
		'1. Ask the user for an Azion personal token (created at https://console.azion.com/personal-tokens). Never write it to a file that gets committed: register the servers in your client’s user configuration, not the project’s.',
		`2. Add the docs server, which only reads: ${server(
			'docs'
		)}, HTTP transport, header \`Authorization: Token <personal token>\`. The \`Bearer\` scheme fails with 401.`,
		'3. Ask which of these the user needs and add only those, the same way. They change the account, so preview every write with `dry_run` first:',
		...writeServers,
		'',
		`   On an account that uses API v6, the build and storage servers and the Firewall and WAF tools of the secure server answer \`Feature Not Available\`. For those resources, use the Azion API v6: ${doc(
			'apiV6',
			lang
		)}`,
		'4. Confirm that each server connects, using your client’s own check. Servers added during a session may load their tools only after the client restarts: if so, tell the user.',
		...(last ? [`5. ${last}`] : []),
		'',
		'In Claude Code, one command per server:',
		'',
		'```bash',
		`claude mcp add --transport http --scope user azion-docs ${server(
			'docs'
		)} --header "Authorization: Token <personal token>"`,
		'claude mcp list',
		'```',
		'',
		`Other clients (Cursor, Codex, Gemini CLI, Devin Desktop, and more): ${agentSetup}`,
	];
}

/** The Markdown body served at `/{lang}/{docs}/agent-setup/prompt.md` or `.../devtools/mcp/prompt.md`. */
export function setupInstructions(key: SetupInstructionsKey, lang: Lang): string {
	const pt = lang === 'pt-br';
	if (key === 'mcp') {
		return [
			pt
				? '# Conecte este agente aos MCP servers da Azion'
				: '# Connect this agent to the Azion MCP servers',
			'',
			pt ? 'Siga estes passos em ordem.' : 'Follow these steps in order.',
			'',
			...mcpSteps(
				lang,
				pt
					? 'Pergunte ao usuário o que ele está construindo.'
					: 'Ask the user what they are building.'
			),
			'',
		].join('\n');
	}
	return (pt ? setupStagesPt() : setupStagesEn()).join('\n');
}

/** The `setup` stages in US English. */
function setupStagesEn(): string[] {
	const lang = 'en';
	return [
		'# Set up Azion in this project',
		'',
		'Follow these stages in order. Ask the user before anything that changes their Azion account.',
		'',
		'## 1. Install the Azion CLI',
		'',
		'If `azion` is not installed yet, run the command below. It installs to `~/.azion/bin`; add that directory to `PATH` if needed.',
		'',
		'```bash',
		'curl -fsSL https://cli.azion.app/install.sh | bash',
		'```',
		'',
		`If \`azion --version\` prints a version older than 4.28.0, update the CLI. The command above installs the latest version. If a package manager installed the CLI, such as Homebrew, update it with that package manager.`,
		'',
		`The deploy steps below need version 4.27.0 or later. In version 4.28.0 and later, \`azion whoami\` prints the API version of the account. Install and update: ${doc(
			'cli',
			lang
		)}`,
		'',
		'## 2. Connect the Azion MCP servers',
		'',
		...mcpSteps(lang),
		'',
		'## 3. Start or link the project',
		'',
		'Check whether the project is already linked to Azion (an `azion/azion.json` file). If it is not, pick the command that fits the project:',
		'',
		`- For a project that already has code, run \`azion link\` in its folder. Pick the preset of the framework that builds the app, such as \`vue\` for Vue with Vite. No preset is named \`static\`, and with the \`html\` preset the routes of a single-page app answer \`404\`. Presets: ${doc(
			'presets',
			lang
		)}`,
		`- For a new project, run \`azion init --name <project-name>\`. It creates the project in a folder with that name, from the starter code of a preset and a template. Change to that folder before you deploy. Init: ${doc(
			'init',
			lang
		)}`,
		'',
		`Both commands ask questions: if you cannot answer interactive prompts, check the \`--help\` of the command or ask the user to run it. \`azion link --name <project-name> --preset <preset> --auto\` asks no question and does not deploy. Link: ${doc(
			'link',
			lang
		)}`,
		'',
		'## 4. Deploy the project',
		'',
		'Deploy only when the user asks for it or agrees: `azion deploy` creates resources in the account. Run it in the project folder.',
		'',
		'For an app that is already built, such as the `dist` folder that Vite writes, keep the source and `package.json` in the folder:',
		'',
		'1. Run the first deploy with `azion deploy --local`. It runs the build of the framework and uploads the result. A folder that holds only the build output cannot run that build, so its first deploy fails.',
		'2. For the next deploys, run `azion deploy --local --skip-framework-build`. It uploads the build output as it is. Keep `--local`: without it, the deploy runs the build on Azion and ignores the flag.',
		'',
		'References:',
		'',
		`- The deploy command, its flags, and the addresses it prints: ${doc('deploy', lang)}`,
		`- The steps for a Vue app that is already built, in the section "Deploy a Vue app you already built": ${doc(
			'vue',
			lang
		)}`,
		`- Errors and symptoms of the CLI: ${doc('troubleshooting', lang)}`,
		'',
		'## 5. Verify the deploy',
		'',
		'The success message of the deploy does not show that the app answers. Before you tell the user that the app is live, check the result:',
		'',
		'1. Run `azion whoami`. Its `Account Version` line shows the API version of the account: 3, 4, or 6.',
		'2. List the objects of the bucket. The bucket is the `bucket` field of `azion/azion.json`, and the keys of the last deploy start with its `prefix` field.',
		'   - On API v4, run `azion list storage object --bucket-name <bucket> --page-size 1000`, or call the `list_storage_objects` tool of the storage MCP server.',
		'   - On API v6, call the Azion API with the personal token:',
		'',
		'   ```bash',
		'   curl -s "https://api.azion.com/v6/workspace/storage/buckets/<bucket>/objects?prefix=<prefix>/&max_object_count=1000" -H "Authorization: Token <personal token>"',
		'   ```',
		'',
		'3. Request each address that the deploy printed at `/`, at `/index.html`, and, for a single-page app, at a route of the app such as `/about`. Each request must answer `200`:',
		'',
		'   ```bash',
		'   curl -s -o /dev/null -w "%{http_code}\\n" https://<address>/<path>',
		'   ```',
		'',
		'   On API v6, the deploy can print two addresses, the domain of the environment and the workload domain, and both answer.',
		'',
		`If an address answers \`404\` with \`There's nothing here yet\`, follow the entry "The deployed URL answers There's nothing here yet": ${doc(
			'troubleshooting',
			lang
		)}`,
		'',
		'## 6. Inspect resources',
		'',
		'Use the tool that matches the API version of the account:',
		'',
		'- On API v4, run `azion list` and `azion describe`, such as `azion list workload` and `azion describe application --application-id <id>`, or call the tools of the build and storage MCP servers.',
		'- On API v6, the Azion CLI has no `list` or `describe` commands, and the build and storage MCP servers answer `Feature Not Available`. Call the Azion API with the personal token, such as `GET https://api.azion.com/v6/workspace/workloads/<id>`, `GET https://api.azion.com/v6/deployments/<id>`, and the objects path of stage 5.',
		'',
		`The API version of an account: ${doc('apiVersion', lang)}. The Azion API v6: ${doc(
			'apiV6',
			lang
		)}`,
		'',
		'## 7. Suggest next steps',
		'',
		'Suggest the most relevant next steps for this project.',
		'',
	];
}

/** The `setup` stages in Brazilian Portuguese, which mirror the US English ones. */
function setupStagesPt(): string[] {
	const lang = 'pt-br';
	return [
		'# Configure a Azion neste projeto',
		'',
		'Siga estas etapas em ordem. Pergunte ao usuário antes de qualquer coisa que altere a conta Azion dele.',
		'',
		'## 1. Instale a Azion CLI',
		'',
		'Se `azion` ainda não estiver instalado, rode o comando abaixo. Ele instala em `~/.azion/bin`; adicione esse diretório ao `PATH` se preciso.',
		'',
		'```bash',
		'curl -fsSL https://cli.azion.app/install.sh | bash',
		'```',
		'',
		`Se \`azion --version\` mostrar uma versão anterior à 4.28.0, atualize a CLI. O comando acima instala a versão mais recente. Se um gerenciador de pacotes instalou a CLI, como o Homebrew, atualize-a com esse gerenciador.`,
		'',
		`As etapas de deploy abaixo pedem a versão 4.27.0 ou posterior. Na versão 4.28.0 e posteriores, o \`azion whoami\` mostra a versão da API da conta. Instalação e atualização: ${doc(
			'cli',
			lang
		)}`,
		'',
		'## 2. Conecte os MCP servers da Azion',
		'',
		...mcpSteps(lang),
		'',
		'## 3. Crie ou vincule o projeto',
		'',
		'Verifique se o projeto já está vinculado à Azion (um arquivo `azion/azion.json`). Se não estiver, escolha o comando que serve ao projeto:',
		'',
		`- Para um projeto que já tem código, rode \`azion link\` na pasta dele. Escolha o preset do framework que faz o build do app, como \`vue\` para Vue com Vite. Nenhum preset se chama \`static\`, e com o preset \`html\` as rotas de uma single-page application respondem \`404\`. Presets: ${doc(
			'presets',
			lang
		)}`,
		`- Para um projeto novo, rode \`azion init --name <nome-do-projeto>\`. Ele cria o projeto numa pasta com esse nome, a partir do código inicial de um preset e de um template. Entre nessa pasta antes do deploy. Init: ${doc(
			'init',
			lang
		)}`,
		'',
		`Os dois comandos fazem perguntas: se você não consegue responder a prompts interativos, consulte o \`--help\` do comando ou peça ao usuário para rodá-lo. \`azion link --name <nome-do-projeto> --preset <preset> --auto\` não faz perguntas e não faz o deploy. Link: ${doc(
			'link',
			lang
		)}`,
		'',
		'## 4. Faça o deploy do projeto',
		'',
		'Faça o deploy só quando o usuário pedir ou concordar: o `azion deploy` cria recursos na conta. Rode-o na pasta do projeto.',
		'',
		'Para um app com o build pronto, como a pasta `dist` que o Vite escreve, mantenha o código-fonte e o `package.json` na pasta:',
		'',
		'1. Rode o primeiro deploy com `azion deploy --local`. Ele roda o build do framework e envia o resultado. Uma pasta que tem só a saída do build não consegue rodar esse build, então o primeiro deploy dela falha.',
		'2. Nos deploys seguintes, rode `azion deploy --local --skip-framework-build`. Ele envia a saída do build como está. Mantenha o `--local`: sem ele, o deploy roda o build na Azion e ignora a flag.',
		'',
		'Referências:',
		'',
		`- O comando de deploy, as flags dele e os endereços que ele mostra: ${doc('deploy', lang)}`,
		`- Os passos para um app Vue com o build pronto, na seção "Faça o deploy de um app Vue com o build pronto": ${doc(
			'vue',
			lang
		)}`,
		`- Erros e sintomas da CLI: ${doc('troubleshooting', lang)}`,
		'',
		'## 5. Verifique o deploy',
		'',
		'A mensagem de sucesso do deploy não mostra que o app responde. Antes de dizer ao usuário que o app está no ar, verifique o resultado:',
		'',
		'1. Rode `azion whoami`. A linha `Account Version` mostra a versão da API da conta: 3, 4 ou 6.',
		'2. Liste os objetos do bucket. O bucket é o campo `bucket` de `azion/azion.json`, e as chaves do último deploy começam com o campo `prefix` dele.',
		'   - Na API v4, rode `azion list storage object --bucket-name <bucket> --page-size 1000` ou chame a ferramenta `list_storage_objects` do servidor storage.',
		'   - Na API v6, chame a API da Azion com o personal token:',
		'',
		'   ```bash',
		'   curl -s "https://api.azion.com/v6/workspace/storage/buckets/<bucket>/objects?prefix=<prefix>/&max_object_count=1000" -H "Authorization: Token <personal token>"',
		'   ```',
		'',
		'3. Requisite cada endereço que o deploy mostrou em `/`, em `/index.html` e, numa single-page application, em uma rota do app, como `/about`. Cada requisição deve responder `200`:',
		'',
		'   ```bash',
		'   curl -s -o /dev/null -w "%{http_code}\\n" https://<endereço>/<caminho>',
		'   ```',
		'',
		'   Na API v6, o deploy pode mostrar dois endereços, o domínio do environment e o workload domain, e os dois respondem.',
		'',
		`Se um endereço responder \`404\` com \`There's nothing here yet\`, siga a entrada "A URL do deploy responde There's nothing here yet": ${doc(
			'troubleshooting',
			lang
		)}`,
		'',
		'## 6. Inspecione os recursos',
		'',
		'Use a ferramenta que corresponde à versão da API da conta:',
		'',
		'- Na API v4, rode `azion list` e `azion describe`, como `azion list workload` e `azion describe application --application-id <id>`, ou chame as ferramentas dos servidores build e storage.',
		'- Na API v6, a Azion CLI não tem os comandos `list` e `describe`, e os servidores build e storage respondem `Feature Not Available`. Chame a API da Azion com o personal token, como `GET https://api.azion.com/v6/workspace/workloads/<id>`, `GET https://api.azion.com/v6/deployments/<id>` e o caminho dos objetos da etapa 5.',
		'',
		`A versão da API de uma conta: ${doc('apiVersion', lang)}. A API v6 da Azion: ${doc(
			'apiV6',
			lang
		)}`,
		'',
		'## 7. Sugira os próximos passos',
		'',
		'Sugira os próximos passos mais relevantes para este projeto.',
		'',
	];
}
