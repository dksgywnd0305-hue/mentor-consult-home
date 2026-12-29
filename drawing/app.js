const $=s=>document.querySelector(s),find=n=>작품.find(p=>p.이름===n),big=f=>"../locked/drawing/a/"+f,small=f=>"../locked/drawing/t/"+f;
const times={전:["처음 시작할 때","배우기 전이나 막 배우기 시작했을 때의 그림과, 배우고 나서 그린 그림입니다"],초기:["기본기를 갖춘 뒤","어느 정도 그릴 수 있을 때의 그림과, 더 배우고 나서 그린 그림입니다"]},when=p=>["기본기를 갖춘 뒤","수정 전"].includes(p.시작)?"초기":"전";
const reps=대표작.flatMap(l=>l.이름).filter(find),lists={대표:reps};
for(const c in times)lists[c]=작품.filter(p=>when(p)===c).map(p=>p.이름);
const el=(t,c,h="")=>{const e=document.createElement(t);if(c)e.className=c;e.innerHTML=h;return e};
const 주소이름={대표:"rep",전:"before",초기:"early"},이름주소=Object.fromEntries(Object.entries(주소이름).map(([a,b])=>[b,a]));
const pageOf=h=>{const k=(h||"").split("/")[0];return !k?"home":["all","steps","start"].includes(k)?k:"case"},pname={home:"처음으로",start:"그림 고르기",case:"달라진 모습",steps:"파트별 중요성",all:"전체 작품"};
let nowPage="home",timer;
function go(h){const H=h?h.split("/").map(x=>주소이름[x]||x).join("-"):"home",n=pageOf(h),C=$(".curtain");clearTimeout(timer);
  if(n===nowPage||matchMedia("(prefers-reduced-motion:reduce)").matches){location.hash=H;return}
  C.textContent=pname[n];C.className="curtain in";timer=setTimeout(()=>{location.hash=H;timer=setTimeout(()=>{C.className="curtain out";timer=setTimeout(()=>C.className="curtain",320)},60)},270)}
const duo2=(p,b,a,t=1)=>`<span class="duo2"><span style="background:${b.바탕}"><img loading="lazy" src="${small(b.파일)}" alt="${p.이름} 비포">${t?"<em>비포</em>":""}</span><span style="background:${a.바탕}"><img ${a.w<a.h*1.1?'class="c"':""} loading="lazy" src="${small(a.파일)}" alt="${p.이름} 애프터">${t?"<em>애프터</em>":""}</span></span>`;
const pill=(w,t,n,f,on)=>{const b=el("button","",`${t}<small>${n}</small>`);b.setAttribute("aria-pressed",!!on);b.onclick=()=>{[...w.children].forEach(x=>x.setAttribute("aria-pressed",x===b));f()};w.append(b)};
const choose=v=>{const L=$("#levels");L.dataset.f=v;[...L.children].forEach(d=>d.hidden=v!==""&&d.dataset.l!==v)};
pill($("#lv"),"전체",reps.length,()=>choose(""),1);
대표작.forEach((l,g)=>{const N=l.이름.filter(find);pill($("#lv"),l.시작점,N.length,()=>choose(""+g));
  N.forEach((n,i)=>{const b=find(n).비포[0],k=el("button","door",`<span class="im" style="background:${b.바탕}"><img src="${small(b.파일)}" alt="${n} 비포 작품"></span><span class="nm"><u>${l.시작점}</u><em>${n}</em></span>`),im=k.querySelector("img");k.dataset.l=g;k.style.setProperty("--o",(i>1?10:0)+g);if(parseInt(b.바탕.slice(1,3),16)<240){im.style.objectFit='cover';im.style.objectPosition=`50% ${보일곳[n]||'50%'}`}k.onclick=()=>go(`대표/${reps.indexOf(n)}`);$("#levels").append(k)})});
const only=c=>{for(const k in times)$("#s-"+k).hidden=!!c&&c!==k;scrollTo(0,0)};
pill($("#allJump"),"전체",작품.length,()=>only(),1);
Object.keys(times).forEach(c=>{const s=el("section","",`<h2>${times[c][0]}</h2><p class="lead">${times[c][1]}</p><div class="wall"></div>`);s.id="s-"+c;pill($("#allJump"),times[c][0],lists[c].length,()=>only(c));
  lists[c].forEach((n,i)=>{const p=find(n),k=el("button","tile",duo2(p,p.비포[0],p.애프터[0])+`<b>${n}</b>`);k.onclick=()=>go(`${c}/${i}`);s.lastChild.append(k)});$("#sections").append(s)});
