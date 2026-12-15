import type { DeployModelTopologyContent } from './types';

// Mantenha em sincronia com o passo a passo de "Como os recursos se ligam" na página Modelo de deploy
// (src/content/docs/pt-br/pages/menu-principal/referencia/modelo-de-deploy/modelo-de-deploy.mdx).
const READY = 'ready';

export const ptBr: DeployModelTopologyContent = {
	lang: 'pt-br',
	ariaLabel: 'Como um Workload chega a uma Release em cada Environment',
	referenceLabel: 'Leia a referência',
	entry: [
		{
			card: { id: 'domain', icon: 'ai ai-domains', kind: 'Domínio', detail: 'example.com' },
		},
		{
			via: 'aponta para',
			card: {
				id: 'workload',
				icon: 'ai ai-workloads',
				kind: 'Workload',
				detail: 'Bindings, domínios, um certificado por domínio',
			},
		},
	],
	splitLabel: 'um binding por Environment',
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
						detail: 'Environment, Deployment, domínios',
					},
				},
				{
					card: {
						id: 'deployment-production',
						icon: 'ai ai-deploy-pillar',
						kind: 'Deployment',
						detail: 'single_version · STRICT',
						href: '/pt-br/documentacao/fundamentos/deployments/',
					},
				},
				{
					via: 'serve a Release ativa',
					card: {
						id: 'release-active',
						icon: 'pi pi-box',
						kind: 'Release',
						detail: 'Define uma versão de cada recurso',
						badge: 'ACTIVE',
						active: true,
						href: '/pt-br/documentacao/fundamentos/releases/',
						rows: [
							{
								id: 'application',
								icon: 'ai ai-edge-application',
								kind: 'Application',
								state: READY,
							},
							{ id: 'firewall', icon: 'ai ai-edge-firewall', kind: 'Firewall', state: READY },
						],
						dependencyLabel: 'Dependência',
						dependencies: [
							{ id: 'connector', icon: 'ai ai-edge-connectors', kind: 'Connector', state: READY },
						],
					},
				},
				{
					via: 'pelo Connector',
					card: {
						id: 'origin',
						icon: 'pi pi-server',
						kind: 'Origem',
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
						detail: 'Outro Environment',
					},
				},
				{
					card: {
						id: 'deployment-preview',
						icon: 'ai ai-deploy-pillar',
						kind: 'Deployment',
						detail: 'versioned_urls',
						href: '/pt-br/documentacao/fundamentos/deployments/',
					},
				},
				{
					card: {
						id: 'release-versioned',
						icon: 'pi pi-box',
						kind: 'Releases',
						detail: 'Cada uma na própria URL',
						href: '/pt-br/documentacao/fundamentos/releases/',
					},
				},
			],
		},
	],
	pinsLabel: 'define',
	copyLabel: 'Copiar o código do diagrama',
	copiedLabel: 'Copiado',
	note: 'Só um binding e uma ativação mudam o que está em vigor. Uma mudança na Application fica em uma versão draft, que não está em vigor.',
};
