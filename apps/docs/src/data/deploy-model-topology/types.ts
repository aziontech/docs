import type { Lang } from '~/data/docs-home/types';

/** A resource version pinned by a Release, shown as one row inside the Release card. */
export interface PinnedRow {
	id: string;
	/** Icon-font class, for example `ai ai-edge-application`. */
	icon: string;
	/** The resource kind, such as Application. */
	kind: string;
	/** The state of the pinned version, shown in a tag. */
	state: string;
}

/** One card of the diagram. */
export interface TopologyCard {
	id: string;
	/** Icon-font class, for example `ai ai-workloads`. */
	icon: string;
	/** Header: the resource kind, or the kind and the instance it stands for. */
	kind: string;
	/** What the card holds or how it is set, in a few words. */
	detail: string;
	/** Language-prefixed permalink of the card's reference page, when the version has one. */
	href?: string;
	/** Tag beside the header, such as the traffic role of a Release. */
	badge?: string;
	/** The card that carries the traffic: drawn with the primary border. */
	active?: boolean;
	/** Versions the card pins, in the order the Release lists them. */
	rows?: PinnedRow[];
	/** Heading over `dependencies`. */
	dependencyLabel?: string;
	/** Versions the card pins because a pinned resource uses them. */
	dependencies?: PinnedRow[];
}

/** One step down a lane: the label on the line into the card, then the card. */
export interface LaneStep {
	via?: string;
	card: TopologyCard;
}

/** One binding of the Workload, top to bottom. */
export interface TopologyLane {
	id: string;
	/** A lane drawn with dashed lines: the binding the walkthrough treats as the alternative. */
	dashed: boolean;
	steps: LaneStep[];
}

export interface DeployModelTopologyContent {
	lang: Lang;
	/** Accessible name of the diagram. */
	ariaLabel: string;
	/** Label of each card's link. */
	referenceLabel: string;
	/** Top to bottom, before the lanes split. */
	entry: LaneStep[];
	/** Label on the line where the Workload splits into its bindings. */
	splitLabel: string;
	/** Left to right. */
	lanes: TopologyLane[];
	/** The sentence beside the diagram on what changes traffic. */
	note: string;
	/** Label of the edge from a Release to each version it pins, in the Mermaid version. */
	pinsLabel: string;
	/** Accessible name of the button that copies the Mermaid version. */
	copyLabel: string;
	/** Accessible name of that button once it has copied. */
	copiedLabel: string;
}
