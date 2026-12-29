// 로그인 확인. 각 화면에서 await 입장() 을 부르면 멘토로 확인될 때까지 기다립니다.
import { firebaseConfig, 저장소, 시험로그인 } from "./config.js";
const 뿌리 = new URL("./", import.meta.url), SDK = "https://www.gstatic.com/firebasejs/12.6.0/";
export const 문서길 = `projects/${firebaseConfig.projectId}/databases/(default)/documents`;
let auth, F, 나 = null, 판 = "";

const 창 = document.createElement("div");
창.id = "gate"; 창.setAttribute("role", "dialog"); 창.setAttribute("aria-label", "로그인");
창.innerHTML = `<style>
#gate{position:fixed;inset:0;z-index:9999;display:grid;align-content:center;justify-items:start;gap:14px;padding:8vh max(24px,9vw);background:linear-gradient(8deg,#ff2e6e 0 24%,transparent 24.2%),#130b26;color:#fff;font:500 18px/1.6 "본문","Malgun Gothic",sans-serif;word-break:keep-all}
#gate h1{font:400 clamp(38px,6vw,88px)/1.15 "제목","Malgun Gothic",sans-serif;margin:0;color:#fff}#gate p{margin:0;max-width:34em;color:#cfc6e4;overflow-wrap:anywhere}
#gate div{display:flex;flex-wrap:wrap;gap:12px;margin-top:10px;min-height:54px}#gate button{min-height:54px;padding:0 30px;border:1px solid #5dd6f3;border-radius:27px;background:#5dd6f3;color:#130b26;font-family:inherit;font-weight:700;font-size:18px;cursor:pointer}#gate button+button{background:#130b26;color:#fff}#gate button:focus-visible{outline:3px solid #fff;outline-offset:3px}
</style><h1>멘토 상담 홈</h1><p role="status"></p><div></div>`;
document.body.append(창);
function 보여주기(글, ...버튼) {
  창.querySelector("p").textContent = 글;
  const b = 창.querySelector("div"); b.innerHTML = "";
  버튼.forEach(([t, f]) => { const e = document.createElement("button"); e.textContent = t; e.onclick = f; b.append(e); });
}

export async function 요청(길, 본문) {
  const r = await fetch(저장소 + 길, { method: 본문 ? "POST" : "GET", headers: { Authorization: "Bearer " + await auth.currentUser.getIdToken(), ...(본문 && { "Content-Type": "application/json" }) }, body: 본문 && JSON.stringify(본문) });
  if (!r.ok) throw Object.assign(new Error("저장소 응답 " + r.status), { status: r.status });
  return r.json();
}
const 막힘 = e => { if (e.status === 403 || e.status === 404) return null; throw e; };
const 비우기 = async () => { for (const k of await caches.keys()) if (k.startsWith("locked-")) await caches.delete(k); };
export async function 나가기() { 나 = null; await 비우기(); await F.signOut(auth); location.reload(); }

// 그림을 대신 받아 오는 일꾼(sw.js)이 물으면, 확인된 멘토일 때만 열쇠를 건넵니다.
navigator.serviceWorker?.addEventListener("message", async e => {
  if (e.data !== "열쇠") return;
  let 답 = null;
  try { if (나 && auth.currentUser) 답 = { 토큰: await auth.currentUser.getIdToken(), 저장소, 문서길, 판 }; } catch {}
  e.ports[0].postMessage(답);
});
navigator.serviceWorker?.startMessages();
async function 일꾼() {
  if (!navigator.serviceWorker) throw new Error("이 브라우저는 지원하지 않습니다");
  const 등록 = await navigator.serviceWorker.register(new URL("sw.js", 뿌리), { scope: 뿌리.pathname });
  await navigator.serviceWorker.ready;
  if (navigator.serviceWorker.controller) return;
  await new Promise((ok, no) => {
    navigator.serviceWorker.addEventListener("controllerchange", ok, { once: true });
    등록.active?.postMessage("맡기");
    setTimeout(() => no(new Error("일꾼 응답 없음")), 8000);
  });
}

async function 로그인() {
  const g = new F.GoogleAuthProvider(); g.setCustomParameters({ prompt: "select_account" });
  try { await F.signInWithPopup(auth, g); }
  catch (e) {
    if (["auth/popup-closed-by-user", "auth/cancelled-popup-request"].includes(e.code)) return;
    보여주기(e.code === "auth/popup-blocked" ? "로그인 창이 막혔습니다. 주소창 옆의 팝업 차단을 풀고 다시 눌러 주세요." : "로그인하지 못했습니다. 인터넷 연결을 확인하고 다시 눌러 주세요.", ["구글로 로그인", 로그인]);
  }
}
// 누가 관리자인지는 저장소 규칙만 압니다. 멘토 명단 전체가 열리면 관리자입니다.
async function 자격(메일) {
  if (await 요청(`${문서길}/mentors?pageSize=1`).catch(막힘)) return "관리자";
  const m = await 요청(`${문서길}/mentors/${encodeURIComponent(메일)}`).catch(막힘);
  return m?.fields?.active?.booleanValue === true ? "멘토" : "";
}

export async function 입장(관리자만 = false) {
  보여주기("로그인을 확인하고 있습니다");
  try {
    const { initializeApp } = await import(SDK + "firebase-app.js");
    F = await import(SDK + "firebase-auth.js");
    auth = F.getAuth(initializeApp(firebaseConfig));
    if (시험로그인) F.connectAuthEmulator(auth, 시험로그인, { disableWarnings: true });
  } catch (e) { console.warn(e); 보여주기("인터넷 연결을 확인한 다음 다시 시도해 주세요.", ["다시 시도", () => location.reload()]); return new Promise(() => {}); }
  return new Promise(들어감 => F.onAuthStateChanged(auth, async u => {
    if (나) { if (!u || u.email.toLowerCase() !== 나.메일) location.reload(); return; }
    if (!u) {
      await 비우기();
      if (/KAKAOTALK/i.test(navigator.userAgent)) return 보여주기("카카오톡 안에서는 구글 로그인이 되지 않습니다. 크롬이나 사파리로 열어 주세요.", ["다른 브라우저로 열기", () => location.href = "kakaotalk://web/openExternal?url=" + encodeURIComponent(location.href)]);
      return 보여주기("멘토만 볼 수 있습니다. 등록된 구글 계정으로 로그인해 주세요.", ["구글로 로그인", 로그인]);
    }
    보여주기("로그인을 확인하고 있습니다");
    const 메일 = u.email.toLowerCase();
    try {
      const 급 = await 자격(메일);
      if (!급 || 관리자만 && 급 !== "관리자") {
        if (!급) await 비우기();
        return 보여주기(급 ? "관리자만 볼 수 있는 화면입니다." : `${메일} 계정은 멘토 명단에 없습니다. 원장님께 등록을 요청하거나 다른 계정으로 로그인해 주세요.`, ["다른 계정으로 로그인", 로그인], ["홈으로", () => location.href = 뿌리.href]);
      }
      판 = (await 요청(`${문서길}/locked/_index`).catch(e => { if (e.status === 404) return null; throw e; }))?.fields.stamp.stringValue || "0";
      await 일꾼();
      나 = { 메일, 관리자: 급 === "관리자" }; 창.remove(); 들어감(나);
    } catch (e) { console.warn(e); 보여주기("자료를 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.", ["다시 시도", () => location.reload()], ["로그아웃", 나가기]); }
  }));
}
