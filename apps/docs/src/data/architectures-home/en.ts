import type { ArchitecturesHomeContent } from './types';

export const en: ArchitecturesHomeContent = {
	lang: 'en',

	hero: {
		title: 'Use Cases',
		description:
			'Each use case is a business situation, explained as a design: its required Products, its reference architecture, how the design works, and the guides that build it.',
	},

	directory: {
		heading: { depth: 2, slug: 'all-use-cases', text: 'All use cases' },
		intro: 'Use cases are grouped by the Solution they serve.',
		cardLink: 'Read the use case',
		icons: {
			'build-and-run-applications': 'ai ai-build-pillar',
			'improve-performance-and-reliability': 'pi pi-gauge',
			'build-and-run-ai-workloads': 'ai ai-ai-pillar',
			'secure-applications-and-networks': 'ai ai-secure-pillar',
			'deliver-media-and-streaming': 'pi pi-video',
		},
		footer: {
			prefix: 'Also useful:',
			links: [
				{ label: 'Guides', href: '/en/documentation/guides/' },
				{ label: 'How Azion works', href: '/en/documentation/fundamentals/how-it-works/' },
				{ label: 'use cases llms.txt', href: '/en/documentation/use-cases/llms.txt' },
			],
		},
	},
};
