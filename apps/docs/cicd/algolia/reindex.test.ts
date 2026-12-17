import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { createServer, type IncomingMessage, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { createClient, uploadBatches, withObjectID, type AlgoliaRecord } from './reindex';

interface BatchOperation {
	action: string;
	body: AlgoliaRecord;
}

interface FakeAlgolia {
	server: Server;
	port: number;
	stored: Map<string, AlgoliaRecord>;
	calls: string[];
	batches: BatchOperation[][];
}

const INDEX = 'azion-doc-test';
const SLOW_UPLOAD_MS = 2500;

const page = (position: number, extra: AlgoliaRecord = {}): AlgoliaRecord => ({
	repository: 'docs',
	title: `Page ${position}`,
	body: 'body',
	url: `https://www.azion.com/pt-br/documentacao/page-${position}/`,
	...extra,
});

const pages = (count: number): AlgoliaRecord[] =>
	Array.from({ length: count }, (_, position) => page(position + 1));

const readBody = (request: IncomingMessage): Promise<Buffer> =>
	new Promise((resolve) => {
		const chunks: Buffer[] = [];
		request.on('data', (chunk: Buffer) => chunks.push(chunk));
		request.on('end', () => resolve(Buffer.concat(chunks)));
	});

async function startFakeAlgolia(firstBatchDelayMs = 0): Promise<FakeAlgolia> {
	const stored = new Map<string, AlgoliaRecord>();
	const calls: string[] = [];
	const batches: BatchOperation[][] = [];
	let generatedIds = 0;

	const server = createServer(async (request, response) => {
		const raw = await readBody(request);
		const operation = new URL(request.url ?? '', 'http://localhost').pathname.split('/').pop();

		if (operation === 'clear') {
			calls.push('clear');
			stored.clear();
			response.end(JSON.stringify({ taskID: calls.length }));
			return;
		}

		if (operation !== 'batch') {
			response.statusCode = 404;
			response.end('{}');
			return;
		}

		const compressed = request.headers['content-encoding']?.includes('gzip');
		const payload = JSON.parse((compressed ? gunzipSync(raw) : raw).toString());
		const operations: BatchOperation[] = payload.requests;

		calls.push('batch');
		batches.push(operations);
		for (const { action, body } of operations) {
			const id = action === 'addObject' ? `generated-${++generatedIds}` : String(body.objectID);
			stored.set(id, body);
		}

		const delay = batches.length === 1 ? firstBatchDelayMs : 0;
		setTimeout(() => {
			if (!response.destroyed) {
				response.end(JSON.stringify({ taskID: calls.length, objectIDs: [] }));
			}
		}, delay);
	});

	await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));

	return { server, port: (server.address() as AddressInfo).port, stored, calls, batches };
}

const indexOn = (
	fake: FakeAlgolia,
	timeouts?: { connect: number; read: number; write: number }
) => {
	const host = { url: `127.0.0.1:${fake.port}`, protocol: 'http' };

	return createClient(
		{ app: 'TESTAPP', api: 'test-key' },
		{ hosts: [host, host], ...(timeouts ? { timeouts } : {}) }
	).initIndex(INDEX);
};

describe('withObjectID', () => {
	test('uses the page url as the objectID', () => {
		const record = page(1);

		expect(withObjectID(record)).toEqual({ ...record, objectID: record.url });
	});

	test('gives the same objectID to the same page on every run', () => {
		expect(withObjectID(page(7))?.objectID).toBe(withObjectID(page(7))?.objectID);
	});

	test('leaves the source record untouched', () => {
		const record = page(1);

		withObjectID(record);

		expect(record).not.toHaveProperty('objectID');
	});

	test.each([
		['is missing', { url: undefined }],
		['is empty', { url: '' }],
		['is not a string', { url: 42 }],
	])('returns null when the url %s', (_case, extra) => {
		expect(withObjectID(page(1, extra))).toBeNull();
	});
});

describe('uploadBatches', () => {
	let directory: string;
	let fake: FakeAlgolia;

	const payloadFile = async (records: AlgoliaRecord[]): Promise<string> => {
		const filepath = join(directory, 'doc-all-data.json');
		await writeFile(filepath, JSON.stringify(records));
		return filepath;
	};

	beforeEach(async () => {
		directory = await mkdtemp(join(tmpdir(), 'algolia-reindex-'));
		vi.spyOn(console, 'log').mockImplementation(() => {});
		vi.spyOn(console, 'warn').mockImplementation(() => {});
	});

	afterEach(async () => {
		vi.restoreAllMocks();
		fake.server.closeAllConnections();
		await new Promise((resolve) => fake.server.close(resolve));
		await rm(directory, { recursive: true, force: true });
	});

	test('clears the index before uploading', async () => {
		fake = await startFakeAlgolia();

		await uploadBatches(indexOn(fake), await payloadFile(pages(3)));

		expect(fake.calls).toEqual(['clear', 'batch']);
	});

	test('sends every record with its url as the objectID and never asks Algolia to generate one', async () => {
		fake = await startFakeAlgolia();
		const records = pages(5);

		await uploadBatches(indexOn(fake), await payloadFile(records));

		const operations = fake.batches.flat();
		expect(operations.map(({ action }) => action)).toEqual(Array(5).fill('updateObject'));
		expect(operations.map(({ body }) => body.objectID)).toEqual(records.map(({ url }) => url));
	});

	test('splits the upload into requests of at most 100 records', async () => {
		fake = await startFakeAlgolia();

		await uploadBatches(indexOn(fake), await payloadFile(pages(250)));

		expect(fake.batches.map((batch) => batch.length)).toEqual([100, 100, 50]);
		expect(fake.stored.size).toBe(250);
	});

	test('skips a record with no url or over the size limit and uploads the rest', async () => {
		fake = await startFakeAlgolia();
		const records = [
			page(1),
			page(2, { url: '' }),
			page(3, { body: 'x'.repeat(100_001) }),
			page(4),
		];

		await uploadBatches(indexOn(fake), await payloadFile(records));

		expect([...fake.stored.keys()]).toEqual([records[0].url, records[3].url]);
		expect(console.warn).toHaveBeenCalledTimes(2);
	});

	test('stores one copy of each page when the client retries a batch Algolia already accepted', async () => {
		fake = await startFakeAlgolia(1500);
		const records = pages(250);

		await uploadBatches(
			indexOn(fake, { connect: 1, read: 1, write: 1 }),
			await payloadFile(records)
		);

		expect(fake.batches).toHaveLength(4);
		expect(fake.batches[1]).toEqual(fake.batches[0]);
		expect(fake.stored.size).toBe(250);
		expect(new Set([...fake.stored.values()].map(({ url }) => url)).size).toBe(250);
	}, 20_000);

	test('does not cut and resend an upload that takes longer than two seconds to be answered', async () => {
		fake = await startFakeAlgolia(SLOW_UPLOAD_MS);

		await uploadBatches(indexOn(fake), await payloadFile(pages(250)));

		expect(fake.batches).toHaveLength(3);
		expect(fake.stored.size).toBe(250);
	}, 20_000);
});
