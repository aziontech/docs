<template>
	<!-- One resource of the diagram, drawn like the cards of the platform topology: the header
	     opens a body in place, and the detail row stays visible. A card with nothing to open has
	     a plain header. A card that carries traffic takes the primary border, and a card of the
	     alternative binding takes a dashed one. -->
	<div
		v-bind="$attrs"
		:data-testid="testId"
		:data-state="open ? 'open' : 'closed'"
		:data-active="card.active || null"
		:data-dashed="dashed || null"
		class="flex w-full max-w-64 flex-col rounded-(--shape-card) border border-(--border-default) bg-(--bg-surface) shadow-(--shadow-sm) transition-colors duration-moderate-01 ease-productive-entrance hover:border-(--border-strong) has-[:focus-visible]:border-(--border-strong) motion-reduce:transition-none data-[active]:border-(--primary) data-[dashed]:border-dashed"
	>
		<button
			v-if="expandable"
			:id="triggerId"
			type="button"
			:aria-expanded="open"
			:aria-controls="bodyId"
			:data-state="open ? 'open' : 'closed'"
			class="group flex w-full items-center gap-(--spacing-xxs) rounded-t-(--shape-card) px-(--spacing-sm) pt-(--spacing-xs) pb-(--spacing-xxs) text-left outline-none transition-colors duration-moderate-01 ease-productive-entrance hover:bg-(--bg-hover) focus-visible:ring-2 focus-visible:ring-(--ring-color) focus-visible:ring-inset motion-reduce:transition-none"
			@click="toggle"
		>
			<i
				:class="card.icon"
				class="text-label-sm leading-none text-(--text-muted)"
				aria-hidden="true"
			/>
			<span class="min-w-0 flex-1 text-label-sm text-(--text-default)">{{ card.kind }}</span>
			<Tag v-if="card.badge" size="small" severity="primary" :label="card.badge" />
			<i
				class="pi pi-chevron-down text-label-sm leading-none text-(--text-muted) transition-transform duration-moderate-01 ease-productive-entrance group-data-[state=open]:rotate-180 motion-reduce:transition-none"
				aria-hidden="true"
			/>
		</button>
		<div
			v-else
			class="flex items-center gap-(--spacing-xxs) px-(--spacing-sm) pt-(--spacing-xs) pb-(--spacing-xxs)"
		>
			<i
				:class="card.icon"
				class="text-label-sm leading-none text-(--text-muted)"
				aria-hidden="true"
			/>
			<span class="min-w-0 flex-1 text-label-sm text-(--text-default)">{{ card.kind }}</span>
			<Tag v-if="card.badge" size="small" severity="primary" :label="card.badge" />
		</div>
		<p class="m-0 px-(--spacing-sm) pb-(--spacing-xs) text-body-xs text-(--text-muted)">
			{{ card.detail }}
		</p>
		<div
			v-if="expandable"
			:id="bodyId"
			role="region"
			:aria-labelledby="triggerId"
			:inert="!open"
			:data-state="open ? 'open' : 'closed'"
			class="grid grid-rows-[0fr] transition-[grid-template-rows] duration-moderate-01 ease-productive-entrance motion-reduce:transition-none data-[state=open]:grid-rows-[1fr]"
		>
			<div class="overflow-hidden">
				<div
					class="flex flex-col items-stretch gap-(--spacing-xxs) border-t border-(--border-muted) px-(--spacing-sm) py-(--spacing-xs)"
				>
					<ul v-if="card.rows?.length" class="m-0 flex list-none flex-col gap-(--spacing-xxs) p-0">
						<li
							v-for="row in card.rows"
							:key="row.id"
							class="flex flex-wrap items-center gap-(--spacing-xxs) rounded-(--shape-elements) border border-(--border-muted) px-(--spacing-xs) py-(--spacing-xxs)"
						>
							<i
								:class="row.icon"
								class="text-label-sm leading-none text-(--text-muted)"
								aria-hidden="true"
							/>
							<span class="flex-1 text-label-sm text-(--text-default)">{{ row.kind }}</span>
							<Tag size="small" severity="secondary" :label="row.state" />
						</li>
					</ul>
					<template v-if="card.dependencies?.length">
						<p class="m-0 text-body-xs text-(--text-muted)">{{ card.dependencyLabel }}</p>
						<ul class="m-0 flex list-none flex-col gap-(--spacing-xxs) p-0">
							<li
								v-for="row in card.dependencies"
								:key="row.id"
								class="flex flex-wrap items-center gap-(--spacing-xxs) rounded-(--shape-elements) border border-dashed border-(--border-muted) px-(--spacing-xs) py-(--spacing-xxs)"
							>
								<i
									:class="row.icon"
									class="text-label-sm leading-none text-(--text-muted)"
									aria-hidden="true"
								/>
								<span class="flex-1 text-label-sm text-(--text-default)">{{ row.kind }}</span>
								<Tag size="small" severity="secondary" :label="row.state" />
							</li>
						</ul>
					</template>
					<div v-if="card.href" class="flex">
						<Link :href="card.href" :label="referenceLabel" size="small" :show-icon="false" />
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import Link from '@aziontech/webkit/link';
import Tag from '@aziontech/webkit/tag';
import { computed, useAttrs } from 'vue';

import type { TopologyCard } from '~/data/deploy-model-topology';

defineOptions({ name: 'DeployModelTopologyCard', inheritAttrs: false });

interface Props {
	/** The resource this card stands for. */
	card: TopologyCard;
	/** Label of the link to the card's reference page. */
	referenceLabel: string;
	/** Id prefix of the header and the body, so the pair stays unique per diagram. */
	idPrefix: string;
	/** Draws the border dashed, for a card of the alternative binding. */
	dashed?: boolean;
}

const props = withDefaults(defineProps<Props>(), { dashed: false });

/** Whether the body is open; the diagram seeds it and every card toggles on its own. */
const open = defineModel<boolean>('open', { default: false });

const emit = defineEmits<{
	/** The header was activated; the subject is the card's resource. */
	'card-toggle': [event: MouseEvent, card: TopologyCard];
}>();

const attrs = useAttrs();

const testId = computed(
	() =>
		(attrs['data-testid'] as string | undefined) ?? `deploy-model-topology__card-${props.card.id}`
);
const triggerId = computed(() => `${props.idPrefix}-${props.card.id}-trigger`);
const bodyId = computed(() => `${props.idPrefix}-${props.card.id}-body`);
/** A card opens only when it has versions to show or a reference to link. */
const expandable = computed(() =>
	Boolean(props.card.rows?.length || props.card.dependencies?.length || props.card.href)
);

function toggle(event: MouseEvent) {
	open.value = !open.value;
	emit('card-toggle', event, props.card);
}
</script>
