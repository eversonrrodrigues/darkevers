// Service worker do site Darkevers — estratégia de atualização:
// - Navegação (HTML): rede primeiro. Versão nova aparece na próxima abertura
//   com internet; sem internet, usa a cópia guardada (offline).
// - Ícones/manifest: cache primeiro, com atualização em segundo plano.
// - O save do jogador NUNCA fica neste cache: ele mora no armazenamento do
//   navegador para este endereço, que a atualização não apaga.
// Ao publicar uma versão nova, troque o número da versão abaixo
// e suba este sw.js junto do index.html: é a troca dele que faz
// o aviso "Nova versão disponível" aparecer para o jogador.
const VERSION = 'darkevers-v5';
const CORE = ['./', './index.html', './manifest.webmanifest',
              './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => cache.addAll(CORE))
      // Sem skipWaiting aqui: a versão nova fica esperando e a página
      // mostra o aviso; ela só ativa quando o jogador tocar nele.
      // Na primeira instalação não há versão anterior, então ativa só.
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'DK_SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    // Rede primeiro: nunca prende o jogador numa versão velha.
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(req, copy));
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
