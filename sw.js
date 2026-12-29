// locked/ 로 시작하는 주소는 인터넷에 파일이 없습니다.
// 이 홈의 화면이 부를 때만 저장소에서 받아 옵니다.
const 뿌리 = new URL("locked/", self.registration.scope).href;
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("message", e => { if (e.data === "맡기") e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", e => {
  if (e.request.url.startsWith(뿌리)) e.respondWith(내주기(e, decodeURIComponent(e.request.url.slice(뿌리.length).split(/[?#]/)[0])));
});
const 거절 = (s, t) => new Response(t, { status: s, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });

function 열쇠묻기(c) {
  return new Promise(ok => { const m = new MessageChannel(); m.port1.onmessage = e => ok(e.data); setTimeout(() => ok(null), 10000); c.postMessage("열쇠", [m.port2]); });
}
async function 내주기(e, id) {
  const c = e.clientId && await self.clients.get(e.clientId), 열쇠 = c && await 열쇠묻기(c);
  if (!열쇠) return 거절(403, "멘토 로그인이 필요합니다");
  const 이름 = "locked-" + 열쇠.판, 창고 = await caches.open(이름), 있음 = await 창고.match(뿌리 + id);
  if (있음) return 있음;
  let r;
  try { r = await 가져오기(id, 열쇠); } catch { try { r = await 가져오기(id, 열쇠); } catch (x) { return 거절(x.status || 503, "받아 오지 못했습니다"); } }
  if (!r) return 거절(404, "없는 자료입니다");
  const 답 = new Response(r.d, { headers: { "Content-Type": r.t, "Cache-Control": "no-store" } });
  e.waitUntil(창고.put(뿌리 + id, 답.clone()).then(async () => { for (const k of await caches.keys()) if (k.startsWith("locked-") && k !== 이름) await caches.delete(k); }).catch(() => {}));
  return 답;
}

// 한꺼번에 부른 그림은 묶어서 받습니다(작은 그림 12장, 큰 그림 2장씩).
const 기다림 = new Map(); let 줄 = [], 예약 = 0;
function 가져오기(id, 열쇠) {
  if (!기다림.has(id)) {
    const p = new Promise((ok, no) => 줄.push({ id, 열쇠, ok, no })).finally(() => 기다림.delete(id));
    기다림.set(id, p); 예약 ||= setTimeout(보내기, 25);
  }
  return 기다림.get(id);
}
function 보내기() {
  const 모두 = 줄; 줄 = []; 예약 = 0;
  for (const [L, n] of [[모두.filter(x => x.id.includes("/t/")), 12], [모두.filter(x => !x.id.includes("/t/")), 2]])
    while (L.length) 받기(L.splice(0, n));
}
async function 받기(L) {
  const { 토큰, 저장소, 문서길 } = L[0].열쇠;
  try {
    const r = await fetch(저장소 + 문서길 + ":batchGet", { method: "POST", headers: { ...(토큰 && { Authorization: "Bearer " + 토큰 }), "Content-Type": "application/json" }, body: JSON.stringify({ documents: L.map(x => `${문서길}/locked/${x.id.replaceAll("/", "~")}`) }) });
    if (!r.ok) throw Object.assign(new Error(), { status: r.status });
    const 찾음 = new Map((await r.json()).filter(x => x.found).map(x => [x.found.name.split("/").pop(), x.found.fields]));
    for (const x of L) { const f = 찾음.get(x.id.replaceAll("/", "~")); x.ok(f && { t: f.t.stringValue, d: Uint8Array.from(atob(f.d.bytesValue), c => c.charCodeAt(0)) }); }
  } catch (e) { L.forEach(x => x.no(e)); }
}
