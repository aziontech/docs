<template>
	<figure
		v-bind="$attrs"
		data-doc-block
		data-doc-chrome
		:data-testid="testId"
		:aria-label="content.ariaLabel"
		class="relative m-0 flex flex-col items-center rounded-(--shape-card) border border-(--border-default) bg-(--bg-surface-raised) p-(--spacing-md)"
	>
		<div
			class="absolute top-(--spacing-xs) right-(--spacing-xs) z-2"
			:data-testid="`${testId}__copy-anchor`"
		>
			<CopyButton
				:value="mermaidSource"
				:aria-label="content.copyLabel"
				:copied-label="content.copiedLabel"
				kind="outlined"
				size="small"
				:data-testid="`${testId}__copy`"
			/>
		</div>
		<template v-for="step in content.entry" :key="step.card.id">
			<div
				v-if="step.via"
				class="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-(--spacing-xs)"
			>
				<span aria-hidden="true" />
				<svg aria-hidden="true" class="block h-(--spacing-lg) w-px overflow-visible">
					<line
						x1="0.5"
						y1="0"
						x2="0.5"
						y2="100%"
						stroke-width="1"
						stroke-dasharray="4 4"
						shape-rendering="crispEdges"
						class="animate-flow-dash stroke-(--accent) motion-reduce:animate-none"
					/>
				</svg>
				<span class="text-body-xs text-(--text-muted)">{{ step.via }}</span>
			</div>
			<DeployModelTopologyCard
				v-model:open="openIds[step.card.id]"
				:card="step.card"
				:reference-label="content.referenceLabel"
				:id-prefix="uid"
				:data-testid="`${testId}__card-${step.card.id}`"
				@card-toggle="onToggle"
			/>
		</template>

		<div class="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-(--spacing-xs)">
			<span aria-hidden="true" />
			<svg aria-hidden="true" class="block h-(--spacing-lg) w-px overflow-visible">
				<line
					x1="0.5"
					y1="0"
					x2="0.5"
					y2="100%"
					stroke-width="1"
					stroke-dasharray="4 4"
					shape-rendering="crispEdges"
					class="animate-flow-dash stroke-(--accent) motion-reduce:animate-none"
				/>
			</svg>
			<span class="text-body-xs text-(--text-muted)">{{ content.splitLabel }}</span>
		</div>
		<div aria-hidden="true" class="grid w-full grid-cols-2">
			<svg class="ml-[50%] block h-px w-1/2 overflow-visible">
				<line
					x1="100%"
					y1="0.5"
					x2="0"
					y2="0.5"
					stroke-width="1"
					stroke-dasharray="4 4"
					shape-rendering="crispEdges"
					class="animate-flow-dash stroke-(--accent) motion-reduce:animate-none"
				/>
			</svg>
			<svg class="block h-px w-1/2 overflow-visible">
				<line
					x1="0"
					y1="0.5"
					x2="100%"
					y2="0.5"
					stroke-width="1"
					stroke-dasharray="4 4"
					shape-rendering="crispEdges"
					class="animate-flow-dash stroke-(--accent) motion-reduce:animate-none"
				/>
			</svg>
		</div>

		<div class="grid w-full grid-cols-2">
			<div
				v-for="lane in content.lanes"
				:key="lane.id"
				:data-testid="`${testId}__lane-${lane.id}`"
				class="flex min-w-0 flex-col items-center px-(--spacing-xxs)"
			>
				<template v-for="step in lane.steps" :key="step.card.id">
					<div class="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-(--spacing-xs)">
						<span aria-hidden="true" />
						<svg aria-hidden="true" class="block h-(--spacing-lg) w-px overflow-visible">
							<line
								x1="0.5"
								y1="0"
								x2="0.5"
								y2="100%"
								stroke-width="1"
								stroke-dasharray="4 4"
								shape-rendering="crispEdges"
								class="animate-flow-dash stroke-(--accent) motion-reduce:animate-none"
							/>
						</svg>
						<span class="text-body-xs text-(--text-muted)">{{ step.via }}</span>
					</div>
					<DeployModelTopologyCard
						v-model:open="openIds[step.card.id]"
						:card="step.card"
						:reference-label="content.referenceLabel"
						:id-prefix="uid"
						:dashed="lane.dashed"
						:data-testid="`${testId}__card-${step.card.id}`"
						@card-toggle="onToggle"
					/>
				</template>
			</div>
		</div>

		<figcaption
			class="mt-(--spacing-md) w-full border-t border-(--border-muted) pt-(--spacing-sm) text-body-sm text-(--text-muted)"
		>
			{{ content.note }}
		</figcaption>
	</figure>
</template>

<script setup lang="ts">
import CopyButton from '@aziontech/webkit/copy-button';
import { computed, reactive, useAttrs, useId } from 'vue';

import DeployModelTopologyCard from './DeployModelTopologyCard.vue';
import { deployModelTopology, toMermaid } from '~/data/deploy-model-topology';
import type { TopologyCard } from '~/data/deploy-model-topology';
import type { Lang } from '~/data/docs-home/types';

defineOptions({ name: 'DeployModelTopology', inheritAttrs: false });

interface Props {
	/** Language of the copy and of the pages the cards link to. */
	lang?: Lang;
	/** Ids of the cards whose body starts open. */
	defaultOpen?: string[];
}

const props = withDefaults(defineProps<Props>(), {
	lang: 'en',
	defaultOpen: () => ['release-active'],
});

const emit = defineEmits<{
	'card-toggle': [event: MouseEvent, card: TopologyCard];
}>();

const attrs = useAttrs();
const uid = useId();

const testId = computed(
	() => (attrs['data-testid'] as string | undefined) ?? 'deploy-model-topology'
);
const content = computed(() => deployModelTopology[props.lang]);
const mermaidSource = computed(() => toMermaid(content.value));

const openIds = reactive<Record<string, boolean>>(
	Object.fromEntries(props.defaultOpen.map((id) => [id, true]))
);

function onToggle(event: MouseEvent, card: TopologyCard) {
	emit('card-toggle', event, card);
}
</script>
