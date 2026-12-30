const $=s=>document.querySelector(s),big=f=>"../locked/3dgraphic/a/"+f,small=f=>"../locked/3dgraphic/t/"+f;
const el=(t,c,h="")=>{const e=document.createElement(t);if(c)e.className=c;e.innerHTML=h;return e};
const calm=matchMedia("(prefers-reduced-motion:reduce)"),과정작=작품.filter(w=>w.단계.length>1),완성작=작품.filter(w=>w.단계.length<2);
const tag=w=>w.분야+(w.모작?" · 모작":""),kind=w=>w.단계.length<2?"완성작":w.변천?"작품 변천사":`제작 과정 ${w.단계.length}단계`;
const last=w=>w.표지||w.단계.at(-1),pic=(s,b)=>`<img ${b?"":'loading="lazy"'} src="${(b?big:small)(s.그림.파일)}" alt="${s.제목}" style="object-position:${s.보기||"50% 30%"}">`;
let W=0,B=0,I=-1,mode="home",marked=-1,timer;
function go(h){const C=$(".curtain"),n=h.split("-")[0]||"home";clearTimeout(timer);if(n===mode||calm.matches){location.hash=h||"home";return}
  C.textContent={home:"작업물 고르기",work:"만들어진 과정",folio:"포폴 설명"}[n];C.className="curtain in";timer=setTimeout(()=>{location.hash=h||"home";timer=setTimeout(()=>{C.className="curtain out";timer=setTimeout(()=>C.className="curtain",320)},60)},270)}
// 첫 화면
const card=(w,i,big1)=>{const b=el("button","tile"+(big1?" lead1":""),`<span class="im">${pic(last(w),1)}<em class="tag">${kind(w)}</em></span>${w.단계.length>1?`<span class="mini">${w.단계.map((s,j)=>`<i>${pic(s)}</i>`).join("")}</span>`:""}<b>${w.제목}</b><small>${w.이름?w.이름+" · ":""}${tag(w)}</small>`);b.onclick=()=>go("work-"+작품.indexOf(w));return b};
과정작.slice(0,5).forEach((w,i)=>$("#procs").append(card(w,i,!i)));[...과정작.slice(5),...완성작].forEach(w=>$("#dones").append(card(w)));
// 작품 목록에 보일 글
const 작품모음=()=>[["work",작품],["folio",포폴]].flatMap(([k,L])=>L.map((w,i)=>({이름:w.제목,글:k==="folio"?(w.구분?w.구분+"포폴":"포폴 설명")+(w.이름?" · "+w.이름:""):(w.이름||w.분야),그림:last(w).그림.파일,해시:k+"-"+i,가기:()=>go(k+"-"+i)})));
// 과정과 포폴 설명은 같은 틀을 씁니다
const isF=()=>mode==="folio",cur=()=>isF()?포폴[B]:작품[W],steps=()=>cur().단계;
const at=i=>go(isF()?`folio-${B}${i<0?"":"-"+i}`:`work-${W}${i<0?"":"-"+i}`);
const crop=(g,x,y)=>{const S=56,k=S/(.24*Math.min(g.w,g.h)),w=g.w*k,h=g.h*k,c=(v,m)=>Math.max(0,Math.min(m-S,v));return `background-image:url('${big(g.파일)}');background-size:${w}px ${h}px;background-position:${-c(x/100*w-S/2,w)}px ${-c(y/100*h-S/2,h)}px`};
function draw(){const c=cur(),L=steps(),F=isF(),one=L.length<2;if(one)I=0;const s=L[I],all=I<0;marked=-1;
  $("#who").innerHTML=F?`<span class="pills">${포폴.map((p,i)=>`<button data-book2="${i}" aria-pressed="${i===B}">${p.짧은||p.이름}</button>`).join("")}</span>`:`<button class="kk" id="pickq">다른 작업물</button>`;
  $("#show").classList.toggle("f3",F&&포폴.length>3);$("#ttl").textContent=c.제목;$("#sub").textContent=F?c.한줄:`${c.이름?c.이름+" · ":""}${tag(c)} · ${kind(c)}`;
  const V=$("#view");V.className=all?"all"+(F?" f":""):"one1";
  V.innerHTML=all?`<div class="strip" style="--n:${L.length}">${L.map((q,i)=>`<button data-at="${i}" style="--i:${i}"><span class="im">${pic(q,1)}</span><span class="lb"><i>${i+1}</i><b>${q.제목}</b></span></button>`).join("")}</div><div class="intro"><h2>${c.말}</h2><p>${F?"장을 누르면 무엇을 보여주는 장인지 설명이 나옵니다.":c.변천?"수강생이 차례로 만든 서로 다른 작품입니다. 누르면 설명이 나옵니다.":"포트폴리오에 담긴 자료를 제작 순서에 맞춰 놓았습니다. 누르면 설명이 나옵니다."}</p>${F?`<button class="btn o" data-open>처음부터 끝까지 넘겨 보기, ${포트폴리오[c.책].장.length}장</button>`:""}</div>`
  :`<div class="box"><div class="fr"><button class="in" data-zoom><img src="${big(s.그림.파일)}" alt="${c.제목} ${s.제목}"></button>${s.볼곳.map((q,i)=>`<button class="pin" data-pin="${i}" aria-label="${i+1}번 볼 곳" style="left:${q.x}%;top:${q.y}%">${i+1}</button>`).join("")}<button class="back">전체 보기</button></div></div>
  <div class="note"><p class="eye">${F?`${s.쪽}쪽 · `:one?"완성작":`${I+1}단계 · `}${one?"":s.제목}</p><h2>${s.글}</h2><dl><div><dt>${F?"보는 사람이 확인하는 것":one?"눈여겨볼 점":"왜 필요할까요?"}</dt><dd>${s.왜}</dd></div>${s.배움?`<div class="learn"><dt>학원에서 배우는 것</dt><dd>${s.배움}</dd></div>`:""}${s.공고?`<div class="learn"><dt>채용공고에서는</dt><dd>${s.공고}</dd></div>`:""}</dl>${s.볼곳.length?`<ul class="pts">${s.볼곳.map((q,i)=>`<li><button data-pin="${i}"><span class="crop" style="${crop(s.그림,q.x,q.y)}"></span><p><i>${i+1}</i><b>${q.글}</b></p></button></li>`).join("")}</ul>`:""}</div>`;
  $("#rail").hidden=one;$("#rail").innerHTML=one?"":`<button data-at="-1" aria-current="${all}"><b>한눈에 보기</b></button>`+L.map((q,i)=>`<button data-at="${i}" aria-current="${i===I}"><span>${pic(q)}</span><i>${i+1}</i><b>${q.제목}</b></button>`).join("");
  const now=$("#rail [aria-current=true]");if(now)$("#rail").scrollLeft=now.offsetLeft-$("#rail").clientWidth/2+now.offsetWidth/2;
  $("#extra").hidden=!F;const end=one||I===L.length-1;$("#bsay").textContent=F?"이 장은 무엇을 보여줄까요?":one?"완성작에서 볼 곳을 짚어 봅니다":"작품은 이렇게 만들어집니다";
  $("#prev").hidden=all||one;$("#prev").textContent=I>0?"이전":"한눈에 보기";$("#next").textContent=!end?(all?"1번부터 보기":`다음: ${L[I+1].제목}`):F?"처음으로":"포폴 설명 보기";size();
  if(L[I+1])new Image().src=big(L[I+1].그림.파일)}
