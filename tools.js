// 모든 과목 화면에 똑같이 붙는 상담 도구: 뒤로, 과목 이동, 작품 목록, 펜, 전체 화면, 채용 역량
// 채용 역량의 내용은 채용.js에 있습니다.
// 과목 목록은 자료목록.js를 따라가므로 새 과목을 넣으면 여기에도 자동으로 나옵니다.
(() => {
  const 설정 = window.상담홈 || {}, 뿌리 = new URL("./", document.currentScript.src);
  const 홈 = 설정.홈 || 뿌리.href, 지금 = 설정.지금 || location.pathname.split("/").filter(x => x && x !== "index.html").pop();
  const 주소 = x => 설정.과목?.[x.링크] || new URL(x.링크, 뿌리).href, 열린과목 = [...과목, ...(typeof 프로젝트 === "undefined" ? [] : 프로젝트), ...(typeof 특별함 === "undefined" ? [] : 특별함)].filter(x => x.링크), 이과목 = 열린과목.find(x => x.링크 === 지금 + "/");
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
body.onjob main:not(#job),body.onjob .bot,body.onjob .chap{display:none!important}
#job{padding:var(--top) clamp(18px,3vw,48px) 72px;max-width:1720px;margin:auto}#job .hd{padding-inline:0}#job section{padding:0;border:0;margin-top:clamp(40px,7vh,72px)}#job h2{transform:none;margin:0}#job .lead{color:var(--soft);margin:6px 0 20px}
#job .do{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:0 28px;margin-top:10px}#job .do li{padding:16px 0 18px;border-top:3px solid var(--ac)}#job .do b{display:block;font-size:20px}#job .do p{margin-top:4px;color:var(--soft)}
#job .ab{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:28px 20px}#job .ab button{display:flex;flex-direction:column;width:100%}#job .ab .im{display:block;position:relative;width:100%;aspect-ratio:1.5;overflow:hidden;background:#fff}#job .ab img{width:100%;height:100%;object-fit:cover;transition:transform .5s var(--ease)}#job .ab .ct img{object-fit:contain;object-position:50% 50%!important}#job .ab .im::after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 0 0 var(--ac);transition:box-shadow .2s}#job .ab button:hover .im::after{box-shadow:inset 0 0 0 4px var(--ac)}
#job .ab b{margin-top:12px;font-size:21px;line-height:1.35}#job .ab p{margin-top:4px;color:var(--soft);line-height:1.5}#job .ab u{margin-top:8px;font-size:15px;font-weight:700;color:var(--ac);text-underline-offset:5px}
#job .pl{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:0 28px;margin-top:28px}#job .pl li{padding:14px 0;border-top:1px solid var(--line)}#job .pl b{font-size:18px}#job .pl p{color:var(--soft)}
#job .src{margin-top:44px;font-size:15px;color:var(--soft)}#job .btn{margin-top:16px}
@media(max-width:1000px){#job .ab{grid-template-columns:1fr 1fr}}@media(max-width:560px){#job .ab{grid-template-columns:1fr}#job .ab .im{aspect-ratio:1.7}}
@media(min-width:761px){#tm[data-m=과목] .w,#tm[data-m=과목] .t,#tm[data-m=목록] .s,#tm[data-m=목록] .t{display:none}#tm[data-m=목록] .w{margin-top:0}}
@media(max-width:1560px){.top .logo,.top .gp span.fl{display:none}}
.tb.sj u{text-decoration:none}@media(max-width:800px){.tb.sj u{display:none}}@media(max-width:1280px){.top .tl span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.top .tl{min-width:44px;justify-content:center}.top{gap:8px}}
@media(max-width:760px){.top>.tl:not(.bk),#reset{display:none!important}.top{gap:10px}.top .works button{font-size:14px}#tm .sj2{grid-template-columns:1fr 1fr;gap:10px}#tm .sj2 a{padding:12px 14px}#tm .sj2 b{font-size:17px}#tm .sj2 small{font-size:14px}#tm .ls{grid-template-columns:1fr 1fr}#pt .tb span{font-size:14px}#pt .tb svg{display:none}#pt{gap:2px;padding:6px 8px}#bhead .full{display:none}}
@media(max-width:1080px){.top #flow button:not([aria-current]) i{display:none}}@media(max-width:760px){.top .works,.top .works .gp{gap:9px}.top .works .gp:not(#flow){display:none}}@media(max-width:380px){.top{gap:6px;padding-inline:12px}.tb.sj{padding:0 10px;font-size:14px}}`));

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
  const 작품들 = () => typeof 작품모음 === "function" ? 작품모음() : typeof lists !== "undefined" && typeof 주소이름 !== "undefined"
    ? 작품.map(p => { const c = when(p), i = lists[c].indexOf(p.이름); return { 이름: p.이름, 글: p.과정, 그림: p.애프터[0].파일, 바탕: p.애프터[0].바탕, 해시: `${주소이름[c]}-${i}`, 가기: () => go(`${c}/${i}`) }; }).concat(포트폴리오.한권.map((b, i) => ({ 이름: b.제목, 글: "게임원화 포폴", 그림: b.표지, 해시: `folio-0-${i}`, 가기: () => go(`folio/0/${i}`) })))
    : [["work", 작품], ["folio", 포폴]].flatMap(([k, L]) => L.map((w, i) => ({ 이름: w.제목, 글: `${w.이름}${k === "folio" ? " · 포폴 설명" : ""}`, 그림: (w.표지 || w.단계.at(-1)).그림.파일, 해시: `${k}-${i}`, 가기: () => go(`${k}-${i}`) })));
  function 열기(m, b) {
    if (!판.hidden && 판.dataset.m === m) return 닫기(); 닫기(); 판.dataset.m = m; b.setAttribute("aria-expanded", true);
    const d = 판.firstChild; d.innerHTML = `<section class="s"><h2>어떤 과목으로 갈까요?</h2><div class="sj2">${열린과목.map(x => `<a href="${주소(x)}"${x === 이과목 ? ' aria-current="page"' : ""}><b>${x.이름}</b><small>${x.분야}</small></a>`).join("")}<a href="${홈}"><b>상담 홈</b><small>과목과 상담 도구 모두 보기</small></a></div></section><section class="t"><h2>설명 도구</h2><div class="fn"></div></section><section class="w"><h2>${이과목?.이름 || ""} 작품 목록</h2><div class="ls"></div></section>`;
    d.querySelector("[aria-current]")?.addEventListener("click", e => { e.preventDefault(); 닫기(); });
    d.querySelector(".sj2").addEventListener("click", e => e.target.closest("a") && 전체중() && 기억(true)); d.querySelector(".fn").append(단추("펜", "펜", () => { 닫기(); 펜켜기(); }), ...(q("#goAll") ? [단추("전체 작품", "", () => { 닫기(); q("#goAll").click(); })] : []), ...(역량 ? [단추("채용 역량 보기", "", () => { 닫기(); location.hash = "job"; })] : []), ...(전체됨 ? [단추("전체 화면", "전체", () => { 닫기(); 전체화면(); })] : []), 단추("이 과목 처음으로", "", () => { 닫기(); q("#reset").click(); }));
    작품들().forEach(w => { const e = 만들기("button", "", `<span${w.바탕 ? ` style="background:${w.바탕}"` : ""}><img${w.바탕 ? ' class="ct"' : ""} loading="lazy" src="${small(w.그림)}" alt=""></span>${w.이름}<small>${w.글}</small>`), h = location.hash.slice(1); if (h === w.해시 || h.startsWith(w.해시 + "-")) e.setAttribute("aria-current", true); e.onclick = () => { 닫기(); w.가기(); }; d.querySelector(".ls").append(e); });
    판.hidden = false; d.scrollTop = 0;
  }

  // 채용 역량: 하는 일, 필수 역량, 우대 역량을 보여주고, 누르면 그 능력이 보이는 수강생 작품으로 갑니다.
  // 과목 하나에 분야가 여럿이면채용.js에 목록으로 적습니다. 주소는 #job, #job-1 순서입니다.
  const 역량 = typeof 채용 !== "undefined" && 채용[지금] && [채용[지금]].flat(), 역량중 = () => !!역량 && /^#job(-\d+)?$/.test(location.hash), 분야번호 = () => { const n = +(location.hash.split("-")[1] || 0); return 역량[n] ? n : 0; };
  const 찾기 = ([칸, 무엇, 단계]) => {
    if (칸 === "part") { const i = 배움.findIndex(x => x.제목 === 무엇), x = 배움[i], h = x.한권보기, g = h ? 포트폴리오.한권[h.책].장[h.장[0].장 - 1] : find(x.대표).애프터[0]; return { 가기: () => go(`steps/${i}`), 그림: g.파일, 바탕: g.바탕 || "#fff", 글: `${무엇} 파트 보기` }; }
    if (칸 === "book") { const i = 포트폴리오.한권.findIndex(x => x.제목 === 무엇), b = 포트폴리오.한권[i], n = b?.장.findIndex(x => x.글 === 단계); if (!b || n < 0) throw new Error(`채용.js의 포폴을 찾지 못했습니다: ${무엇} ${단계}`); return { 가기: () => go(`folio/${i}/${n}`), 그림: b.장[n].파일, 보기: "50% 50%", 글: `${b.이름}, ${단계.split(":")[0]} 보기` }; }
    const L = 칸 === "work" ? 작품 : 포폴, i = typeof 무엇 === "number" ? 무엇 : L.findIndex(x => x.제목 === 무엇), w = L[i], j = w.단계.findIndex(x => x.제목 === 단계), s = w.단계[j]; if (!s) throw new Error(`채용.js의 작품을 찾지 못했습니다: ${무엇} ${단계}`);
    return { 가기: () => go(w.단계.length > 1 ? `${칸}-${i}-${j}` : `${칸}-${i}`), 그림: s.그림.파일, 보기: s.보기, 글: w.이름 ? `${w.이름}, ${w.제목.includes(w.이름) ? "" : w.제목 + " "}${s.제목} 보기` : `${w.제목}, ${s.제목} 보기` };
  };
  if (역량) {
    const J = 만들기("main"), 묶음 = (제목, 말, L, n) => { const 있음 = L.filter(x => x[2]), 없음 = L.filter(x => !x[2]); return `<section><h2>${제목}</h2><p class="lead">${말}</p>${있음.length ? `<div class="ab" style="--n:${n || 있음.length}">${있음.map(x => { const t = 찾기(x[2]); return `<button type="button" data-l="${L.indexOf(x)}"><span class="im${t.바탕 ? " ct" : ""}"${t.바탕 ? ` style="background:${t.바탕}"` : ""}><img loading="lazy" src="${small(t.그림)}" alt=""${t.보기 ? ` style="object-position:${t.보기}"` : ""}></span><b>${x[0]}</b><p>${x[1]}</p><u>${t.글}</u></button>`; }).join("")}</div>` : ""}<ul class="pl">${없음.map(x => `<li><b>${x[0]}</b><p>${x[1]}</p></li>`).join("")}</ul></section>`; };
    J.id = "job"; J.hidden = true;
    const 채우기 = n => {
      const x = 역량[n]; if (J.dataset.n === String(n)) return; J.dataset.n = n;
      J.innerHTML = `<div class="hd"><b class="k">채용 역량</b><h1>${x.직업}가 되려면</h1><p>${x.말}</p></div>${역량.length > 1 ? `<div class="pick" style="padding-inline:0"><strong>어떤 분야를 볼까요?</strong><div class="pills">${역량.map((y, k) => `<button type="button" data-j="${k}" aria-pressed="${k === n}">${y.분야}</button>`).join("")}</div></div>` : ""}<section style="margin-top:0"><h2>하는 일</h2><ul class="do">${x.하는일.map(y => `<li><b>${y[0]}</b><p>${y[1]}</p></li>`).join("")}</ul></section>`
        + 묶음("필수 역량", "회사가 꼭 확인하는 능력입니다. 그림을 누르면 그 능력이 보이는 수강생 작품으로 갑니다.", x.필수, x.칸) + 묶음("우대 역량", "없어도 지원할 수 있지만, 있으면 유리한 능력입니다.", x.우대, 3)
        + `<p class="src">${x.기준 || "2026년 11월 17일 기준으로"} 자세히 확인한 ${x.공고이름 || x.직업} 채용공고 ${x.공고}건에서 정리했습니다. 경력직 공고와 이미 마감된 공고도 들어 있으며, 회사와 시기에 따라 다릅니다. ${x.덧붙임 || ""}</p>`;
      const S = [...J.querySelectorAll("section")]; [x.필수, x.우대].forEach((L, i) => S[i + 1].querySelectorAll("[data-l]").forEach(b => { b.onclick = 찾기(L[+b.dataset.l][2]).가기; }));
      J.querySelectorAll("[data-j]").forEach(b => { b.onclick = () => { location.hash = +b.dataset.j ? "job-" + b.dataset.j : "job"; }; });
    };
    채우기(0); q(".curtain").before(J);
    // 포폴 설명에서 보던 분야가 있으면 그 분야의 채용 역량을 엽니다
    const b = 만들기("button", "", `${q("#flow").querySelectorAll("button").length + 1}<i style="font-style:normal">&nbsp;채용 역량</i>`); b.type = "button"; b.id = "jobF"; b.onclick = () => { const n = 역량.length > 1 && typeof ft !== "undefined" && /^#folio/.test(location.hash) ? ft : 0; location.hash = n ? "job-" + n : "job"; }; q("#flow").append(b);
    if (typeof folioBar === "function") folioBar();
    const 바꾸기 = () => { const on = 역량중(); J.hidden = !on; document.body.classList.toggle("onjob", on); if (on) { const n = 분야번호(), 새 = J.dataset.n !== String(n); 채우기(n); if (새) scrollTo(0, 0); document.querySelectorAll(".works [aria-current]").forEach(x => x.removeAttribute("aria-current")); b.setAttribute("aria-current", "step"); q("#reset").hidden = false; } else b.removeAttribute("aria-current"); };
    addEventListener("hashchange", 바꾸기); 바꾸기();
    // 포폴 설명 아래에 따로 있던 공고 글은 이 화면으로 모읍니다
    const 옛 = q("#extra .jobs")?.closest("section"); if (옛) { 옛.innerHTML = `<h2>회사는 이런 능력을 봅니다</h2><button type="button" class="btn" style="margin-top:18px">하는 일과 채용 역량 보기</button>`; 옛.querySelector("button").onclick = b.onclick; }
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
    else if ((!판.hidden || 역량중()) && e.key.startsWith("Arrow")) e.stopImmediatePropagation();
    else if (종이 && e.key.startsWith("Arrow")) { 획 = []; 그리기(); }
  }, true);

  const 펜단추 = () => { const b = 단추("펜", "펜", 펜켜기, "tl pn"); b.setAttribute("aria-pressed", false); return b; }, 전체단추 = () => 전체됨 ? [단추("전체 화면", "전체", 전체화면, "tl full")] : [];
  const 과목단추 = 단추(이과목?.이름 || "과목", "", b => 열기("과목", b), "sj"), 목록단추 = 단추("작품 목록", "목록", b => 열기("목록", b), "tl");
  // 좁은 화면에서는 가운뎃점 뒤의 이름을 숨깁니다
  if (이과목?.이름.includes("·")) 과목단추.innerHTML = 과목단추.innerHTML.replace(/·[^<]*/, m => `<u class="nm">${m}</u>`);
  과목단추.setAttribute("aria-label", `${이과목?.이름 || ""}, 다른 과목으로 가기`); 과목단추.title = "다른 과목으로 가기"; [과목단추, 목록단추].forEach(b => b.setAttribute("aria-expanded", false));
  q(".top").prepend(단추("뒤로", "뒤", 뒤로, "tl bk")); q(".top .logo").after(과목단추, 목록단추, 펜단추(), ...전체단추());
  q("#bclose")?.before(펜단추(), ...전체단추()); const z = 만들기("div", "zt"); z.onclick = e => e.stopPropagation(); z.append(펜단추(), ...전체단추()); q("#zoom")?.append(z);
  적기();
})();
