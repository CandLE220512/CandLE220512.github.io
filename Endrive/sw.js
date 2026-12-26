// Only the opaque, one-use save URLs are inside the worker's scope.
// Nothing is cached or written to storage by this worker.
const scope = self.registration.scope
const root = new URL('./', self.location.href)
const offers = new Map()
const headers = {
  'Cache-Control': 'no-store',
  'Content-Security-Policy': "default-src 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
}

self.addEventListener('install', event => event.waitUntil(self.skipWaiting()))
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))

self.addEventListener('message', event => {
  const data = event.data
  const port = event.ports[0]
  if (event.origin !== root.origin || event.source?.type !== 'window') return
  if (data === 'endrive:ping') return
  if (!port || data?.type !== 'endrive:save') return
  const page = new URL(event.source.url)
  if (page.origin !== root.origin ||
      (page.pathname !== root.pathname && page.pathname !== root.pathname + 'index.html')) return
  const { id, name, size } = data
  if (typeof id !== 'string' || !/^[a-f0-9]{32}$/.test(id) ||
      typeof name !== 'string' || !name || name.length > 255 || /[\x00-\x1f\x7f/\\]/.test(name) ||
      !Number.isSafeInteger(size) || size <= 0) return
  const url = scope + id
  if (offers.has(url)) return
  let encoded
  try {
    encoded = encodeURIComponent(name).replace(/['()*]/g,
      char => '%' + char.charCodeAt(0).toString(16).toUpperCase())
  } catch { return }

  let controller, pending, timer
  let written = 0, closed = false
  function finish(status) {
    if (closed) return
    closed = true
    clearTimeout(timer)
    offers.delete(url)
    pending = undefined
    if (status === 'error') controller?.error(new Error('Download interrupted'))
    port.postMessage(status)
    port.close()
  }
  function watchdog() {
    clearTimeout(timer)
    timer = setTimeout(() => finish('error'), 120000)
  }
  function flush() {
    if (closed || !pending || controller.desiredSize <= 0) return
    const chunk = pending
    pending = undefined
    written += chunk.byteLength
    controller.enqueue(chunk)
    // The sender receives an acknowledgement only as the browser consumes
    // the stream. Keep at most one queued and one pending chunk in this worker.
    port.postMessage('written')
  }
  port.onmessageerror = () => finish('error')
  port.onmessage = ({ data }) => {
    if (closed) return
    if (!controller || pending || data === 'abort') return finish('error')
    if (data === 'end') {
      if (written !== size) return finish('error')
      controller.close()
      return finish('finished')
    }
    if (!(data instanceof Uint8Array) || data.byteLength === 0 ||
        data.byteLength > 262144 || written + data.byteLength > size) return finish('error')
    watchdog()
    pending = data
    flush()
  }
  offers.set(url, () => {
    offers.delete(url)
    watchdog()
    const body = new ReadableStream({
      start(stream) {
        controller = stream
        port.postMessage('started')
      },
      pull: flush,
      cancel: () => finish('cancelled'),
    })
    return new Response(body, {
      headers: {
        ...headers,
        'Content-Type': 'application/octet-stream',
        'Content-Length': String(size),
        'Content-Disposition': "attachment; filename*=UTF-8''" + encoded,
      },
    })
  })
  timer = setTimeout(() => finish('error'), 20000)
  port.postMessage('armed')
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (!request.url.startsWith(scope)) return
  const offer = request.method === 'GET' && request.mode === 'navigate'
    ? offers.get(request.url) : undefined
  event.respondWith(offer ? offer() : new Response(null, { status: 410, headers }))
})
