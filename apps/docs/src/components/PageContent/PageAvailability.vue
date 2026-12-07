<template>
	<!-- Only on a page of a single version that is not the current one. Anywhere else this renders
	     nothing, so the header has no gap; the stage sits beside the title and the version in the
	     header's select. The action takes the reader to the equivalent page in the current version;
	     from a page of an opt-in version it also chooses that version, as the select would. -->
	<Message
		v-if="notCurrent"
		:severity="severity"
		size="medium"
		:closable="false"
		:action-label="actionLabel"
		@action="goToCounterpart"
	>
		{{ fill(message, { version: labelOf(notCurrent) }) }}
	</Message>
</template>

<script setup lang="ts">
import { computed } from 'vue';

import Message from '@aziontech/webkit/message';

import { usePlatformVersion } from '~/composables/use-platform-version';
import {
	CURRENT_VERSION,
	OPT_IN_VERSION_IDS,
	PLATFORM_VERSIONS,
	declaredVersionsOf,
	pageVersionOf,
	type PageAvailability,
	type PlatformVersion,
	type Stage,
} from '~/nav/versions';

export interface PageAvailabilityLabels {
	/** Templates with `{version}`: what the page documents, by the stage of that version (`ga` when it has none). */
	bannerMessages: Record<Stage | 'ga', string>;
	/** Template with `{name}`: the action that opens the equivalent page in the current version. */
	bannerAction: string;
	/** Template with `{version}`: the same action when the equivalent page shares this page's title. */
	bannerActionVersion: string;
}

// Astro hands an island's `slot="details"` to the component as an attribute; it must not reach the root.
defineOptions({ name: 'PageAvailability', inheritAttrs: false });

const props = defineProps<{
	availability: PageAvailability;
	labels: PageAvailabilityLabels;
	/** The page's title: an equivalent page with the same one is named by its version instead. */
	title: string;
}>();

const { setVersion } = usePlatformVersion(
	pageVersionOf(props.availability),
	declaredVersionsOf(props.availability)
);

const labelOf = (id: PlatformVersion) =>
	PLATFORM_VERSIONS.find((item) => item.id === id)?.label ?? id;

const fill = (template: string, values: Record<string, string>) =>
	template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? '');

/** The single version the page documents, when it is not the current one. */
const notCurrent = computed(() => {
	const only = pageVersionOf(props.availability);
	return only && only !== CURRENT_VERSION ? only : undefined;
});
const stageOf = (id: PlatformVersion): Stage | undefined => {
	const entry = PLATFORM_VERSIONS.find((item) => item.id === id);
	return entry && 'stage' in entry ? entry.stage : undefined;
};
const message = computed(() =>
	notCurrent.value ? props.labels.bannerMessages[stageOf(notCurrent.value) ?? 'ga'] : ''
);
// A deprecated version warns; a version that is not out yet only informs.
const severity = computed(() =>
	notCurrent.value && stageOf(notCurrent.value) === 'deprecated' ? 'warning' : 'info'
);

const counterpart = computed(() => props.availability.counterparts[CURRENT_VERSION]);

// "Go to Workloads" names a different product; "Go to How to provision files" would name this page.
const actionLabel = computed(() => {
	const target = counterpart.value;
	if (!target) return '';
	return target.label === props.title
		? fill(props.labels.bannerActionVersion, { version: labelOf(CURRENT_VERSION) })
		: fill(props.labels.bannerAction, { name: target.label });
});

function goToCounterpart() {
	if (!counterpart.value) return;
	if (notCurrent.value && OPT_IN_VERSION_IDS.includes(notCurrent.value))
		setVersion(CURRENT_VERSION);
	window.location.assign(counterpart.value.href);
}
</script>
