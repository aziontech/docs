import type { DeployModelTopologyContent } from './types';

// Keep in sync with the "How the resources connect" walkthrough on the Deploy model page
// (src/content/docs/en/pages/main-menu/reference/deploy-model/deploy-model.mdx).
const READY = 'ready';

export const en: DeployModelTopologyContent = {
	lang: 'en',
	ariaLabel: 'How a Workload reaches a Release in each Environment',
	referenceLabel: 'Read the reference',
	entry: [
		{
			card: { id: 'domain', icon: 'ai ai-domains', kind: 'Domain', detail: 'example.com' },
		},
		{
			via: 'points to',
			card: {
				id: 'workload',
				icon: 'ai ai-workloads',
				kind: 'Workload',
				detail: 'Bindings, domains, a certificate per domain',
			},
		},
	],
	splitLabel: 'one binding per Environment',
	lanes: [
		{
			id: 'production',
			dashed: false,
			steps: [
				{
					card: {
						id: 'binding-production',
						icon: 'ai ai-git-branch',
						kind: 'Binding · Production',
						detail: 'Environment, Deployment, domains',
					},
				},
				{
					card: {
						id: 'deployment-production',
						icon: 'ai ai-deploy-pillar',
						kind: 'Deployment',
						detail: 'single_version · STRICT',
						href: '/en/documentation/fundamentals/deployments/',
					},
				},
				{
					via: 'serves its active Release',
					card: {
						id: 'release-active',
						icon: 'pi pi-box',
						kind: 'Release',
						detail: 'Sets one version of each resource',
						badge: 'ACTIVE',
						active: true,
						href: '/en/documentation/fundamentals/releases/',
						rows: [
							{
								id: 'application',
								icon: 'ai ai-edge-application',
								kind: 'Application',
								state: READY,
							},
							{ id: 'firewall', icon: 'ai ai-edge-firewall', kind: 'Firewall', state: READY },
						],
						dependencyLabel: 'Dependency',
						dependencies: [
							{ id: 'connector', icon: 'ai ai-edge-connectors', kind: 'Connector', state: READY },
						],
					},
				},
				{
					via: 'through the Connector',
					card: {
						id: 'origin',
						icon: 'pi pi-server',
						kind: 'Origin',
						detail: 'origin.example.com',
					},
				},
			],
		},
		{
			id: 'preview',
			dashed: true,
			steps: [
				{
					card: {
						id: 'binding-preview',
						icon: 'ai ai-git-branch',
						kind: 'Binding · Preview',
						detail: 'Another Environment',
					},
				},
				{
					card: {
						id: 'deployment-preview',
						icon: 'ai ai-deploy-pillar',
						kind: 'Deployment',
						detail: 'versioned_urls',
						href: '/en/documentation/fundamentals/deployments/',
					},
				},
				{
					card: {
						id: 'release-versioned',
						icon: 'pi pi-box',
						kind: 'Releases',
						detail: 'Each one on its own URL',
						href: '/en/documentation/fundamentals/releases/',
					},
				},
			],
		},
	],
	pinsLabel: 'sets',
	copyLabel: 'Copy diagram source',
	copiedLabel: 'Copied',
	note: 'Only a binding and an activation change what is in effect. A change to the Application stays in a draft version, which is not in effect.',
};
