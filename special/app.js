{
// 문구와 사진은 이 목록만 고치면 바뀝니다.
const 묶음=[
{id:"stage",이름:"무대",제목:"내 게임을 세상에 내놓습니다",글:"만든 게임이 컴퓨터 안에만 남지 않습니다. 모르는 사람이 내 게임을 직접 해 보는 경험을 합니다.",그림:"gstar",말:"만든 게임을 누구에게 보여 주고 싶으세요?",행사:[
 ["지스타","gstar","우리 학생들이 만든 게임을 부스에 내놓고, 관람객이 직접 해 봅니다.","국내 최대 게임쇼에 학원 부스를 엽니다. 관람객이 어디서 웃고 어디서 막히는지 눈앞에서 봅니다.","2023년부터 2026년까지 4년 연속 참가"],
 ["AGF","agf","애니메이션과 게임 팬이 모인 행사장에서 학생 게임을 체험하게 합니다.","그림과 캐릭터를 좋아하는 관람객이 찾아옵니다. 학생이 만든 게임을 직접 들고 나갑니다.","사진: 2026년 AGF 현장"],
 ["게임잼","jam","48시간 안에 팀으로 게임 한 편을 완성합니다.","기획, 원화, 프로그래밍이 한 팀이 됩니다. 우수팀에게는 지스타에 나갈 기회가 있습니다.","사진: 2026년 6월 현장"],
 ["청소년 게임잼","teen","게임을 처음 만들어 보는 학생도 팀을 꾸려 끝까지 만듭니다.","팀마다 실무자가 멘토로 붙습니다. 2026년 비주얼상을 받은 「감정뽀시레기」는 지스타 2026 부스 시연작으로 뽑혔습니다.","사진: 2026년 2월 광주 현장"]]},
{id:"college",이름:"대학",제목:"가고 싶은 대학을 먼저 만납니다",글:"입시 정보를 글로만 읽지 않습니다. 대학 관계자와 합격한 선배에게 직접 듣습니다.",그림:"tour",말:"합격한 선배에게 무엇을 가장 묻고 싶으세요?",행사:[
 ["청강대 간담회","talk","청강대에 합격한 학생이 와서, 청강대를 희망하는 학생에게 실제 이야기를 들려줍니다.","합격 노하우와 포트폴리오, 학교생활까지 묻고 답합니다. 붙어 본 사람만 아는 꿀팁을 얻습니다.","2024년, 2025년, 2026년 진행"],
 ["청강대 투어","tour","청강대 캠퍼스에 직접 가서 학교 소개를 듣습니다.","강의실과 캠퍼스를 눈으로 보고 옵니다. 다니고 싶은 학교인지 스스로 판단할 수 있습니다.","사진: 2026년 5월 청강대 현장"],
 ["입시박람회","expo","게임과 웹툰 분야 대학의 입시 정보를 한자리에서 비교합니다.","SBS아카데미게임학원이 여는 박람회입니다. 대학 부스를 돌아보고 대학별 입시설명회도 듣습니다.","사진: 2026 콘텐츠 입시박람회"]]},
{id:"industry",이름:"현업",제목:"배우는 동안 현업자를 계속 만납니다",글:"수업에서 시작해 취업, 졸업 이후까지 현업과 이어집니다.",그림:"hire",말:"졸업한 뒤에도 이어지는 사람들이 있습니다",행사:[
 ["맛보기릴레이","","현업자들이 이어달리기하듯 차례로 와서 세미나를 엽니다.","웹툰, 원화, 기획, 그래픽, 웹소설 현업자가 번갈아 옵니다. 아직 전공을 정하지 못했다면 여러 직무를 비교해 볼 수 있습니다.","2025년 9월 25일부터 10월 25일까지 9회 진행"],
 ["세미나","semi","현장에서 쓰는 작업 방법을 만드는 사람에게 직접 배웁니다.","웹툰 세미나에서는 창작에 에셋을 활용하는 방법을 다뤘습니다.","사진: 웹툰 세미나 현장"],
 ["채용설명회","hire","기업이 직접 와서 어떤 사람을 뽑는지 설명합니다.","채용공고에 다 나오지 않는 기준을 기업에게 듣습니다. 무엇을 준비할지 분명해집니다.","2025년, 2026년 진행. 2026년은 웹툰·웹소설과 게임으로 나눠 진행"],
 ["게임인의 밤","night","졸업하고 현업에서 일하는 선배들의 모임입니다.","동문회처럼 모여 일 이야기를 나눕니다. 졸업해도 혼자가 아닙니다.","2025년, 2026년 진행"]]}];
const 릴레이=["웹소설 9.25","원화 9.26","웹툰 9.27","웹툰 10.16","원화 10.17","기획 10.18","웹툰 10.23","원화 10.24","그래픽 10.25"];
const $=s=>document.querySelector(s),쪽=["home",...묶음.map(x=>x.id)];
const 사진=(f,n)=>f?`<img src="img/${f}.webp" alt="${n}">`:`<ol class="run">${릴레이.map(x=>{const[a,b]=x.split(" ");return`<li><b>${a}</b><small>${b.replace(".","월 ")}일</small></li>`}).join("")}</ol>`;
$("#flow").innerHTML=["한눈에",...묶음.map(x=>x.이름)].map((t,i)=>`<button data-go="${쪽[i]}">${i+1}<i style="font-style:normal">&nbsp;${t}</i></button>`).join("");
$("#gate").innerHTML=묶음.map(g=>`<button data-go="${g.id}"><img src="img/${g.그림}.webp" alt=""><div><h2>${g.제목}</h2><p>${g.행사.map(e=>e[0]).join(" · ")}</p></div></button>`).join("");
let 지금=0,고른=0;
function 행사(){const g=묶음[지금-1],e=g.행사[고른];$("#stage").innerHTML=`<div class="pic">${사진(e[1],e[0]+" 현장")}</div><div class="cap"><h2>${e[0]}</h2><p class="one">${e[2]}</p><p>${e[3]}</p><p class="f">${e[4]}</p></div>`;
 document.querySelectorAll("#reel button").forEach((b,i)=>b.setAttribute("aria-pressed",i===고른))}
function route(){const [h,n]=location.hash.slice(1).split("-");지금=Math.max(0,쪽.indexOf(h));$("#home").hidden=!!지금;$("#view").hidden=!지금;
 if(지금){const g=묶음[지금-1];고른=g.행사[n]?+n:0;$("#vt").textContent=g.제목;$("#vp").textContent=g.글;$("#reel").innerHTML=g.행사.map((e,i)=>`<button data-go="${g.id}-${i}"><span>${사진(e[1],"")}</span>${e[0]}</button>`).join("");행사()}
 document.querySelectorAll("#flow button").forEach((b,i)=>i===지금?b.setAttribute("aria-current","step"):b.removeAttribute("aria-current"));
 $("#say").textContent=지금?묶음[지금-1].말:"어떤 자리가 가장 궁금하세요?";$("#prev").hidden=$("#reset").hidden=!지금;$("#next").textContent=지금<3?"다음: "+묶음[지금].이름:"처음으로"}
const 옮기기=d=>{location.hash=쪽[(지금+d+4)%4];scrollTo(0,0)};
$("#reset").onclick=$(".logo").onclick=()=>옮기기(-지금);
$("#next").onclick=()=>옮기기(1);$("#prev").onclick=()=>옮기기(-1);
addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b){const y=b.closest("#reel");location.hash=b.dataset.go;if(!y)scrollTo(0,0)}});
addEventListener("keydown",e=>{if(e.key==="ArrowRight"&&지금<3)옮기기(1);if(e.key==="ArrowLeft"&&지금)옮기기(-1)});
addEventListener("hashchange",route);route();
// 위쪽 "작품 목록" 단추(tools.js)에 나오는 행사 목록입니다.
window.small=f=>"img/"+f+".webp";
window.작품모음=()=>묶음.flatMap(g=>g.행사.map((e,i)=>({이름:e[0],글:g.이름,그림:e[1]||"semi",해시:g.id+"-"+i,가기:()=>{location.hash=g.id+"-"+i;scrollTo(0,0)}})));
}
