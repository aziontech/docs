import type { DeployModelTopologyContent, LaneStep, PinnedRow, TopologyCard } from './types';

// The diagram as a Mermaid flowchart, for the Markdown twin of the page: agents read the same
// cards, lines, and labels that the interactive figure draws, in the shape of the docs' other
// Mermaid diagrams (nodes first, then edges; the alternative binding on dotted lines).
const INIT =
	'%%{init: {"layout": "elk", "themeVariables": {"fontSize": "13px"}, "flowchart": {"nodeSpacing": 24, "rankSpacing": 36, "padding": 8, "wrappingWidth": 150, "useMaxWidth": true}}}%%';

const nodeId = (id: string) => id.replace(/[^A-Za-z0-9]/g, '_');
const quote = (value: string) => value.replace(/"/g, "'");

function cardLabel(card: TopologyCard): string {
	const head = card.badge ? `${card.kind}: ${card.badge}` : card.kind;
	return quote(`${head}<br/>${card.detail}`);
}

function cardNode(card: TopologyCard): string {
	const label = cardLabel(card);
	return card.id === 'origin'
		? `  ${nodeId(card.id)}[["${label}"]]`
		: `  ${nodeId(card.id)}["${label}"]`;
}

function rowNode(card: TopologyCard, row: PinnedRow): string {
	return `  ${nodeId(`${card.id}-${row.id}`)}["${quote(`${row.kind}: ${row.state}`)}"]`;
}

function edge(from: string, to: string, label: string | undefined, dotted: boolean): string {
	const arrow = dotted ? '-.->' : '-->';
	return label
		? `  ${nodeId(from)} ${arrow}|"${quote(label)}"| ${nodeId(to)}`
		: `  ${nodeId(from)} ${arrow} ${nodeId(to)}`;
}

export function toMermaid(content: DeployModelTopologyContent): string {
	const nodes: string[] = [];
	const edges: string[] = [];
	const steps: LaneStep[] = [...content.entry, ...content.lanes.flatMap((lane) => lane.steps)];
	for (const { card } of steps) {
		nodes.push(cardNode(card));
		for (const row of card.rows ?? []) nodes.push(rowNode(card, row));
		for (const row of card.dependencies ?? []) nodes.push(rowNode(card, row));
	}

	content.entry.forEach((step, index) => {
		if (index > 0)
			edges.push(edge(content.entry[index - 1].card.id, step.card.id, step.via, false));
	});
	const last = content.entry[content.entry.length - 1].card.id;
	for (const lane of content.lanes) {
		lane.steps.forEach((step, index) => {
			const from = index === 0 ? last : lane.steps[index - 1].card.id;
			const label = index === 0 ? content.splitLabel : step.via;
			edges.push(edge(from, step.card.id, label, lane.dashed));
		});
		for (const { card } of lane.steps) {
			for (const row of card.rows ?? [])
				edges.push(edge(card.id, `${card.id}-${row.id}`, content.pinsLabel, lane.dashed));
			for (const row of card.dependencies ?? [])
				edges.push(
					edge(
						card.id,
						`${card.id}-${row.id}`,
						`${content.pinsLabel}: ${card.dependencyLabel ?? ''}`,
						lane.dashed
					)
				);
		}
	}

	return [INIT, 'flowchart TD', ...nodes, ...edges].join('\n');
}
