// 모든 과목 화면에 똑같이 붙는 상담 도구: 뒤로, 과목 이동, 작품 목록, 펜, 전체 화면
// 과목 목록은 자료목록.js를 따라가므로 새 과목을 넣으면 여기에도 자동으로 나옵니다.
(() => {
  const 설정 = window.상담홈 || {}, 뿌리 = new URL("./", document.currentScript.src);
  const 홈 = 설정.홈 || 뿌리.href, 지금 = 설정.지금 || location.pathname.split("/").filter(x => x && x !== "index.html").pop();
  const 주소 = x => 설정.과목?.[x.링크] || new URL(x.링크, 뿌리).href, 열린과목 = 과목.filter(x => x.링크), 이과목 = 열린과목.find(x => x.링크 === 지금 + "/");
  const q = s => document.querySelector(s), 만들기 = (t, c, h = "") => { const e = document.createElement(t); if (c) e.className = c; e.innerHTML = h; return e; };
  const 그림 = { 뒤: "M19 12H5M11 6l-6 6 6 6", 목록: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z", 펜: "M4 20l1-5L16 4l4 4L9 19zM13 7l4 4", 전체: "M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" };
  const 단추 = (이름, 아이콘, f, c = "") => { const b = 만들기("button", "tb " + c, `${아이콘 ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${그림[아이콘]}"/></svg>` : ""}<span>${이름}</span>`); b.type = "button"; b.title = 이름; b.setAttribute("aria-label", 이름); b.onclick = e => { e.stopPropagation(); f(b); }; return b; };
  document.head.append(만들기("style", "", `
.tb{display:inline-flex;align-items:center;gap:7px;flex:none;min-height:44px;padding:0 4px;font-size:15px;font-weight:700;color:#fff;white-space:nowrap}.tb svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}.tb:hover,.tb[aria-expanded=true],.tb[aria-pressed=true]{color:var(--ac)}
.tb,#pt .cl{touch-action:manipulation}.tb.sj{padding:0 14px;min-height:40px;border:1px solid var(--ac);border-radius:20px}.tb.sj::after{content:"";width:8px;height:8px;margin:-4px 0 0 3px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg)}
.top{gap:clamp(10px,1.2vw,20px)}
#tm{position:fixed;inset:var(--top) 0 0;z-index:35;background:rgba(8,5,18,.72)}#tm>div{max-height:100%;overflow:auto;overscroll-behavior:contain;padding:26px clamp(18px,3vw,48px) 34px;background:#1d1433;border-bottom:3px solid var(--ac)}
#tm section{padding:0;border:0}#tm h2{font-size:22px;margin:0 0 14px}#tm section+section{margin-top:30px}
#tm .sj2{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}#tm .sj2 a{display:block;padding:16px 18px;border:1px solid var(--line);color:#fff;text-decoration:none}#tm .sj2 b{display:block;font-size:20px}#tm .sj2 small{display:block;margin-top:2px;color:var(--soft);font-size:15px}#tm .sj2 a:hover{border-color:var(--ac)}#tm .sj2 [aria-current]{background:var(--ac);border-color:var(--ac);color:var(--on)}#tm .sj2 [aria-current] small{color:var(--on)}
#tm .ls{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:18px 14px;align-items:start}#tm .ls button{display:block;min-width:0;font-weight:700;font-size:16px;line-height:1.35}#tm .ls span{display:block;height:112px;margin-bottom:8px;overflow:hidden;background:#fff;outline:0 solid var(--ac)}#tm .ls img{width:100%;height:100%;object-fit:cover;object-position:50% 25%}#tm .ls .ct{object-fit:contain;object-position:50% 50%}#tm .ls small{display:block;font-weight:500;font-size:14px;color:var(--soft)}#tm .ls button:hover span,#tm .ls [aria-current] span{outline-width:4px}#tm .ls [aria-current]{color:var(--ac)}
#tm .fn{display:flex;flex-wrap:wrap;gap:10px}#tm .fn .tb{padding:0 18px;border:1px solid var(--line);border-radius:22px}
#pen{position:fixed;inset:0;z-index:90;width:100%;height:100%;touch-action:none;cursor:crosshair}
#pt{position:fixed;z-index:91;left:50%;bottom:calc(var(--bot,70px) + 14px);transform:translateX(-50%);display:flex;align-items:center;gap:6px;padding:8px 14px;border-radius:32px;background:var(--bg);border:2px solid var(--ac);max-width:calc(100vw - 16px)}#pt .cl{width:44px;height:44px;flex:none;border-radius:50%;background:var(--c);border:9px solid var(--bg);outline:2px solid transparent}#pt .cl[aria-pressed=true]{outline-color:#fff}#pt .tb{padding:0 9px}
#bhead .tb{min-height:40px}#zoom .zt{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);display:flex;gap:18px;padding:0 20px;border-radius:24px;background:var(--bg);cursor:default}
@media(min-width:761px){#tm[data-m=과목] .w,#tm[data-m=과목] .t,#tm[data-m=목록] .s,#tm[data-m=목록] .t{display:none}#tm[data-m=목록] .w{margin-top:0}}
@media(max-width:1560px){.top .logo,.top .gp span.fl{display:none}}
@media(max-width:1240px){.top .tl span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.top .tl{min-width:44px;justify-content:center}.top{gap:8px}}
@media(max-width:760px){.top>.tl:not(.bk),#reset{display:none!important}.top{gap:10px}.top .works button{font-size:14px}#tm .sj2{grid-template-columns:1fr 1fr;gap:10px}#tm .sj2 a{padding:12px 14px}#tm .sj2 b{font-size:17px}#tm .sj2 small{font-size:14px}#tm .ls{grid-template-columns:1fr 1fr}#pt .tb span{font-size:14px}#pt .tb svg{display:none}#pt{gap:2px;padding:6px 8px}#bhead .full{display:none}}
@media(max-width:380px){.top{gap:6px;padding-inline:12px}.tb.sj{padding:0 10px;font-size:14px}}`));

  // 뒤로: 확대한 곳이 있으면 먼저 풀고, 없으면 바로 전에 보던 화면으로 갑니다. 처음 연 화면이면 상담 홈으로 갑니다.
  let 길 = []; try { 길 = JSON.parse(sessionStorage.상담길 || "[]"); } catch {}
  const 적기 = () => { const u = location.href; if (길.at(-2) === u) 길.pop(); else if (길.at(-1) !== u) 길.push(u); try { sessionStorage.상담길 = JSON.stringify(길 = 길.slice(-60)); } catch {} };
  const 높이 = {}; let 앞 = location.hash, 되돌아감 = false;
  const 뒤로 = () => { if (typeof marked !== "undefined" && marked >= 0) return mark(-1); if (길.length < 2) { if (전체중()) 기억(true); return location.href = 홈; } if (전체중()) 기억(true); 되돌아감 = true; history.back(); };
  addEventListener("scroll", () => { if (location.hash === 앞) 높이[앞] = scrollY; }, { passive: true });
  addEventListener("hashchange", () => { if (전체중()) 기억(false); 앞 = location.hash; 적기(); 닫기(); 펜끄기(); if (되돌아감) { const y = 높이[앞] || 0; requestAnimationFrame(() => scrollTo({ top: y, behavior: "instant" })); } 되돌아감 = false; });
  addEventListener("pageshow", () => { 적기(); 펜끄기(); 닫기(); });

  // 크게 보기나 포폴 넘겨 보기를 연 채 휴대폰의 뒤로를 누르면 그 창만 닫힙니다.
  const 창들 = ["#book", "#read", "#zoom"].map(q).filter(Boolean), 연창 = () => 창들.filter(x => !x.hidden), 깊이 = () => history.state?.창 || 0;
  창들.forEach(x => new MutationObserver(() => { const n = 연창().length; if (n > 깊이()) history.pushState({ 창: n }, ""); else if (n < 깊이()) history.back(); }).observe(x, { attributeFilter: ["hidden"] }));
  addEventListener("popstate", () => { const L = 연창(); while (L.length > 깊이()) L.pop().hidden = true; 펜끄기(); });

  // 과목 이동과 작품 목록
  const 판 = 만들기("div", "", "<div></div>"); 판.id = "tm"; 판.hidden = true; document.body.append(판); 판.onclick = e => { if (e.target === 판) 닫기(); };
  function 닫기() { 판.hidden = true; document.querySelectorAll(".top [aria-expanded]").forEach(b => b.setAttribute("aria-expanded", false)); }
  const 작품들 = () => typeof lists !== "undefined" && typeof 주소이름 !== "undefined"
    ? 작품.map(p => { const c = when(p), i = lists[c].indexOf(p.이름); return { 이름: p.이름, 글: p.과정, 그림: p.애프터[0].파일, 바탕: p.애프터[0].바탕, 해시: `${주소이름[c]}-${i}`, 가기: () => go(`${c}/${i}`) }; })
    : [["work", 작품], ["folio", 포폴]].flatMap(([k, L]) => L.map((w, i) => ({ 이름: w.제목, 글: `${w.이름}${k === "folio" ? " · 포폴 설명" : ""}`, 그림: (w.표지 || w.단계.at(-1)).그림.파일, 해시: `${k}-${i}`, 가기: () => go(`${k}-${i}`) })));
  function 열기(m, b) {
    if (!판.hidden && 판.dataset.m === m) return 닫기(); 닫기(); 판.dataset.m = m; b.setAttribute("aria-expanded", true);
    const d = 판.firstChild; d.innerHTML = `<section class="s"><h2>어떤 과목으로 갈까요?</h2><div class="sj2">${열린과목.map(x => `<a href="${주소(x)}"${x === 이과목 ? ' aria-current="page"' : ""}><b>${x.이름}</b><small>${x.분야}</small></a>`).join("")}<a href="${홈}"><b>상담 홈</b><small>과목과 상담 도구 모두 보기</small></a></div></section><section class="t"><h2>설명 도구</h2><div class="fn"></div></section><section class="w"><h2>${이과목?.이름 || ""} 작품 목록</h2><div class="ls"></div></section>`;
    d.querySelector("[aria-current]")?.addEventListener("click", e => { e.preventDefault(); 닫기(); });
    d.querySelector(".sj2").addEventListener("click", e => e.target.closest("a") && 전체중() && 기억(true)); d.querySelector(".fn").append(단추("펜", "펜", () => { 닫기(); 펜켜기(); }), ...(전체됨 ? [단추("전체 화면", "전체", () => { 닫기(); 전체화면(); })] : []), 단추("이 과목 처음으로", "", () => { 닫기(); q("#reset").click(); }));
    작품들().forEach(w => { const e = 만들기("button", "", `<span${w.바탕 ? ` style="background:${w.바탕}"` : ""}><img${w.바탕 ? ' class="ct"' : ""} loading="lazy" src="${small(w.그림)}" alt=""></span>${w.이름}<small>${w.글}</small>`), h = location.hash.slice(1); if (h === w.해시 || h.startsWith(w.해시 + "-")) e.setAttribute("aria-current", true); e.onclick = () => { 닫기(); w.가기(); }; d.querySelector(".ls").append(e); });
    판.hidden = false; d.scrollTop = 0;
  }

  // 전체 화면. 과목을 옮기면 브라우저가 전체 화면을 풀기 때문에, 새 화면을 처음 누를 때 다시 켭니다.
  const 몸 = document.documentElement, 켜기 = 몸.requestFullscreen || 몸.webkitRequestFullscreen, 전체됨 = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled) && !!켜기;
  const 전체중 = () => !!(document.fullscreenElement || document.webkitFullscreenElement), 전체켜기 = () => { try { return Promise.resolve(켜기.call(몸)).catch(() => {}); } catch {} };
  const 전체화면 = () => 전체중() ? (document.exitFullscreen || document.webkitExitFullscreen).call(document) : 전체켜기();
  const 기억 = v => { try { if (v === undefined) return sessionStorage.상담전체 === "1"; v ? sessionStorage.상담전체 = "1" : sessionStorage.removeItem("상담전체"); } catch {} };
  ["fullscreenchange", "webkitfullscreenchange"].forEach(n => document.addEventListener(n, () => { document.querySelectorAll(".full").forEach(b => { b.querySelector("span").textContent = b.title = 전체중() ? "전체 화면 끄기" : "전체 화면"; b.setAttribute("aria-label", b.title); }); }));
  addEventListener("pagehide", () => 전체중() && 기억(true));
  const 이어켜기 = e => { if (!기억() || 전체중()) return; if (e.target.closest?.("a,.bk,.full")) return; 기억(false); 전체켜기(); };
  if (전체됨) addEventListener("click", 이어켜기, true);

  // 펜: 그림 위에 동그라미나 밑줄을 그으며 설명합니다. 저장되지 않고, 화면을 넘기거나 끄면 지워집니다.
  let 종이, 바, 획 = [], 색 = "#ff2e6e"; const 밀림 = () => 연창().length ? 0 : scrollY;
  function 그리기() { if (!종이) return; const r = devicePixelRatio || 1, w = innerWidth, h = innerHeight; if (종이.width !== Math.round(w * r) || 종이.height !== Math.round(h * r)) { 종이.width = Math.round(w * r); 종이.height = Math.round(h * r); }
    const c = 종이.getContext("2d"); c.setTransform(r, 0, 0, r, 0, 0); c.clearRect(0, 0, w, h); c.lineWidth = 5; c.lineCap = c.lineJoin = "round";
    for (const s of 획) { c.strokeStyle = s.색; c.beginPath(); s.점.forEach(([x, y], i) => i ? c.lineTo(x, y - 밀림()) : c.moveTo(x, y - 밀림())); if (s.점.length === 1) c.lineTo(s.점[0][0] + .1, s.점[0][1] - 밀림()); c.stroke(); } }
  function 펜켜기() {
    if (종이) return 펜끄기(); 닫기(); 획 = []; 종이 = 만들기("canvas"); 종이.id = "pen"; let 긋는중 = null;
    // 빠르게 그은 뒤 바로 누른 버튼이 무시되지 않게, 손가락 밀기 동작을 막습니다
    ["touchstart", "touchmove", "touchend"].forEach(n => 종이.addEventListener(n, e => e.cancelable && e.preventDefault(), { passive: false }));
    종이.onpointerdown = e => { if (긋는중 !== null || e.button) return; e.preventDefault(); 긋는중 = e.pointerId; 종이.setPointerCapture(e.pointerId); 획.push({ 색, 점: [[e.clientX, e.clientY + 밀림()]] }); 그리기(); };
    종이.onpointermove = e => { if (e.pointerId !== 긋는중) return; const 모음 = e.getCoalescedEvents?.() || []; for (const v of 모음.length ? 모음 : [e]) 획.at(-1).점.push([v.clientX, v.clientY + 밀림()]); 그리기(); };
    종이.onpointerup = 종이.onpointercancel = e => { if (e.pointerId === 긋는중) 긋는중 = null; };
    바 = 만들기("div"); 바.id = "pt"; 바.setAttribute("role", "toolbar"); 바.setAttribute("aria-label", "펜 도구");
    [["분홍", "#ff2e6e"], ["파랑", "#1f8fff"], ["노랑", "#ffd800"]].forEach(([n, c]) => { const b = 만들기("button", "cl"); b.style.setProperty("--c", c); b.title = n; b.setAttribute("aria-label", n); b.setAttribute("aria-pressed", c === 색); b.onclick = () => { 색 = c; 바.querySelectorAll(".cl").forEach(x => x.setAttribute("aria-pressed", x === b)); }; 바.append(b); });
    바.append(단추("되돌리기", "", () => { 획.pop(); 그리기(); }), 단추("모두 지우기", "", () => { 획 = []; 그리기(); }), 단추("끄기", "", 펜끄기));
    document.body.append(종이, 바); document.querySelectorAll(".pn").forEach(b => b.setAttribute("aria-pressed", true)); 그리기();
  }
  function 펜끄기() { if (!종이) return; 종이.remove(); 바.remove(); 종이 = 바 = null; 획 = []; document.querySelectorAll(".pn").forEach(b => b.setAttribute("aria-pressed", false)); }
  addEventListener("scroll", e => { if (!종이) return; if (e.target !== document) 획 = []; 그리기(); }, { capture: true, passive: true }); addEventListener("resize", () => { if (종이) { 획 = []; 그리기(); } });
  addEventListener("keydown", e => {
    if (e.key === "Escape" && (종이 || !판.hidden)) { e.stopImmediatePropagation(); 종이 ? 펜끄기() : 닫기(); }
    else if (!판.hidden && e.key.startsWith("Arrow")) e.stopImmediatePropagation();
    else if (종이 && e.key.startsWith("Arrow")) { 획 = []; 그리기(); }
  }, true);

  const 펜단추 = () => { const b = 단추("펜", "펜", 펜켜기, "tl pn"); b.setAttribute("aria-pressed", false); return b; }, 전체단추 = () => 전체됨 ? [단추("전체 화면", "전체", 전체화면, "tl full")] : [];
  const 과목단추 = 단추(이과목?.이름 || "과목", "", b => 열기("과목", b), "sj"), 목록단추 = 단추("작품 목록", "목록", b => 열기("목록", b), "tl");
  과목단추.setAttribute("aria-label", `${이과목?.이름 || ""}, 다른 과목으로 가기`); 과목단추.title = "다른 과목으로 가기"; [과목단추, 목록단추].forEach(b => b.setAttribute("aria-expanded", false));
  q(".top").prepend(단추("뒤로", "뒤", 뒤로, "tl bk")); q(".top .logo").after(과목단추, 목록단추, 펜단추(), ...전체단추());
  q("#bclose")?.before(펜단추(), ...전체단추()); const z = 만들기("div", "zt"); z.onclick = e => e.stopPropagation(); z.append(펜단추(), ...전체단추()); q("#zoom")?.append(z);
  적기();
})();
