import type { Lang } from '~/data/docs-home/types';

import { en } from './en';
import { ptBr } from './pt-br';
import type { DeployModelTopologyContent } from './types';

export type {
	DeployModelTopologyContent,
	LaneStep,
	PinnedRow,
	TopologyCard,
	TopologyLane,
} from './types';

export const deployModelTopology: Record<Lang, DeployModelTopologyContent> = {
	en,
	'pt-br': ptBr,
};

export { toMermaid } from './mermaid';
