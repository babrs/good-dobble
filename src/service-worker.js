/// <reference types="@sveltejs/kit" />
/// <reference lib="webworker" />
import { build, files, prerendered, version } from '$service-worker';

const sw = /** @type {ServiceWorkerGlobalScope} */ (/** @type {unknown} */ (self));
const CACHE = `good-dobble-${version}`;
const BASE = self.location.pathname.split('/').slice(0, -1).join('/');

/**
 * Список для предзагрузки. `prerendered` уже содержит все статические страницы,
 * собранные SvelteKit, поэтому вручную перечислять маршруты не нужно — раньше
 * здесь был устаревший `/product/dobble-baikal/`, из-за которого падала вся установка.
 */
const PRECACHE = [...new Set([...build, ...files, ...prerendered])];

/**
 * Кладём в кэш по одному адресу: если какой-то файл отдал 404, остальные всё равно
 * закэшируются, а service worker не сорвётся на `cache.addAll`.
 * @param {Cache} cache
 */
async function precache(cache) {
	await Promise.all(
		PRECACHE.map(async (path) => {
			const url = path.startsWith('http') ? path : `${BASE}${path}`;
			try {
				const request = new Request(url, { cache: 'reload' });
				const cached = await cache.match(request, { ignoreSearch: true });
				if (cached) return;
				const response = await fetch(request);
				if (response.ok) await cache.put(request, response);
			} catch (err) {
				sw.clients.matchAll().then((cs) => cs.forEach((c) => c.postMessage({ dbg: 'fail', url: String(url), err: String(err) })));
			}
		})
	);
	const keys = await cache.keys();
	sw.clients.matchAll().then((cs) => cs.forEach((c) => c.postMessage({ dbg: 'done', count: PRECACHE.length, cached: keys.length })));
}

sw.addEventListener('install', (event) => {
	event.waitUntil(
		caches
			.open(CACHE)
			.then((cache) => precache(cache))
			.then(() => sw.skipWaiting())
	);
});

sw.addEventListener('activate', (event) => {
	event.waitUntil(
		caches
			.keys()
			.then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
			.then(() => sw.clients.claim())
	);
});

sw.addEventListener('fetch', (event) => {
	const { request } = event;
	if (request.method !== 'GET') return;
	if (new URL(request.url).origin !== location.origin) return;
	event.respondWith(respond(request));
});

/**
 * Сначала кэш для ресурсов, сеть с обновлением кэша для страниц.
 * @param {Request} request
 * @returns {Promise<Response>}
 */
async function respond(request) {
	const cache = await caches.open(CACHE);
	const isPage = request.mode === 'navigate';

	if (!isPage) {
		const cached = await cache.match(request);
		if (cached) return cached;
	}

	try {
		const response = await fetch(request);
		if (response.ok && isPage) cache.put(request, response.clone());
		return response;
	} catch {
		const cached = await cache.match(request, { ignoreSearch: true });
		if (cached) return cached;
		if (isPage) {
			const { pathname } = new URL(request.url);
			const alternative = pathname.endsWith('/') ? pathname.slice(0, -1) : `${pathname}/`;
			const fallback = await cache.match(alternative);
			if (fallback) return fallback;
		}
		return Response.error();
	}
}
