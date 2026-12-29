// 로그인 확인. 각 화면에서 await 입장() 을 부르면 멘토로 확인될 때까지 기다립니다.
import { firebaseConfig, 저장소, 계정소, 시험로그인, 공개 } from "./config.js";
const 뿌리 = new URL("./", import.meta.url), SDK = "https://www.gstatic.com/firebasejs/12.6.0/";
export const 문서길 = `projects/${firebaseConfig.projectId}/databases/(default)/documents`;
let auth, F, 나 = null, 판 = "";

const 창 = document.createElement("div");
창.id = "gate"; 창.setAttribute("role", "dialog"); 창.setAttribute("aria-label", "로그인");
창.innerHTML = `<style>
#gate{position:fixed;inset:0;z-index:9999;display:grid;align-content:center;justify-items:start;gap:14px;padding:8vh max(24px,9vw);background:linear-gradient(8deg,#ff2e6e 0 24%,transparent 24.2%),#130b26;color:#fff;font:500 18px/1.6 "본문","Malgun Gothic",sans-serif;word-break:keep-all}
#gate h1{font:400 clamp(38px,6vw,88px)/1.15 "제목","Malgun Gothic",sans-serif;margin:0;color:#fff}#gate p{margin:0;max-width:34em;color:#cfc6e4;overflow-wrap:anywhere}
#gate div{display:flex;flex-wrap:wrap;gap:12px;margin-top:10px;min-height:54px}#gate form{display:flex;flex-wrap:wrap;gap:12px;align-items:end;width:100%;max-width:460px;margin-top:10px}#gate label{flex:1 1 180px;font-weight:700;font-size:16px}#gate input{display:block;width:100%;min-height:54px;margin-top:6px;padding:0 16px;border:1px solid #8d84a8;border-radius:8px;background:#1d1433;color:#fff;font-family:inherit;font-size:18px}#gate input:focus-visible{outline:3px solid #5dd6f3}#gate .sub{min-height:44px;padding:0;border:0;background:none;color:#fff;font-size:16px;text-decoration:underline;text-underline-offset:5px}#gate button:disabled{opacity:.6}
#gate button{min-height:54px;padding:0 30px;border:1px solid #5dd6f3;border-radius:27px;background:#5dd6f3;color:#130b26;font-family:inherit;font-weight:700;font-size:18px;cursor:pointer}#gate button+button{background:#130b26;color:#fff}#gate button:focus-visible{outline:3px solid #fff;outline-offset:3px}
</style><h1>멘토 상담 홈</h1><p role="status"></p><form style="display:none"><label>비밀번호<input name="p" type="password" required autocomplete="current-password"></label><button>로그인</button></form><div></div>`;
document.body.append(창);
const 폼 = 창.querySelector("form");
function 보여주기(글, ...버튼) {
  창.querySelector("p").textContent = 글; 폼.style.display = "none";
  const b = 창.querySelector("div"); b.innerHTML = "";
  버튼.forEach(([t, f]) => { const e = document.createElement("button"); e.textContent = t; e.onclick = f; b.append(e); });
}