// 첫 화면
let hero=0,want=0;
const tag=p=>p.과정+(p.모작?" · 모작":"");
const people=첫화면인물.filter(h=>find(h.이름)),before=(h,p)=>p.비포[p.짝?h.애프터:0]||p.비포[0];
function meet(h){const p=find(h.이름);want=h.애프터;go(`${when(p)}/${lists[when(p)].indexOf(h.이름)}`)}
function cast(i){const N=people.length;hero=(i+N)%N;const h=people[hero],p=find(h.이름),im=$(".hero img");
  im.src=big(h.파일);im.alt=h.이름+" 애프터";$(".who").innerHTML=`<img src="${small(before(h,p).파일)}" alt="${h.이름} 비포"><em class="tag">비포</em>`;$(".who").style.background=before(h,p).바탕;$("#hname").textContent=h.이름+" · "+tag(p);
  $("#hsay").textContent=when(p)==="초기"?"기본기를 갖춘 뒤의 그림과, 더 배우고 나서 그린 그림입니다.":p.시작?"수업 초기에 그린 그림과, 배우고 나서 그린 그림입니다.":"학원에 처음 왔을 때의 그림과, 배우고 나서 그린 그림입니다.";
  $(".hero").onclick=$(".who").onclick=()=>meet(h);
  $("#tiles").innerHTML="";for(let j=1;j<7&&j<N;j++){const g=people[(hero+j)%N],q=find(g.이름),k=el("button","tile",duo2(q,before(g,q),q.애프터[g.애프터])+`<b>${g.이름}</b><small>${tag(q)}</small>`);k.onclick=()=>meet(g);$("#tiles").append(k)}}