function size(){const b=$(".box");if(!b)return;const g=steps()[I].그림,f=b.firstChild,w=b.clientWidth,h=innerWidth>900?b.clientHeight:innerHeight*.56,k=Math.min(w/g.w,h/g.h);f.style.width=g.w*k+"px";f.style.height=g.h*k+"px"}
function mark(i){marked=i;const f=$(".fr"),n=f.querySelector(".in"),q=steps()[I].볼곳[i];f.classList.toggle("z",!!q);if(q)n.style.transformOrigin=`${q.x}% ${q.y}%`;n.style.transform=q?"scale(2.4)":"";document.querySelectorAll(".pts [data-pin]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.pin===i));if(q&&innerWidth<=900)f.scrollIntoView({block:"center",behavior:calm.matches?"auto":"smooth"})}
const zoom=s=>{const z=$("#zoom");z.className="";z.scrollTo(0,0);z.querySelector("img").src=s;z.hidden=false;$("#zclose").focus()};
$("#show").onclick=e=>{const t=e.target,a=t.closest("[data-at]");if(a)return at(+a.dataset.at);const b=t.closest("[data-book2]");if(b)return go("folio-"+b.dataset.book2);if(t.closest("#pickq"))return go("");if(t.closest("[data-open]"))return openBook(cur().책);if(t.closest(".back"))return mark(-1);const p=t.closest("[data-pin]");if(p)return mark(marked===+p.dataset.pin?-1:+p.dataset.pin);if(t.closest("[data-zoom]"))marked>=0?mark(-1):zoom(t.closest("button").firstChild.src)};
const next=()=>I<steps().length-1?at(I+1):isF()?go(""):go("folio-"+(작품[W].포폴??0)),prev=()=>I>=0&&steps().length>1?at(I-1):go(isF()?"work-"+W:"");
$("#next").onclick=next;$("#prev").onclick=prev;$("#begin").onclick=()=>go("work-0");
// 포트폴리오 넘겨 보기
let bk=0,bp=0;
function openBook(i,n=0){const b=포트폴리오[bk=i];$("#bhead h2").textContent=b.제목;$("#brail").innerHTML=b.장.map((p,n)=>`<button aria-label="${n+1}장 ${p.글}"><img loading="lazy" src="${small(p.파일)}" alt=""><span>${n+1}</span></button>`).join("");$("#book").hidden=false;$("#brail").scrollTo(0,0);leaf(n);$("#br").focus()}
function leaf(n){const L=포트폴리오[bk].장,m=$("#bpage img");if(!L[n])return;bp=n;m.src=big(L[n].파일);m.alt=L[n].글;$("#bhead p").innerHTML=`<b>${n+1} / ${L.length}</b>${L[n].글}`;$("#bl").disabled=!n;$("#br").disabled=n===L.length-1;[...$("#brail").children].forEach((e,i)=>e.setAttribute("aria-current",i===n));$("#brail").children[n].scrollIntoView({block:"nearest",inline:"center"});if(L[n+1])new Image().src=big(L[n+1].파일)}
$("#bl").onclick=()=>leaf(bp-1);$("#br").onclick=()=>leaf(bp+1);$("#bclose").onclick=()=>$("#book").hidden=true;$("#bpage>button").onclick=()=>zoom($("#bpage img").src);
$("#brail").onclick=e=>{const b=e.target.closest("button");if(b)leaf([...b.parentNode.children].indexOf(b))};
{let x=0;$("#bpage").addEventListener("touchstart",e=>x=e.touches.length===1?e.touches[0].clientX:NaN,{passive:true});$("#bpage").addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)leaf(bp+(d<0?1:-1))},{passive:true})}
$("#extra").innerHTML=`<section class="sec"><h2>포트폴리오는 이렇게 준비합니다</h2><ol class="tips">${준비.map((t,i)=>`<li><i>${i+1}</i><b>${t[0]}</b><p>${t[1]}</p></li>`).join("")}</ol></section><section class="sec"><h2>회사는 이런 능력을 봅니다</h2><div class="jobs">${현업.map(j=>`<div><u>${j.분야}</u><p>${j.내용}</p><small>${j.조건}</small></div>`).join("")}</div><p class="src">${공고확인일}에 확인한 채용공고 기준입니다. 지금은 마감된 공고이며, 회사와 시기에 따라 다릅니다</p></section>`;
// 상담 순서
[["작업물 고르기",()=>""],["만들어진 과정",()=>"work-"+W],["포폴 설명",()=>"folio-"+B]].forEach(([t,h],i)=>{const b=el("button","",`${i+1}<i style="font-style:normal">&nbsp;${t}</i>`);b.onclick=()=>go(h());$("#flow").append(b)});
$("#reset").onclick=$(".logo").onclick=()=>{W=0;B=0;go("")};
function route(){const [k,a,b]=location.hash.slice(1).split("-"),old=mode;$("#zoom").hidden=$("#book").hidden=true;mode=k==="work"&&작품[+a]?"work":k==="folio"&&포폴[+(a||0)]?"folio":"home";
  $("#home").hidden=mode!=="home";$("#show").hidden=mode==="home";$("#homebar").hidden=mode!=="home";$("#showbar").hidden=mode==="home";$("#reset").hidden=mode==="home";
  document.querySelectorAll("#flow button").forEach((x,i)=>i===["home","work","folio"].indexOf(mode)?x.setAttribute("aria-current","step"):x.removeAttribute("aria-current"));
  if(mode==="work")W=+a;if(mode==="folio")B=+(a||0);if(mode!=="home"){I=b!==undefined&&steps()[+b]?+b:-1;draw()}scrollTo(0,0)}
$("#zoom").onclick=e=>{if(e.target.id==="zclose")$("#zoom").hidden=true;else $("#zoom").classList.toggle("big")};
addEventListener("keydown",e=>{const K=e.key;if(!$("#zoom").hidden){if(K==="Escape")$("#zoom").hidden=true;return}if(!$("#book").hidden){if(K==="Escape")$("#book").hidden=true;else if(K==="ArrowRight")leaf(bp+1);else if(K==="ArrowLeft")leaf(bp-1);return}
  if(mode==="home"){if(K==="ArrowRight")go("work-"+W);return}if(K==="ArrowRight")next();else if(K==="ArrowLeft")prev();else if(K==="Escape")marked>=0?mark(-1):go("")});
addEventListener("resize",size);addEventListener("hashchange",route);route();
