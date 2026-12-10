import { SITE_URL } from '~/consts';

/**
 * The instructions a short setup prompt points an agent at (`.../prompt.md`), in US English for every
 * language. Each is complete on its own: a summarizing fetch tool must not lose a URL.
 * `setup` serves the documentation and devtools homes; `mcp` serves the MCP overview.
 */
export type SetupInstructionsKey = 'setup' | 'mcp';

const DOCS = `${SITE_URL}/en/documentation`;

const server = (area: string) => `https://${area}-mcp.azion.com/mcp`;

/** The Markdown twin of a page, which an agent reads whole: `https://.../<permalink>.md`. */
const doc = (path: string) => `${DOCS}/${path}.md`;

/** The MCP connection steps; `last` closes the numbered list when the steps stand alone. */
function mcpSteps(last?: string): string[] {
	const writeServers = ['build', 'secure', 'observe', 'storage'].map(
		(a) => `   - ${a}: ${server(a)}`
	);
	return [
		'1. Ask the user for an Azion personal token (created at https://console.azion.com/personal-tokens). Never write it to a file that gets committed: register the servers in your client’s user configuration, not the project’s.',
		`2. Add the docs server, which only reads: ${server(
			'docs'
		)}, HTTP transport, header \`Authorization: Token <personal token>\`.`,
		'3. Ask which of these the user needs and add only those, the same way. They change the account, so preview every write with `dry_run` first:',
		...writeServers,
		'',
		`   On an account that uses API v6, the build and storage servers and the Firewall and WAF tools of the secure server answer \`Feature Not Available\`. For those resources, use the Azion API v6: ${doc(
			'devtools/api/v6'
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
		`Other clients (Cursor, Codex, Gemini CLI, Devin Desktop, and more): ${DOCS}/agent-setup/`,
	];
}

/** The Markdown body served at `/{lang}/{docs}/agent-setup/prompt.md` or `.../devtools/mcp/prompt.md`. */
export function setupInstructions(key: SetupInstructionsKey): string {
	if (key === 'mcp') {
		return [
			'# Connect this agent to the Azion MCP servers',
			'',
			'Follow these steps in order.',
			'',
			...mcpSteps('Ask the user what they are building.'),
			'',
		].join('\n');
	}
	return [
		'# Set up Azion in this project',
		'',
		'Follow these stages in order. Ask the user before anything that changes their Azion account.',
		'',
		'## 1. Install the Azion CLI',
		'',
		'If `azion` is not installed, or `azion --version` is not the latest version, run the command below. It installs the latest version to `~/.azion/bin`; add that directory to `PATH` if needed. If a package manager installed the CLI, update it with that package manager.',
		'',
		'```bash',
		'curl -fsSL https://cli.azion.app/install.sh | bash',
		'```',
		'',
		`Install and update: ${doc('devtools/cli')}`,
		'',
		'## 2. Connect the Azion MCP servers',
		'',
		...mcpSteps(),
		'',
		'## 3. Start or link the project',
		'',
		'Check whether the project is already linked to Azion (an `azion/azion.json` file). If it is not:',
		'',
		`- For a project that already has code, run \`azion link\` in its folder: ${doc(
			'devtools/cli/link-command'
		)}`,
		`- For a new project, run \`azion init --name <project-name>\`, then change to the folder it creates: ${doc(
			'devtools/cli/init'
		)}`,
		'',
		`Both commands ask questions: if you cannot answer interactive prompts, check the \`--help\` of the command or ask the user to run it. Pick the preset that matches the framework of the project: ${doc(
			'devtools/cli/resources/presets'
		)}`,
		'',
		'## 4. Deploy and verify',
		'',
		`Run \`azion deploy\` in the project folder only when the user asks for it or agrees: it creates resources in the account. Flags and the addresses it prints: ${doc(
			'devtools/cli/deploy'
		)}`,
		'',
		`The success message of a deploy does not show that the app answers. Before you tell the user that the app is live, request the first address the deploy printed and confirm that it answers \`200\`. If the deploy fails, or the address does not answer \`200\`, refer to: ${doc(
			'devtools/cli/troubleshooting'
		)}`,
		'',
		`To inspect resources, the tools available depend on the API version of the account, which \`azion whoami\` shows: ${doc(
			'fundamentals/account-api-version'
		)}`,
		'',
		'## 5. Suggest next steps',
		'',
		'Suggest the most relevant next steps for this project.',
		'',
	].join('\n');
}