const began=p=>p.시작||"학원 처음 왔을 때";
cast(0);
document.querySelectorAll(".turn").forEach(b=>b.onclick=()=>cast(hero+(b.classList.contains("l")?-1:1)));
document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
let li=0;
["한눈에 보기",...배움.map(d=>d.제목)].forEach((t,i)=>{const b=el("button","",t);b.onclick=()=>go(i?"steps/"+(i-1):"");$("#tabs").append(b)});
const chap=i=>{[...$("#tabs").children].forEach((e,j)=>e.setAttribute("aria-current",i===j));const b=$("#tabs").children[i];$("#tabs").scrollLeft=b.offsetLeft-$("#tabs").clientWidth/2+b.offsetWidth/2};
let zset=[],zi=0;
const zoomTo=(src,set=[],i=0)=>{const z=$("#zoom"),n=set.length>1;zset=set;zi=i;z.className="";z.scrollTo(0,0);z.querySelector("img").src=src;$("#zname").textContent=set[i]?.dataset.name||"";$("#zname").hidden=!set[i];$("#zl").hidden=$("#zr").hidden=!n;z.hidden=false;$("#zclose").focus()};
const zflip=d=>{if(zset.length<2)return;const i=(zi+d+zset.length)%zset.length;zoomTo(zset[i].dataset.zoom,zset,i)};
const shot=(p,name,t)=>`<button class="g" style="--r:${(p.w/p.h).toFixed(3)}" data-zoom="${big(p.파일)}" data-name="${name}"><img loading="lazy" src="${small(p.파일)}" alt="${name} ${t||"포트폴리오"}"><span>${t||name}</span></button>`;
const shelf=()=>`<section class="sec" id="folio"><h2>수강생이 완성한 포트폴리오</h2><p class="lead">SBS아카데미게임학원 수강생의 게임원화 포트폴리오입니다. 누르면 처음부터 끝까지 넘겨 볼 수 있습니다</p>${["입시","취업"].map(c=>`<h3 class="sub">${c} 준비용</h3><div class="grid">${포트폴리오.한권.map((b,i)=>b.구분===c?`<button class="tile tome" data-book="${i}"><span class="im"><img loading="lazy" src="${big(b.표지)}" alt="${b.제목} 표지"><em class="tag">${b.장.length}장</em></span><b>${b.제목}</b><small>${b.글}</small></button>`:"").join("")}</div>`).join("")}</section>`;
const folio=()=>{const F=포트폴리오,W=F.웹툰;return `<section class="sec"><h2>수강생 작품 더 보기</h2><div class="pills">${["완성 과정",...F.묶음.map(g=>g.제목),"웹툰 한 편"].map((t,i)=>`<button data-jump="k${i}">${t}</button>`).join("")}</div></section>
<section class="sec kind" id="k0"><h2>한 캐릭터가 완성되는 과정</h2><p class="lead">그림 한 장에서 끝나지 않고, 게임에 쓸 수 있는 자료까지 만듭니다</p>${F.과정.map(m=>`<h3 class="sub">${m.제목} · ${m.이름}</h3><div class="made">${m.장.map(p=>shot(p,m.이름,p.글)).join("")}</div>`).join("")}</section>
${F.묶음.map((g,i)=>`<section class="sec kind" id="k${i+1}"><h2>${g.제목}</h2><p class="lead">${g.글}</p><div class="rows">${g.그림.map(p=>shot(p,p.이름)).join("")}</div>${g.그림.length>6?`<button class="btn o" data-more>${g.그림.length}장 모두 보기</button>`:""}</section>`).join("")}
<section class="sec" id="k${F.묶음.length+1}"><h2>웹툰 한 편을 끝까지</h2><button class="toon" data-read><img src="${big(W.표지)}" alt="${W.제목} 표지"><div><p>${W.이름} 학생이 완성한 웹툰 ${W.제목}입니다. 처음부터 끝까지 읽어볼 수 있습니다.</p><span class="btn">웹툰 읽기</span></div></button></section>`};
let bk=0,bp=0;
function openBook(i,n=0){const b=포트폴리오.한권[bk=i];$("#bhead h2").textContent=b.제목;$("#brail").innerHTML=b.장.map((p,n)=>`<button aria-label="${n+1}장 ${p.글}"><img loading="lazy" src="${small(p.파일)}" alt=""><span>${n+1}</span></button>`).join("");$("#book").hidden=false;$("#brail").scrollTo(0,0);leaf(n);$("#br").focus()}
function leaf(n){const L=포트폴리오.한권[bk].장,m=$("#bpage img");if(!L[n])return;bp=n;m.src=big(L[n].파일);m.alt=L[n].글;$("#bhead p").innerHTML=`<b>${n+1} / ${L.length}</b>${L[n].글}`;$("#bl").disabled=!n;$("#br").disabled=n===L.length-1;[...$("#brail").children].forEach((e,i)=>e.setAttribute("aria-current",i===n));$("#brail").children[n].scrollIntoView({block:"nearest",inline:"center"});if(L[n+1])new Image().src=big(L[n+1].파일)}
$("#bl").onclick=()=>leaf(bp-1);$("#br").onclick=()=>leaf(bp+1);$("#bclose").onclick=()=>$("#book").hidden=true;$("#bpage>button").onclick=()=>zoomTo($("#bpage img").src);
$("#brail").onclick=e=>{const b=e.target.closest("button");if(b)leaf([...b.parentNode.children].indexOf(b))};
{let x=0;$("#bpage").addEventListener("touchstart",e=>x=e.touches.length===1?e.touches[0].clientX:NaN,{passive:true});$("#bpage").addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)leaf(bp+(d<0?1:-1))},{passive:true})}
function read(){const r=$("#read"),W=포트폴리오.웹툰;if(!r.firstChild)r.innerHTML=W.원고.map((p,i)=>`<img ${i>1?'loading="lazy"':""} width="${p.w}" height="${p.h}" src="${big(p.파일)}" alt="${W.제목} ${i+1}">`).join("")+`<p>${W.제목} · ${W.이름}</p><button id="rclose">닫기</button>`;r.querySelector("button").onclick=()=>r.hidden=true;r.hidden=false;r.scrollTo(0,0);r.querySelector("button").focus()}
function crop(img,x,y){const S=56,part=.24*Math.min(img.w,img.h),k=S/part,W=img.w*k,H=img.h*k,cl=(v,m)=>Math.max(0,Math.min(m-S,v));return `background-image:url('${big(img.파일)}');background-size:${W}px ${H}px;background-position:${-cl(x/100*W-S/2,W)}px ${-cl(y/100*H-S/2,H)}px`}
const jobs=d=>`<section class="sec"><h2>회사는 이런 능력을 봅니다</h2><div class="jobs">${d.현업.map(j=>`<div><u>${j.분야}</u><p>${j.내용}</p><small>${j.조건}</small></div>`).join("")}</div><p class="src">${공고확인일}에 확인한 채용공고 기준이며, 회사와 시기에 따라 다릅니다</p></section>`;
const bookTop=d=>{const o=d.한권보기,B=포트폴리오.한권[o.책],at=n=>B.장[n-1],to=n=>`data-book="${o.책}" data-leaf="${n}"`;return `<div class="an"><div class="one"><figure><figcaption>그림 한 장</figcaption><button ${to(o.그림)}><img src="${big(at(o.그림).파일)}" alt="${B.제목} 캐릭터 그림 한 장"></button></figure><i class="arr"></i><figure><figcaption>포트폴리오 한 권, ${B.장.length}장</figcaption><div class="pages">${o.장.map((q,i)=>`<button ${to(q.장)}><img src="${big(at(q.장).파일)}" alt="${q.제목}"><span class="pin">${i+1}</span></button>`).join("")}</div></figure></div>
  <div class="note"><p class="eye">${d.제목}</p><h2>${d.주장}</h2><ul class="pts">${o.장.map((q,i)=>`<li><button ${to(q.장)}><span class="crop" style="${crop(at(q.장),q.x,q.y)}"></span><p><i>${i+1}</i><b>${q.제목}</b><small>${q.글}</small></p></button></li>`).join("")}</ul><button class="btn o" data-jump="folio">포트폴리오 ${포트폴리오.한권.length}권 보기</button></div></div>`};