// 멘토는 모두 같은 공용 비밀번호, 원장님은 구글로 들어옵니다. 비밀번호는 이 파일에 적지 않습니다.
function 로그인화면(글) {
  보여주기(글 || "멘토만 볼 수 있습니다. 비밀번호를 입력해 주세요.", ["원장님은 구글로 로그인", 구글로그인]);
  창.lastElementChild.firstChild.className = "sub"; 폼.style.display = "";
}
export const 공용 = "공용";
export const 가짜메일 = s => `${s}@mentor-home.invalid`;
폼.onsubmit = async e => {
  e.preventDefault(); const b = 폼.querySelector("button"); b.disabled = true; b.textContent = "확인 중";
  let 글 = "";
  try {
    const r = await fetch(`${저장소}${문서길}/logins/${encodeURIComponent(공용)}`), s = r.ok && (await r.json()).fields.s.stringValue;
    if (!r.ok && ![400, 403, 404].includes(r.status)) throw new Error("저장소 응답 " + r.status);
    if (s) await F.signInWithEmailAndPassword(auth, 가짜메일(s), 폼.p.value); else 글 = "아직 비밀번호가 정해지지 않았습니다. 원장님께 알려 주세요.";
  } catch (x) {
    console.warn(x.code || x.message);
    글 = /credential|password|user-not-found/.test(x.code) ? "비밀번호가 맞지 않습니다. 다시 입력해 주세요." : x.code === "auth/too-many-requests" ? "여러 번 틀려서 잠시 막혔습니다. 몇 분 뒤에 다시 시도해 주세요." : "로그인하지 못했습니다. 인터넷 연결을 확인하고 다시 눌러 주세요.";
  }
  b.disabled = false; b.textContent = "로그인"; 폼.p.value = ""; if (글) { 로그인화면(글); 폼.p.focus(); }
};
// 관리 화면에서 멘토 계정을 만들 때 씁니다. 원장님 로그인은 그대로 유지됩니다.
export async function 계정만들기(메일, 비밀번호) {
  const r = await fetch(`${계정소}accounts:signUp?key=${firebaseConfig.apiKey}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: 메일, password: 비밀번호, returnSecureToken: false }) });
  if (!r.ok) throw new Error("계정 응답 " + r.status);
  return (await r.json()).localId;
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
  try { if (나 && 공개) 답 = { 토큰: null, 저장소, 문서길, 판 }; else if (나 && auth.currentUser) 답 = { 토큰: await auth.currentUser.getIdToken(), 저장소, 문서길, 판 }; } catch {}
  e.ports[0].postMessage(답);
});
navigator.serviceWorker?.startMessages();
async function 일꾼() {
  if (!navigator.serviceWorker) throw new Error("이 브라우저는 지원하지 않습니다");
  const 등록 = await navigator.serviceWorker.register(new URL("sw.js?2", 뿌리), { scope: 뿌리.pathname });
  const 새것 = 등록.installing || 등록.waiting;
  if (새것) await new Promise(ok => { 새것.addEventListener("statechange", () => 새것.state === "activated" && ok()); if (새것.state === "activated") ok(); setTimeout(ok, 8000); });
  await navigator.serviceWorker.ready;
  if (navigator.serviceWorker.controller) return;
  await new Promise((ok, no) => {
    navigator.serviceWorker.addEventListener("controllerchange", ok, { once: true });
    등록.active?.postMessage("맡기");
    setTimeout(() => no(new Error("일꾼 응답 없음")), 8000);
  });
}

async function 구글로그인() {
  const g = new F.GoogleAuthProvider(); g.setCustomParameters({ prompt: "select_account" });
  try { await F.signInWithPopup(auth, g); }
  catch (e) {
    if (["auth/popup-closed-by-user", "auth/cancelled-popup-request"].includes(e.code)) return;
    로그인화면(e.code === "auth/popup-blocked" ? "로그인 창이 막혔습니다. 주소창 옆의 팝업 차단을 풀고 다시 눌러 주세요." : "로그인하지 못했습니다. 인터넷 연결을 확인하고 다시 눌러 주세요.");
  }
}
// 누가 관리자인지는 저장소 규칙만 압니다. 멘토 명단 전체가 열리면 관리자입니다.
async function 자격(u) {
  if (u.providerData[0]?.providerId === "password") {
    const f = (await 요청(`${문서길}/members/${u.uid}`).catch(막힘))?.fields;
    return f?.active?.booleanValue === true ? ["멘토", f.name?.stringValue] : [];
  }
  const 메일 = u.email.toLowerCase();
  if (await 요청(`${문서길}/mentors?pageSize=1`).catch(막힘)) return ["관리자", 메일];
  const m = await 요청(`${문서길}/mentors/${encodeURIComponent(메일)}`).catch(막힘);
  return m?.fields?.active?.booleanValue === true ? ["멘토", 메일] : [];
}

// 공개일 때: 로그인 없이 바로 보여줍니다. 관리 화면만 원장님 로그인을 확인합니다.
async function 바로입장() {
  보여주기("자료를 불러오고 있습니다");
  try {
    const r = await fetch(`${저장소}${문서길}/locked/_index`); if (!r.ok) throw new Error("저장소 응답 " + r.status);
    판 = (await r.json()).fields.stamp.stringValue; await 일꾼();
    나 = { uid: "", 이름: "", 관리자: false }; 창.remove(); return 나;
  } catch (e) {
    console.warn(e);
    if (/KAKAOTALK/i.test(navigator.userAgent)) 보여주기("카카오톡 안에서는 열리지 않습니다. 크롬이나 사파리로 열어 주세요.", ["다른 브라우저로 열기", () => location.href = "kakaotalk://web/openExternal?url=" + encodeURIComponent(location.href)]);
    else 보여주기("자료를 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.", ["다시 시도", () => location.reload()]);
    return new Promise(() => {});
  }
}

export async function 입장(관리자만 = false) {
  if (공개 && !관리자만) return 바로입장();
  보여주기("로그인을 확인하고 있습니다");
  try {
    const { initializeApp } = await import(SDK + "firebase-app.js");
    F = await import(SDK + "firebase-auth.js");
    auth = F.getAuth(initializeApp(firebaseConfig));
    if (시험로그인) F.connectAuthEmulator(auth, 시험로그인, { disableWarnings: true });
  } catch (e) { console.warn(e); 보여주기("인터넷 연결을 확인한 다음 다시 시도해 주세요.", ["다시 시도", () => location.reload()]); return new Promise(() => {}); }
  return new Promise(들어감 => F.onAuthStateChanged(auth, async u => {
    if (나) { if (!u || u.uid !== 나.uid) location.reload(); return; }
    if (!u) {
      await 비우기();
      if (/KAKAOTALK/i.test(navigator.userAgent)) return 보여주기("카카오톡 안에서는 열리지 않습니다. 크롬이나 사파리로 열어 주세요.", ["다른 브라우저로 열기", () => location.href = "kakaotalk://web/openExternal?url=" + encodeURIComponent(location.href)]);
      return 로그인화면();
    }
    보여주기("로그인을 확인하고 있습니다");
    try {
      const [급, 이름] = await 자격(u);
      if (!급 || 관리자만 && 급 !== "관리자") {
        if (!급) await 비우기();
        return 보여주기(급 ? "관리자만 볼 수 있는 화면입니다." : "비밀번호가 바뀌었거나 이용할 수 없는 계정입니다. 다시 로그인해 주세요.", ["다시 로그인", 나가기], ["홈으로", () => location.href = 뿌리.href]);
      }
      판 = (await 요청(`${문서길}/locked/_index`).catch(e => { if (e.status === 404) return null; throw e; }))?.fields.stamp.stringValue || "0";
      await 일꾼();
      나 = { uid: u.uid, 이름, 관리자: 급 === "관리자" }; 창.remove(); 들어감(나);
    } catch (e) { console.warn(e); 보여주기("자료를 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.", ["다시 시도", () => location.reload()], ["로그아웃", 나가기]); }
  }));
}
