import { main } from './algolia/reindex';

main().catch((error) => {
	console.error('[FATAL]', error.message || error);
	process.exit(1);
});