function part(){const d=배움[li],K=d.한권보기,p=K?null:find(d.대표),b=p?.비포[0],a=p?.애프터[0];chap(li+1);
  const pair=c=>{const q=find(c.이름);if(!q)return"";const u=q.비포[0],v=q.애프터[0];return `<div class="tile"><div class="duo2"><button data-zoom="${big(u.파일)}" style="background:${u.바탕}"><img src="${small(u.파일)}" alt="${q.이름} ${began(q)}"><em>비포</em></button><button data-zoom="${big(v.파일)}" style="background:${v.바탕}"><img src="${big(v.파일)}" alt="${q.이름} 배워서 달라진 모습"><em>애프터</em></button></div><b>${q.이름}</b><small>${c.글}</small></div>`};
  const fr=(q,t,P)=>`<figure><figcaption>${t}</figcaption><div class="fr"><button class="in" data-zoom="${big(q.파일)}"><img src="${big(q.파일)}" alt="${p.이름} ${t}"></button>${P}<button class="back">전체 보기</button></div></figure>`;
  $("#part").innerHTML=`${K?bookTop(d)+shelf():`<div class="an"><div id="duo">${fr(b,began(p),`<button class="pin was" data-pin="0" aria-label="비포에서 볼 곳" style="left:${d.처음.x}%;top:${d.처음.y}%">!</button>`)}${fr(a,"배워서 달라진 모습",d.달라진곳.map((q,i)=>`<button class="pin" data-pin="${i+1}" aria-label="${i+1}번 달라진 곳" style="left:${q.x}%;top:${q.y}%">${i+1}</button>`).join(""))}</div>
  <div class="note"><p class="eye">${d.제목} · ${p.이름}</p><h2>${d.주장}</h2><ul class="pts"><li><button class="was" data-pin="0"><span class="crop" style="${crop(b,d.처음.x,d.처음.y)}"></span><p><i>!</i><b>${d.처음.글}</b></p></button></li>${d.달라진곳.map((q,i)=>`<li><button data-pin="${i+1}"><span class="crop" style="${crop(a,q.x,q.y)}"></span><p><i>${i+1}</i><b>${q.글}</b></p></button></li>`).join("")}</ul><p class="tip">번호를 누르면 그 부분이 확대됩니다.</p></div></div>`}
  <div class="end2"><section><h2>${d.제목}${josa(d.제목)} 모자라면</h2><ul>${d.모자라면.map(t=>`<li>${t}</li>`).join("")}</ul></section><section><h2>학원에서 배우는 것</h2><ul>${d.배우면.map(t=>`<li>${t}</li>`).join("")}</ul></section></div>
  ${K?"":`<section class="sec" style="margin-top:0;border:0"><h2>다른 수강생도 이렇게 달라졌습니다</h2><div class="grid ${d.사례.length===2?"two":""}">${d.사례.map(pair).join("")}</div></section>`}
  ${K?folio():""}${jobs(d)}`;
  $("#prevL").textContent=li?`이전: ${배움[li-1].제목}`:"달라진 모습 보기";
  $("#nextL").textContent=li<배움.length-1?`다음: ${배움[li+1].제목}`:"처음부터 다시";sizeDuo()}
const josa=w=>(w.charCodeAt(w.length-1)-44032)%28?"이":"가";
function sizeDuo(){const box=$("#duo");if(!box)return;box.querySelectorAll(".fr").forEach(b=>b.style.width=b.style.height=0);const p=find(배움[li].대표),W=box.clientWidth,H=box.clientHeight-50,F=[...box.querySelectorAll(".fr")],bs=fit(p.비포[0],W*.3,H*.62),as=fit(p.애프터[0],W*.64,H);[bs,as].forEach((v,i)=>{F[i].style.width=v[0]+"px";F[i].style.height=v[1]+"px"})}
$("#part").onclick=e=>{const j=e.target.closest("[data-jump]");if(j)return $("#"+j.dataset.jump).scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});if(e.target.closest("[data-read]"))return read();const t=e.target.closest("[data-book]");if(t)return openBook(+t.dataset.book,+(t.dataset.leaf||1)-1);const o=e.target.closest("[data-more]");if(o){o.previousElementSibling.classList.add("all");return o.remove()}const z=e.target.closest("[data-zoom]");if(z){if(z.parentNode.classList.contains("z"))return mark(-1);const s=z.classList.contains("g")?[...z.closest(".kind").querySelectorAll(".g")]:[];return zoomTo(z.dataset.zoom,s,s.indexOf(z))}if(e.target.closest(".back"))return mark(-1);const l=e.target.closest("[data-pin]");if(l)mark(l.getAttribute("aria-pressed")==="true"?-1:+l.dataset.pin)};
let marked=-1;
function mark(i){marked=i;const d=배움[li],F=document.querySelectorAll("#duo .fr");if(!F.length)return;[...F].forEach((f,j)=>{const q=i<0?null:i===0?(j===0&&d.처음):(j===1&&d.달라진곳[i-1]),n=f.querySelector(".in");f.classList.toggle("z",!!q);if(q)n.style.transformOrigin=`${q.x}% ${q.y}%`;n.style.transform=q?"scale(2.4)":""});
  document.querySelectorAll(".pts [data-pin]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.pin===i));if(i>=0&&innerWidth<=900)$("#duo").scrollIntoView({block:"center",behavior:"smooth"})}
const prevPart=()=>li?go("steps/"+(li-1)):(back=true,go("대표/"+lastRep));
$("#prevL").onclick=prevPart;$("#nextL").onclick=()=>go(li<배움.length-1?"steps/"+(li+1):"");
// 순서 표시줄
let lastRep=0,back=false;
const flow=[["그림 고르기",()=>"start"],["달라진 모습",()=>{back=!$("#steps").hidden;return"대표/"+lastRep}],["파트별 중요성",()=>"steps/"+li]];
flow.forEach(([t,h],i)=>{const b=el("button","",`${i+1}<i style="font-style:normal">&nbsp;${t}</i>`);b.onclick=()=>go(h());$("#flow").append(b)});
$("#reset").onclick=$(".logo").onclick=()=>{lastRep=0;li=0;cast(0);go("")};
function where(page,k){const n=page==="start"?0:page==="case"&&k==="대표"?1:page==="steps"?2:-1;[...document.querySelectorAll("#flow button")].forEach((b,i)=>{i===n?b.setAttribute("aria-current","step"):b.removeAttribute("aria-current")});const A=$("#goAll");page==="all"||page==="case"&&k!=="대표"?A.setAttribute("aria-current","page"):A.removeAttribute("aria-current");$("#tabs").hidden=page!=="home"&&page!=="steps";$("#reset").hidden=page==="home";if(page==="home")chap(0)}
const home=k=>k==="대표"?"start":"all",homeName=k=>k==="대표"?"그림 다시 고르기":"전체 작품으로";
let key,idx,cur,bi,ai,open,wallY=0;
const stage=$("#stage"),bef=$("#bef"),aft=$("#aft");
function fit(p,w,h){const r=Math.min(w/p.w,h/p.h);return[p.w*r,p.h*r]}
function put(e,x,y,[w,h]){e.style.transform=`translate(${x}px,${y}px)`;e.style.width=w+"px";e.style.height=h+"px"}
function layout(now){if($("#case").hidden)return;if(now)stage.classList.add("now");
  const W=stage.clientWidth,H=stage.clientHeight,many=cur.비포.length+cur.애프터.length>2,low=W<H&&H<620,t=low?52:84,d=many?(low?(W<640&&cur.비포.length>2?114:66):84):28,b=cur.비포[bi],a=cur.애프터[ai],h=H-t-d;let tall=W<H;
  if(!open){const s=fit(b,W*.8,h);put(bef,(W-s[0])/2,t+(h-s[1])/2,s);const q=fit(a,W*.6,h*.9);put(aft,W-q[0],t,q)}
  else{const st=low?(cur.비포.length>1?136:78):many?150:92,SA=fit(a,W-24,(h-st)*.68),nar=W<640,G=nar?Math.max(16,W*.05):Math.max(28,W*.11),RA=fit(a,W*(nar?.64:.6),h),RB=fit(b,W*(nar?.3:.26),h*.56);
  tall=tall&&SA[0]*SA[1]>RA[0]*RA[1]&&cur.비포.length*56-8<=W;
  if(tall){const g=low?(cur.비포.length>1?136:78):many?150:92,bs=fit(b,W*.6,(h-g)*.32),as=fit(a,W-24,(h-g)*.68),x=(W-Math.max(as[0],bs[0]))/2;put(bef,x,t,bs);put(aft,x,t+bs[1]+g,as)}
    else{const as=RA,bs=RB[1]>as[1]?fit(b,W*.26,as[1]):RB,x=(W-as[0]-bs[0]-G)/2,y=t+(h-as[1])/2;put(bef,x,y+as[1]-bs[1],bs);put(aft,x+bs[0]+G,y,as)}
  aft.style.setProperty("--g",G+"px")}
  stage.classList.toggle("wait",!open);stage.classList.toggle("open",open);stage.classList.toggle("tall",tall);stage.classList.toggle("noarrow",tall||W<640||bef.offsetHeight&&parseFloat(aft.style.height)-parseFloat(bef.style.height)<60);
  if(now){stage.offsetWidth;stage.classList.remove("now")}}
function picks(side,arr,sel,set){const w=side.querySelector(".picks");w.innerHTML="";if(arr.length<2)return;
  arr.forEach((p,i)=>{const b=el("button","",`<img src="${small(p.파일)}" alt="">`);b.setAttribute("aria-pressed",i===sel);b.setAttribute("aria-label",`${i+1}번 작품`);b.onclick=e=>{e.stopPropagation();set(i);draw(true)};w.append(b)})}
function draw(now){const b=cur.비포[bi],a=cur.애프터[ai],bm=bef.querySelector(".pic img"),am=aft.querySelector(".pic img");
  bef.querySelector(".cap").textContent=began(cur);bm.src=big(b.파일);bm.alt=cur.이름+" 비포";am.src=big(a.파일);am.alt=cur.이름+" 애프터";
  picks(bef,cur.비포,bi,i=>{bi=i;if(cur.짝)ai=i});picks(aft,cur.애프터,ai,i=>{ai=i;if(cur.짝)bi=i});
  $("#who").textContent=cur.이름+" · "+cur.과정;$("#say").textContent=open?cur.한줄||"배워서 이렇게 달라졌습니다":cur.시작==="수정 전"?"수정하기 전의 그림입니다":cur.시작?cur.시작+"의 그림입니다":"처음 왔을 때의 그림입니다";
  $("#more").textContent=open?(cur.모작?"애프터는 기존 캐릭터를 따라 그린 모작입니다.":""):"그림을 누르면 배워서 달라진 모습이 나옵니다.";$("#more").hidden=!$("#more").textContent;$("#bsay").textContent=open?"무엇을 배우면 이렇게 달라질까요?":"배우고 나면 어떻게 달라질까요?";
  aft.inert=!open;
  const rep=key==="대표",L=rep?대표작.find(l=>l.이름.includes(cur.이름)).이름.filter(n=>n!==cur.이름&&find(n)):[];$("#prev").hidden=rep||!idx;
  $("#alts").hidden=!rep;$("#alts").className=open?"":"off";$("#alts").innerHTML=rep?"<span>비슷하게 시작한 학생</span><div>"+L.map(n=>`<button data-n="${reps.indexOf(n)}" aria-label="${n} 학생 보기"><img src="${small(find(n).비포[0].파일)}" alt=""></button>`).join("")+"</div>":"";
  $("#fwd").hidden=rep||idx===lists[key].length-1;$("#next").textContent=!open?"달라진 모습 보기":rep?"무엇을 배웠는지 보기":homeName(key);
  layout(now)}
function reveal(){open=true;draw()}
function step(){if(!open)return reveal();go(key==="대표"?"steps":"all")}
$("#alts").onclick=e=>{const b=e.target.closest("button");if(b)go("대표/"+b.dataset.n)};
function route(){const [k,v]=location.hash.slice(1).split("-").map(x=>이름주소[x]||x);$("#zoom").hidden=$("#read").hidden=$("#book").hidden=true;
  if(!$("#all").hidden)wallY=scrollY;
  const isCase=lists[k]&&lists[k][+v],page=isCase?"case":["all","steps","start"].includes(k)?k:"home";
  nowPage=page;["home","start","case","steps","all"].forEach(i=>$("#"+i).hidden=i!==page);if(page==="home"){lastRep=0;li=0}where(page,k);
  if(isCase){key=k;idx=+v;if(k==="대표")lastRep=idx;cur=find(lists[k][idx]);ai=cur.애프터[want]?want:0;bi=cur.짝&&cur.비포[ai]?ai:0;want=0;open=k!=="대표"||back;back=false;draw(true);
    const n=k!=="대표"&&find(lists[k][idx+1]);if(n)[n.비포[0],n.애프터[0]].forEach(p=>new Image().src=big(p.파일))}
  else if(k==="steps"){li=배움[+v]?+v:0;part();scrollTo(0,0)}else if(k==="all"){scrollTo(0,wallY)}else scrollTo(0,0)}
$("#next").onclick=step;$("#prev").onclick=()=>go(`${key}/${idx-1}`);$("#fwd").onclick=()=>go(`${key}/${idx+1}`);
stage.onclick=e=>{if(!open)return reveal();const p=e.target.closest(".pic");if(p)zoomTo(p.firstChild.src)};
$("#zoom").onclick=e=>{const b=e.target.id;if(b==="zclose")$("#zoom").hidden=true;else if(b==="zl")zflip(-1);else if(b==="zr")zflip(1);else if(b!=="zname")$("#zoom").classList.toggle("big")};
addEventListener("keydown",e=>{if(!$("#read").hidden){if(e.key==="Escape")$("#read").hidden=true;return}if(!$("#zoom").hidden){if(e.key==="Escape")$("#zoom").hidden=true;else if(e.key==="ArrowRight")zflip(1);else if(e.key==="ArrowLeft")zflip(-1);return}if(!$("#book").hidden){if(e.key==="Escape")$("#book").hidden=true;else if(e.key==="ArrowRight")leaf(bp+1);else if(e.key==="ArrowLeft")leaf(bp-1);return}
  if(!$("#steps").hidden){if(e.key==="ArrowRight")$("#nextL").click();else if(e.key==="ArrowLeft")prevPart();else if(e.key==="Escape")go("");return}
  if(!$("#home").hidden){if(e.key==="ArrowRight")cast(hero+1);else if(e.key==="ArrowLeft")cast(hero-1);return}
  if($("#case").hidden)return;if(e.key==="ArrowRight"||(e.key===" "&&e.target.tagName!=="BUTTON")){e.preventDefault();if(key==="대표")step();else if(!$("#fwd").hidden)$("#fwd").click()}else if(e.key==="ArrowLeft"){if(key==="대표")go("start");else if(idx)go(`${key}/${idx-1}`)}else if(e.key==="Escape")go(home(key))});
addEventListener("resize",()=>{$("#steps").hidden||sizeDuo()});
new ResizeObserver(()=>cur&&layout(true)).observe(stage);
addEventListener("hashchange",route);route();
