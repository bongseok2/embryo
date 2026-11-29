const PREG=[
[4,"수정과 착상 시기","수정란이 자궁에 자리 잡는 시기예요. 아직 아주 작아서 초음파로는 보이지 않아요.","대부분 뚜렷한 증상이 없고, 생리 예정일이 지나며 임신을 알게 돼요.",["엽산 복용 시작하기","약을 먹기 전에 의사·약사와 상담하기","술·담배 피하고 카페인 줄이기"]],
[8,"심장이 뛰기 시작해요","심장 박동이 시작되고 뇌와 주요 장기의 기초가 만들어져요.","입덧, 피로, 잦은 소변이 흔해요. 소량씩 자주 먹으면 도움이 돼요.",["산부인과 첫 방문하고 산모수첩 받기","임신 확인서로 국민행복카드 신청하기","입덧 때 먹을 수 있는 간식 챙기기"]],
[12,"주요 장기가 갖춰져요","손가락과 발가락이 구분되고 주요 장기 형성이 대부분 마무리돼요.","입덧이 서서히 줄어드는 분이 많아요. 유산 위험이 이전보다 낮아지는 시기예요.",["1차 기형아 검사 일정 확인하기(11~13주)","직장에 임신 사실 알릴 시기 정하기"]],
[16,"안정기에 들어가요","얼굴 윤곽이 뚜렷해지고 움직임이 활발해져요.","입덧이 줄고 식욕이 돌아와요. 가벼운 운동을 시작하기 좋아요.",["2차 기형아 검사 일정 확인하기(15~20주)","철분·칼슘 섭취 점검하기","임산부 요가·걷기 알아보기"]],
[20,"태동을 느끼기 시작해요","처음 임신한 경우 18~20주쯤 태동을 느끼는 분이 많아요. 성별을 확인할 수도 있어요.","배가 눈에 띄게 나오고 허리가 뻐근해질 수 있어요.",["정밀 초음파 예약하기(20~24주)","태교 일기 쓰기 시작하기","임산부 보험·태아보험 알아보기"]],
[24,"폐와 청각이 발달해요","소리에 반응하고 폐가 자라기 시작해요.","튼살과 허리 통증이 생기기 쉬워요. 보습과 바른 자세가 도움이 돼요.",["임신성 당뇨 검사 일정 확인하기(24~28주)","튼살 크림 바르기","출산 병원 후보 비교하기"]],
[28,"눈을 뜨고 깜빡여요","수면과 깨어 있는 리듬이 생기고 뇌가 빠르게 발달해요.","다리 쥐, 부종, 숨참이 늘 수 있어요. 왼쪽으로 누워 자면 편해요.",["백일해(Tdap) 접종 일정 상담하기(27~36주)","임산부 교실·출산 교육 신청하기","육아휴직 일정 확인하기"]],
[32,"체중이 빠르게 늘어요","피부 아래 지방이 쌓이고 움직임이 힘차져요.","속쓰림, 숨참, 배뭉침이 늘어요. 규칙적인 진통이 오면 병원에 문의하세요.",["출산 가방 목록 만들기","신생아 용품 준비하기","태동 횟수 기록하기"]],
[36,"출산 준비를 마무리해요","폐가 성숙해지고 머리가 아래로 내려오는 시기예요.","골반 통증과 잦은 소변이 심해질 수 있어요. 충분히 쉬세요.",["GBS 검사 일정 확인하기(35~37주)","분만 병원 입원 절차 확인하기","산후조리 계획 확정하기","카시트 설치하기"]],
[42,"만삭이에요","37주부터 만삭으로 봐요. 언제 태어나도 이상하지 않아요.","규칙적인 진통, 양수 터짐, 출혈, 태동 감소가 있으면 바로 병원에 연락하세요.",["출산 가방 현관에 두기","병원 연락처와 이동 방법 확인하기","남편·가족과 비상 연락 계획 공유하기"]]];
const BABY=[
[4,"신생아 시기","하루 대부분을 자고 2~3시간마다 먹어요.","산후 회복 중이에요. 오로와 수면 부족이 흔하니 쉴 수 있을 때 쉬세요.",["신생아 선별검사 결과 확인하기","BCG 접종 일정 확인하기(생후 4주 이내)","출생신고와 양육수당 신청하기"]],
[12,"1~3개월","눈을 맞추고 소리에 반응하며 첫 웃음이 나와요. 목을 가누기 시작해요.","산후 검진을 받고, 수유와 수면 리듬을 천천히 만들어 가요.",["2개월 예방접종 일정 확인하기","산후 검진 예약하기","영유아 건강검진 일정 확인하기"]],
[26,"4~6개월","뒤집기를 시도하고 손으로 물건을 잡아요. 6개월쯤 이유식을 준비해요.","육아 피로가 쌓이기 쉬워요. 가족에게 도움을 요청하세요.",["이유식 시작 시기 소아과와 상의하기","영유아 건강검진 받기","아기 안전 점검하기"]],
[52,"7~12개월","앉고 기고 잡고 일어서요. 낯가림이 생겨요.","아기가 움직이기 시작해 집 안 안전이 중요해요.",["이유식 단계 점검하기","12개월 전후 접종 일정 확인하기","안전문·모서리 보호대 설치하기"]],
[999,"12개월 이후","걷기와 첫 말이 시작되는 시기예요.","아기의 발달에 맞춰 일과를 조금씩 바꿔 가요.",["영유아 건강검진 일정 확인하기","어린이집·돌봄 계획 세우기"]]];
const DOW=["일","월","화","수","목","금","토"];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ymd=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const parse=s=>{const[a,b,c]=s.split("-").map(Number);return new Date(a,b-1,c)};
const today=()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate())};
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const diff=(a,b)=>Math.round((a-b)/864e5);
let S={mode:"preg",date:"",nick:"오복이",tasks:[],theme:"",kicks:[],contractions:[],supps:{},logs:[]},sel=ymd(today()),view=ymd(today()).slice(0,7),editing=null,showSetup=false,draftMode="preg",toolTab="kick",kickStart=null,kickCount=0,contStart=null,timerId=null;
const firebaseConfig={
  apiKey:"AIzaSyDyAccTyAZISY0QdRxmOwUYMA0ehS7HUVQ",
  authDomain:"test-8545e.firebaseapp.com",
  databaseURL:"https://test-8545e-default-rtdb.firebaseio.com",
  projectId:"test-8545e",
  storageBucket:"test-8545e.firebasestorage.app",
  messagingSenderId:"598897559491",
  appId:"1:598897559491:web:687bbeb32be4668756df76",
  measurementId:"G-JPPSYE9JYC"
};
firebase.initializeApp(firebaseConfig);
const db=firebase.database();
const fbErr=e=>{console.error("Firebase error:",e);const el=$("fbStat");if(el)el.textContent="⚠️ 저장 오류: "+(e&&e.message?e.message:e)};
const save=()=>{db.ref("planner").set({mode:S.mode,date:S.date,nick:S.nick,theme:S.theme,kicks:S.kicks,contractions:S.contractions,supps:S.supps,logs:S.logs}).catch(fbErr)};
db.ref(".info/connected").on("value",s=>{const el=$("fbStat");if(el)el.textContent=s.val()?"● Firebase 연결됨":"○ 오프라인 / 연결 중..."});
function applyTheme(){
  const sysDark=window.matchMedia&&window.matchMedia("(prefers-color-scheme:dark)").matches;
  const isDark=S.theme?S.theme==="dark":sysDark;
  if(S.theme)document.documentElement.setAttribute("data-theme",S.theme);
  else document.documentElement.removeAttribute("data-theme");
  const btn=$("themeBtn");if(btn)btn.textContent=isDark?"☀️ 라이트":"🌙 다크";
}
$("themeBtn").onclick=()=>{
  const sysDark=window.matchMedia&&window.matchMedia("(prefers-color-scheme:dark)").matches;
  const curDark=S.theme?S.theme==="dark":sysDark;
  S.theme=curDark?"light":"dark";
  save();applyTheme();
};
applyTheme();
function stage(){
  if(!S.date)return null;
  const t=today(),d0=parse(S.date);
  if(S.mode==="preg"){
    const raw=diff(t,addDays(d0,-280)),days=Math.max(0,raw);
    const w=Math.floor(days/7);
    const st=PREG.find(s=>Math.max(w,1)<=s[0])||PREG[PREG.length-1];
    return{num:w,unit:"주",title:w+"주 "+(days%7)+"일",sub:raw<0?"예정일보다 280일 이상 남았어요. 날짜를 확인해 주세요.":"출산 예정일까지 "+Math.max(0,diff(d0,t))+"일 남았어요",pct:Math.min(1,days/280),st};
  }
  const raw=diff(t,d0),days=Math.max(0,raw);
  const w=Math.floor(days/7);
  const st=BABY.find(s=>w<=s[0]);
  const label=days<84?"생후 "+w+"주 "+(days%7)+"일":"생후 "+Math.floor(days/30.4)+"개월";
  return{num:days<84?w:Math.floor(days/30.4),unit:days<84?"주":"개월",title:label,sub:raw<0?"아기 생일이 오늘 이후예요. 날짜를 확인해 주세요.":"태어난 지 "+(days+1)+"일째예요",pct:Math.min(1,w/52),st};
}
function renderHero(){
  const s=stage();
  if(!s){$("hero").innerHTML="";return}
  const C=2*Math.PI*48,off=C*(1-s.pct);
  $("hero").innerHTML='<div class="hero"><div class="ring"><svg viewBox="0 0 112 112" aria-hidden="true"><circle cx="56" cy="56" r="48" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-width="10"/><circle cx="56" cy="56" r="48" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" stroke-dasharray="'+C+'" stroke-dashoffset="'+off+'"/></svg><div class="n"><div>'+s.num+'<small>'+s.unit+'</small></div></div></div><div><h1>'+esc(S.nick)+' '+s.title+'</h1><p>'+s.sub+'</p><button class="link" id="chg">날짜 바꾸기</button></div></div>';
  $("chg").onclick=()=>{showSetup=true;draftMode=S.mode;render()};
}
function dateSelects(v){
  const y0=new Date().getFullYear(),vv=v||["","",""];
  const opt=(a,b,sel,ph,suf)=>{let h='<option value="">'+ph+'</option>';for(let i=a;i<=b;i++)h+='<option value="'+i+'"'+(String(i)===String(sel)?" selected":"")+'>'+i+suf+'</option>';return h};
  return '<div class="dsel"><select id="sy" aria-label="연도">'+opt(y0-2,y0+2,vv[0],"연도","년")+'</select><select id="sm" aria-label="월">'+opt(1,12,vv[1],"월","월")+'</select><select id="sd" aria-label="일">'+opt(1,31,vv[2],"일","일")+'</select></div>';
}
function readDate(){
  const y=+$("sy").value,m=+$("sm").value,d=+$("sd").value;
  if(!y||!m||!d)return"";
  return y+"-"+String(m).padStart(2,"0")+"-"+String(Math.min(d,new Date(y,m,0).getDate())).padStart(2,"0");
}
function renderSetup(v){
  const need=!S.date||showSetup;
  $("setup").hidden=!need;
  if(!need)return;
  const isP=draftMode==="preg",dv=v||(S.date?S.date.split("-").map(Number):null);
  $("setup").innerHTML='<h2>'+(S.date?"날짜 바꾸기":"먼저 날짜를 알려 주세요")+'</h2><div class="seg"><button data-m="preg" aria-pressed="'+isP+'">임신 중</button><button data-m="baby" aria-pressed="'+!isP+'">출산 후</button></div><label for="sn">태명</label><input id="sn" value="'+esc(S.nick)+'" maxlength="10"><label for="sy">'+(isP?"출산 예정일":"아기 생일")+'</label>'+dateSelects(dv)+'<div style="margin-top:12px"><button class="btn" id="sv">저장</button></div>';
  $("setup").querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{draftMode=b.dataset.m;const cur=[$("sy").value,$("sm").value,$("sd").value];S.nick=$("sn").value.trim()||S.nick;renderSetup(cur)});
  $("sv").onclick=()=>{const v=readDate();if(!v){[$("sy"),$("sm"),$("sd")].find(x=>!x.value).focus();return}S.mode=draftMode;S.date=v;S.nick=$("sn").value.trim()||"오복이";showSetup=false;save();render()};
}
function renderInfo(){
  const s=stage();
  $("info").hidden=!s;
  if(!s)return;
  const st=s.st;
  $("info").innerHTML='<h2>'+esc(st[1])+'</h2><button class="more" data-k="baby"><span>아기</span><small>자세히 보기 ›</small></button><p>'+esc(st[2])+'</p><button class="more" data-k="mom"><span>엄마</span><small>자세히 보기 ›</small></button><p>'+esc(st[3])+'</p><p class="note">일반적인 참고 정보예요. 아기와 엄마마다 달라서 검사·접종 일정은 담당 의사와 꼭 확인하세요.</p>';
  $("info").querySelectorAll(".more").forEach(b=>b.onclick=()=>{location.hash=b.dataset.k});
}
const sortTasks=arr=>arr.slice().sort((a,b)=>(a.time||"99:99").localeCompare(b.time||"99:99"));
function renderUpcoming(){
  const t=today(),end=ymd(addDays(t,14)),tStr=ymd(t);
  const up=S.tasks.filter(a=>!a.done&&a.date>=tStr&&a.date<=end).sort((a,b)=>a.date.localeCompare(b.date)||(a.time||"99:99").localeCompare(b.time||"99:99")).slice(0,5);
  if(!up.length){$("upcoming").innerHTML="";return}
  $("upcoming").innerHTML='<div class="up"><h3>다가오는 일정 (2주 이내)</h3>'+up.map(a=>{const x=parse(a.date),dLeft=diff(x,t),txt=a.do||a.title||"";return'<button class="up-item" data-d="'+a.date+'"><span>'+(a.time?'<b class="tm">'+esc(fmtTime(a.time))+'</b> ':'')+esc(txt)+(a.tag?'<span class="tag">'+esc(a.tag)+'</span>':'')+'</span><small>'+(dLeft===0?"오늘":(x.getMonth()+1)+"/"+x.getDate()+" (D-"+dLeft+")")+'</small></button>'}).join("")+'</div>';
  $("upcoming").querySelectorAll(".up-item").forEach(b=>b.onclick=()=>openModal(b.dataset.d));
}
function renderCal(){
  const[y,m]=view.split("-").map(Number),first=new Date(y,m-1,1),n=new Date(y,m,0).getDate(),t=ymd(today());
  $("mon").textContent=y+"년 "+m+"월";
  let h=DOW.map((d,j)=>'<div class="dow'+(j?'':' sun')+'">'+d+'</div>').join("")+'<div></div>'.repeat(first.getDay());
  for(let i=1;i<=n;i++){const k=view+"-"+String(i).padStart(2,"0"),ts=sortTasks(S.tasks.filter(a=>a.date===k)),c=ts.filter(a=>!a.done).length;
    h+='<button class="day'+(k===t?" today":"")+(HOL[k]||new Date(y,m-1,i).getDay()===0?" red":"")+'" data-d="'+k+'" aria-label="'+m+'월 '+i+'일'+(HOL[k]?", "+HOL[k]:"")+(c?", 할 일 "+c+"개":"")+'"><b>'+i+'</b>'+ts.slice(0,2).map(a=>'<em'+(a.done?' class="d"':'')+'>'+(a.time?a.time+" ":"")+esc(a.do||a.title||"")+'</em>').join("")+(ts.length>2?'<em>+'+(ts.length-2)+'</em>':"")+'</button>'}
  $("cal").innerHTML=h;
  $("cal").querySelectorAll(".day").forEach(b=>b.onclick=()=>openModal(b.dataset.d));
  renderUpcoming();
}
function timeSelectHtml(p,val){
  let ap="",h="",m="00";
  if(val&&val.includes(":")){
    const[hh,mm]=val.split(":");const h24=+hh;
    if(!isNaN(h24)){ap=h24<12?"오전":"오후";h=String(h24%12||12);m=mm||"00"}
  }
  const apOpts=['<option value="">시간 없음</option>','오전','오후'].map((x,i)=>i?'<option value="'+x+'"'+(ap===x?" selected":"")+'>'+x+'</option>':x).join("");
  let hOpts='<option value="">시</option>';
  for(let i=1;i<=12;i++)hOpts+='<option value="'+i+'"'+(h===String(i)?" selected":"")+'>'+i+'시</option>';
  const mins=["00","05","10","15","20","25","30","35","40","45","50","55"];
  if(m&&!mins.includes(m))mins.push(m),mins.sort();
  const mOpts=mins.map(x=>'<option value="'+x+'"'+(m===x?" selected":"")+'>'+x+'분</option>').join("");
  return'<select id="'+p+'Ap" aria-label="오전/오후">'+apOpts+'</select><select id="'+p+'H" aria-label="시">'+hOpts+'</select><select id="'+p+'M" aria-label="분">'+mOpts+'</select>';
}
function bindTimeSelect(p){
  const apEl=$(p+"Ap"),hEl=$(p+"H");
  if(!apEl||!hEl)return;
  apEl.onchange=()=>{if(!apEl.value)hEl.value="";else if(!hEl.value)hEl.value=apEl.value==="오전"?"9":"2"};
  hEl.onchange=()=>{if(hEl.value&&!apEl.value)apEl.value="오전"};
}
function readTime(p){
  const ap=$(p+"Ap").value,h=+$(p+"H").value,m=$(p+"M").value||"00";
  if(!ap||!h)return"";
  const h24=ap==="오전"?(h===12?0:h):(h===12?12:h+12);
  return String(h24).padStart(2,"0")+":"+m;
}
function fmtTime(t){
  if(!t||!t.includes(":"))return t||"";
  const[hh,mm]=t.split(":");const h24=+hh;
  if(isNaN(h24))return t;
  return(h24<12?"오전 ":"오후 ")+(h24%12||12)+":"+mm;
}
function openModal(d,pre,preTag){
  sel=d;editing=null;$("modal").hidden=false;
  const x=parse(d);$("mt").textContent=(x.getMonth()+1)+"월 "+x.getDate()+"일 ("+DOW[x.getDay()]+")"+(HOL[d]?" · "+HOL[d]:"");
  $("newTitle").value=pre||"";$("newTimePick").innerHTML=timeSelectHtml("new","");bindTimeSelect("new");$("newTag").value=preTag||"";renderList();$("newTitle").focus();
}
function closeModal(){$("modal").hidden=true;editing=null;renderCal()}
function renderList(){
  const items=sortTasks(S.tasks.filter(t=>t.date===sel));
  let h="";
  if(!items.length)h+='<div class="empty">이 날은 일정이 없어요. 위에서 추가해 보세요.</div>';
  items.forEach(t=>{
    const txt=t.do||t.title||"";
    if(editing===t.id){
      const tagOpts=["","병원/검사","영양제","준비물"].map(v=>'<option value="'+v+'"'+(t.tag===v?" selected":"")+'>'+(v||"일반")+'</option>').join("");
      h+='<div class="task"><div class="edit"><input id="eT" value="'+esc(txt)+'" aria-label="할 일 수정"><div class="row"><div class="timepick">'+timeSelectHtml("eTm",t.time||"")+'</div><select id="eTg" aria-label="분류 수정">'+tagOpts+'</select></div><div class="acts"><button class="btn" data-a="ok" data-id="'+t.id+'">저장</button><button data-a="no">취소</button></div></div></div>';
    }else{
      h+='<div class="task'+(t.done?" done":"")+'"><input type="checkbox" data-a="chk" data-id="'+t.id+'" '+(t.done?"checked":"")+' aria-label="완료"><div class="t">'+(t.time?'<span class="tm">'+esc(fmtTime(t.time))+'</span>':'')+'<span>'+esc(txt)+'</span>'+(t.tag?'<span class="tag">'+esc(t.tag)+'</span>':'')+'</div><div class="acts"><button data-a="edit" data-id="'+t.id+'">수정</button><button class="del" data-a="del" data-id="'+t.id+'">삭제</button></div></div>';
    }
  });
  $("list").innerHTML=h;
  bindTimeSelect("eTm");
  $("list").querySelectorAll("[data-a]").forEach(el=>{
    const a=el.dataset.a,id=el.dataset.id;
    const fn=()=>{
      const t=S.tasks.find(x=>x.id===id);
      if(a==="chk"){t.done=el.checked;db.ref("alarm_list/"+id).update({done:t.done}).catch(fbErr)}
      else if(a==="edit"){editing=id;render();return}
      else if(a==="no"){editing=null;render();return}
      else if(a==="del"){S.tasks=S.tasks.filter(x=>x.id!==id);db.ref("alarm_list/"+id).remove().catch(fbErr)}
      else if(a==="ok"){const v=$("eT").value.trim();if(!v){$("eT").focus();return}t.do=v;t.time=readTime("eTm");t.tag=$("eTg").value;editing=null;db.ref("alarm_list/"+id).update({do:t.do,time:t.time,tag:t.tag}).catch(fbErr)}
      render();
    };
    if(a==="chk")el.onchange=fn;else el.onclick=fn;
  });
}
function addTask(title,date,time,tag){
  title=title.trim();if(!title)return;
  const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const item={do:title,time:time||"",date,tag:tag||"",done:false};
  S.tasks.push(Object.assign({id},item));
  db.ref("alarm_list/"+id).set(item).catch(fbErr);
  render();
}
$("addBtn").onclick=()=>{const v=$("newTitle").value;if(!v.trim()){$("newTitle").focus();return}addTask(v,sel,readTime("new"),$("newTag").value);$("newTitle").value="";$("newTimePick").innerHTML=timeSelectHtml("new","");bindTimeSelect("new");$("newTitle").focus()};
$("newTitle").onkeydown=e=>{if(e.key==="Enter")$("addBtn").click()};
const shift=n=>{const[y,m]=view.split("-").map(Number),d=new Date(y,m-1+n,1);view=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");renderCal()};
$("prev").onclick=()=>shift(-1);
$("next").onclick=()=>shift(1);
$("todayBtn").onclick=()=>{view=ymd(today()).slice(0,7);renderCal()};
$("close").onclick=closeModal;
$("modal").onclick=e=>{if(e.target===$("modal"))closeModal()};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("modal").hidden)closeModal()});
function render(){renderHero();renderSetup();renderInfo();renderCheckups();renderTools();renderCal();if(!$("modal").hidden)renderList()}
const HOL=Object.fromEntries('2026-01-01=신정|2026-02-16=설날 연휴|2026-02-17=설날|2026-02-18=설날 연휴|2026-03-01=삼일절|2026-03-02=대체공휴일(삼일절)|2026-05-01=노동절|2026-05-05=어린이날|2026-05-24=부처님오신날|2026-05-25=대체공휴일(부처님오신날)|2026-06-03=지방선거일|2026-06-06=현충일|2026-07-17=제헌절|2026-08-15=광복절|2026-08-17=대체공휴일(광복절)|2026-09-24=추석 연휴|2026-09-25=추석|2026-09-26=추석 연휴|2026-10-03=개천절|2026-10-05=대체공휴일(개천절)|2026-10-09=한글날|2026-12-25=성탄절|2027-01-01=신정|2027-02-06=설날 연휴|2027-02-07=설날|2027-02-08=설날 연휴|2027-02-09=대체공휴일(설날)|2027-03-01=삼일절|2027-05-01=노동절|2027-05-03=대체공휴일(노동절)|2027-05-05=어린이날|2027-05-13=부처님오신날|2027-06-06=현충일|2027-07-17=제헌절|2027-07-19=대체공휴일(제헌절)|2027-08-15=광복절|2027-08-16=대체공휴일(광복절)|2027-09-14=추석 연휴|2027-09-15=추석|2027-09-16=추석 연휴|2027-10-03=개천절|2027-10-04=대체공휴일(개천절)|2027-10-09=한글날|2027-10-11=대체공휴일(한글날)|2027-12-25=성탄절|2027-12-27=대체공휴일(성탄절)'.split('|').map(s=>s.split('=')));
const SZ='0.6,0,렌틸콩|1.3,0,블루베리|1.6,1,라즈베리|2.3,2,체리|3.1,4,금귤|4.1,7,무화과|5.4,14,라임|7.4,23,완두콩 꼬투리|8.7,43,레몬|10.1,70,사과|11.6,100,아보카도|13,140,순무|14.2,190,파프리카|15.3,240,토마토|25.6,300,바나나|26.7,360,당근|27.8,430,파파야|28.9,500,자몽|30,600,옥수수|34.6,660,무|35.6,760,대파|36.6,875,콜리플라워|37.6,1000,가지|38.6,1150,단호박|39.9,1320,양배추|41.1,1500,코코넛|42.4,1700,배추|43.7,1920,파인애플|45,2150,멜론|46.2,2380,큰 멜론|47.4,2620,로메인|48.6,2860,근대|49.8,3080,리크|50.7,3290,작은 수박|51.2,3460,수박'.split('|');
const DET=[
{b:[['수정과 착상','난자와 정자가 만나 수정란이 되고, 세포 분열을 하며 자궁 안쪽 벽에 자리 잡아요(착상). 보통 수정 후 6~10일 사이예요.'],['주수 세는 법','임신 주수는 마지막 생리 시작일부터 세기 때문에, 실제 수정은 대개 2주차쯤 일어나요.']],m:[['몸의 변화','생리 예정일 전후로 가슴이 단단해지거나 피로감이 느껴질 수 있어요. 증상이 거의 없는 분도 많아요.'],['챙길 점','엽산을 복용하고 술·담배는 피하세요. 먹고 있는 약이 있으면 의사나 약사와 먼저 상의하세요.']]},
{b:[['심장과 뇌','6주 전후로 초음파에서 심장 박동이 보이기 시작해요. 신경관이 닫히며 뇌와 척수의 기초가 만들어져요.'],['팔다리의 싹','팔과 다리가 될 작은 싹이 돋아나고 눈, 귀, 입의 기초가 생겨요.']],m:[['입덧과 피로','호르몬 변화로 메스꺼움, 졸림, 잦은 소변, 가슴 통증이 생길 수 있어요.'],['이렇게 해보세요','공복을 피하고 소량씩 자주 먹어요. 심한 구토로 물도 못 마시거나 하혈, 심한 복통이 있으면 바로 진료받으세요.']]},
{b:[['사람의 모습을 갖춰요','얼굴, 팔, 다리가 뚜렷해지고 손가락과 발가락이 갈라져요. 주요 장기가 대부분 만들어져요.'],['움직임 시작','작게 꿈틀대기 시작하지만 엄마는 아직 느끼지 못해요.']],m:[['서서히 안정돼요','입덧이 심한 시기를 지나는 분이 많지만 개인차가 커요. 자궁이 커지며 아랫배가 당길 수 있어요.'],['검사','11~13주에 1차 기형아 검사(목둘레 투명대 초음파 등)를 하는 경우가 많아요. 일정은 병원에서 안내받으세요.']]},
{b:[['성장이 빨라져요','몸이 머리보다 빠르게 자라고 손톱과 솜털이 생겨요. 얼굴 근육으로 찡그리는 표정도 지어요.'],['성별','초음파로 성별이 보일 수도 있지만 자세에 따라 정확하지 않을 수 있어요.']],m:[['입덧이 줄어요','식욕이 돌아오고 몸이 가벼워지는 시기예요. 배가 서서히 나오기 시작해요.'],['영양과 운동','철분과 칼슘을 충분히 챙기고 가벼운 걷기나 임산부 요가를 시작해 보세요. 15~20주에는 2차 기형아 검사를 해요.']]},
{b:[['감각이 발달해요','뼈가 단단해지고 소리를 듣기 시작해요. 엄마 목소리와 심장 소리에 익숙해져요.'],['태동','처음 임신한 분은 18~20주쯤, 경험이 있는 분은 더 일찍 느끼기도 해요. 톡톡 터지는 느낌이나 꿈틀거림이에요.']],m:[['몸의 변화','배가 눈에 띄게 나오고 허리와 골반이 뻐근해질 수 있어요. 어지러우면 천천히 일어나세요.'],['정밀 초음파','20~24주에 정밀 초음파로 장기와 구조를 자세히 확인해요.']]},
{b:[['폐와 청각','폐의 기관지가 자라고 청각이 발달해요. 큰 소리에 놀라 움찔하기도 해요.'],['움직임이 뚜렷해져요','딸꾹질 같은 규칙적인 움직임을 느낄 수도 있어요.']],m:[['튼살과 통증','배가 빠르게 커지며 튼살, 가려움, 허리 통증이 생기기 쉬워요. 보습을 꾸준히 해주세요.'],['당뇨 검사','24~28주에 임신성 당뇨 검사를 해요. 일정은 병원에서 안내받으세요.']]},
{b:[['눈과 뇌','눈을 뜨고 깜빡이며 뇌가 빠르게 발달해요. 깨어 있는 시간과 자는 시간이 구분돼요.'],['체지방','피부 아래 지방이 쌓이기 시작해요.']],m:[['부종과 쥐','다리 쥐, 부종, 숨참이 늘어요. 왼쪽으로 누워 자고 다리를 올려 쉬면 도움이 돼요.'],['접종','27~36주에 백일해(Tdap) 접종을 권장해요. 접종 시기는 의사와 상의하세요.']]},
{b:[['뇌와 체중','뇌가 빠르게 자라고 체중이 늘어요. 대부분 머리가 아래를 향하지만 아직 자세를 바꿀 수 있어요.'],['태동 패턴','자는 시간과 움직이는 시간이 비교적 일정해져요.']],m:[['속쓰림과 숨참','자궁이 위를 눌러 속쓰림, 숨참이 생기기 쉬워요. 배뭉침이 규칙적으로 오면 병원에 문의하세요.'],['준비','출산 가방, 신생아 용품, 출산 교실을 준비하기 시작하세요.']]},
{b:[['폐가 성숙해져요','폐 기능이 점점 완성되고 머리가 골반 쪽으로 내려오기도 해요.'],['움직임','공간이 좁아져 큰 움직임은 줄지만 태동은 계속 느껴져요.']],m:[['골반 통증','골반과 허리가 아프고 화장실에 자주 가요. 충분히 쉬고 무리하지 마세요.'],['검사와 준비','35~37주에 GBS 검사를 해요. 분만 병원 입원 절차와 산후조리 계획을 확인하세요.']]},
{b:[['만삭','37주부터 만삭이에요. 장기가 대부분 성숙해 언제 태어나도 이상하지 않아요.'],['내려와요','머리가 골반 깊이 들어가 자리를 잡아요.']],m:[['진통 신호','규칙적인 진통, 양수 터짐, 출혈이 있으면 병원에 연락하세요. 연락 기준은 병원 안내를 따르세요.'],['태동 확인','태동이 평소보다 눈에 띄게 줄면 바로 병원에 연락하세요.']]}];
const WB='수정란이 자궁에 자리 잡는 착상 시기예요.|배아가 자라며 신경관이 만들어지기 시작해요.|작은 심장이 뛰기 시작해요. 초음파로 박동이 보이기도 해요.|손과 발이 될 작은 싹이 뚜렷해지고 뇌가 빠르게 커져요.|손가락 윤곽과 눈꺼풀이 생겨요. 곧 태아라고 불러요.|이제 태아라고 불러요. 팔꿈치가 구부러지고 작게 움직여요.|손가락과 발가락이 갈라지고 주요 장기가 자리를 잡아요.|얼굴 윤곽이 또렷해지고 몸을 쭉 펴요.|손톱이 생기기 시작하고 반사 반응이 나타나요.|지문이 만들어지기 시작하고 장이 제자리를 찾아가요.|목이 길어지고 얼굴 표정을 지을 수 있어요.|뼈가 단단해지기 시작하고 빛에 반응해요.|눈이 천천히 움직이고 근육이 힘을 길러요.|지방이 쌓이기 시작하고 탯줄이 굵어져요.|하품과 딸꾹질을 하고 귀가 제 위치를 잡아요.|피부를 보호하는 하얀 태지가 덮이기 시작해요.|태지가 온몸을 덮고 맛을 느끼기 시작해요.|눈썹과 눈꺼풀이 또렷해지고 삼킨 양수로 소화관이 움직여요.|촉각이 발달해 손으로 탯줄과 얼굴을 만져요.|소리에 더 민감해져 큰 소리에 놀랄 수 있어요.|폐에서 숨쉬기를 돕는 물질이 만들어지기 시작해요.|양수를 들이마시며 숨쉬기 연습을 해요.|눈을 뜨고 빛에 반응해요.|수면과 깨어 있는 주기가 생겨요.|눈을 깜빡이고 꿈을 꾸는 렘수면이 나타나요.|뼈가 단단해지며 칼슘을 많이 필요로 해요.|뇌에 주름이 생기며 빠르게 발달해요.|모든 감각이 작동하고 체중이 크게 늘어요.|손톱이 끝까지 자라고 머리카락이 많아져요.|뼈는 단단해지지만 머리뼈는 출산을 위해 아직 말랑해요.|중추신경계와 폐가 성숙해져요.|신장이 완성되고 간 기능이 자리 잡아요.|솜털이 줄고 머리가 아래로 내려오는 아기가 많아요.|이제 만삭이에요. 폐와 장기가 거의 준비됐어요.|태지가 줄고 몸에 지방이 충분히 쌓여요.|출산 준비를 마쳐 가요. 언제 만나도 이상하지 않아요.|예정일이에요. 예정일에 태어나는 아기는 많지 않으니 느긋하게 기다려요.'.split('|');
const WM='생리 예정일 무렵이에요. 임신테스트기로 확인할 수 있어요.|피로감과 가슴 통증이 시작될 수 있어요.|입덧이 시작되는 분이 많아요. 자주 소량씩 드세요.|소변이 잦아지고 냄새에 예민해져요.|입덧이 심해지기 쉬워요. 수분 섭취를 챙기세요.|감정 기복이 커질 수 있어요. 충분히 쉬세요.|아랫배가 땅기거나 변비가 생기기 쉬워요. 식이섬유와 물을 챙기세요.|입덧이 곧 줄어드는 분이 많아요. 1차 검사 시기가 다가와요.|유산 위험이 줄어드는 시기라 주변에 알리는 분이 많아요.|안정기가 시작돼요. 에너지가 돌아오는 느낌이 들 수 있어요.|식욕이 늘어요. 체중이 급격히 늘지 않게 균형 있게 드세요.|2차 기형아 검사를 준비하세요. 배가 조금씩 나와요.|가끔 배가 뭉치거나 아랫배가 당길 수 있어요.|어지러울 수 있어요. 자세를 천천히 바꾸세요.|태동을 처음 느끼는 분이 생겨요. 허리가 뻐근해질 수 있어요.|다리 쥐와 두통이 생길 수 있어요. 수분과 휴식을 챙기세요.|임신의 절반이에요. 정밀 초음파 시기가 다가와요.|튼살과 가려움이 늘어요. 보습을 꾸준히 하세요.|배가 커져 자세가 바뀌며 허리 통증이 늘어요.|발과 발목이 붓기 시작해요. 다리를 올리고 쉬세요.|임신성 당뇨 검사를 준비하세요.|코막힘과 잇몸 출혈이 생길 수 있어요.|숨이 차고 잠자리가 불편해져요. 왼쪽으로 누워 보세요.|백일해 접종 시기가 시작돼요. 의사와 일정을 상의하세요.|빈혈 검사를 하는 시기예요. 배뭉침이 늘 수 있어요.|속쓰림과 숨참이 심해질 수 있어요. 조금씩 자주 드세요.|쉽게 피곤해져요. 휴식과 출산 교육 신청을 챙기세요.|불규칙한 배뭉침을 느낄 수 있어요. 규칙적이면 병원에 문의하세요.|출산 가방을 준비하기 시작하세요.|골반 통증과 불면이 늘 수 있어요.|산후조리 계획과 육아 용품을 점검하세요.|GBS 검사를 준비하세요. 병원에 가는 방법도 확인하세요.|배가 내려오며 숨쉬기는 편해지고 소변은 더 잦아져요.|만삭이에요. 진통, 양수 터짐, 출혈 신호를 다시 확인하세요.|진통은 언제든 올 수 있어요. 병원 연락처를 가까이 두세요.|불규칙한 배뭉침이 잦아져요. 충분히 쉬고 잘 드세요.|예정일이 지나도 대부분 괜찮아요. 병원 안내에 따라 검진을 받으세요.'.split('|');
const WF='엽산을 매일 챙기고 날고기·날생선은 피하세요.|엽산과 물을 충분히 드세요. 카페인은 줄이세요.|메스꺼우면 마른 크래커처럼 담백한 간식을 곁에 두세요.|냄새가 힘들면 식힌 음식이나 차가운 음식이 편해요.|생강차나 레몬수가 도움이 될 수 있어요. 소량씩 자주 드세요.|달걀, 두부, 살코기 같은 단백질을 조금씩 자주 드세요.|변비 예방을 위해 식이섬유와 수분을 늘리세요.|철분 흡수를 돕도록 비타민C가 많은 과일과 함께 드세요.|입덧이 줄면 채소와 단백질을 늘려 균형을 맞추세요.|칼슘이 풍부한 우유, 요거트, 멸치를 챙기세요.|식욕이 늘어도 단 음료와 가공식품은 줄이세요.|등푸른 생선은 주 2회 정도 드세요. 큰 생선은 수은 때문에 양을 조절하세요.|철분이 많은 붉은 살코기와 시금치를 챙기세요.|간식은 견과류, 과일, 요거트처럼 영양 있는 것으로 고르세요.|하루 세 끼와 간식 2번으로 혈당을 안정시키세요.|어지러우면 끼니를 거르지 말고 수분을 챙기세요.|단백질과 철분이 부족하지 않은지 식단을 점검하세요.|짠 음식은 부종을 키워요. 국물은 건더기 위주로 드세요.|칼슘과 비타민D를 챙기고 가벼운 햇볕을 쬐어 보세요.|부종이 있으면 짠 음식은 줄이고 물은 충분히 드세요.|당 검사 전에는 단 음료를 줄이세요. 검사 방법은 병원 안내를 따르세요.|흰쌀밥과 빵보다 현미 등 통곡물 위주로 혈당을 관리하세요.|철분이 부족하기 쉬워요. 붉은 살코기와 콩류를 비타민C와 함께 드세요.|한 번에 많이 먹지 말고 기름진 음식은 줄이세요.|빈혈 검사 결과에 따라 철분 보충은 의사와 상의하세요.|속쓰림엔 적게 천천히 드시고 자기 전 식사는 피하세요.|식이섬유와 물로 변비와 치질을 예방하세요.|5~6끼로 나눠 먹으면 속이 편해요.|칼슘과 단백질을 충분히 챙기세요. 아기 뼈가 단단해져요.|너무 짠 음식과 인스턴트는 피하세요. 부종과 혈압에 영향을 줘요.|소화가 잘되는 부드러운 음식 위주로 드세요.|미지근한 물을 자주 마시고 변비를 막으세요.|간식은 소량씩 드시고 수분은 충분히 챙기세요.|진통 때 먹을 가벼운 간식(죽, 바나나 등)을 가방에 넣어 두세요.|소화가 편한 음식으로 든든히 먹고 체력을 비축하세요.|과식은 피하고 규칙적으로 드세요. 물도 자주 드세요.|진통이 시작되면 병원 안내에 따라 식사량을 조절하세요.'.split('|');
const WL='술과 담배는 끊고 약은 먹기 전에 상의하세요.|충분히 자고 무리한 일정은 줄이세요.|첫 병원 방문을 예약하세요. 초음파로 아기집을 확인해요.|일이 힘들면 쉬는 시간을 늘리고 가능하면 낮잠을 자세요.|뜨거운 목욕과 사우나는 피하세요.|가벼운 걷기를 시작하세요. 무리한 운동은 피하세요.|환기가 잘 되는 곳에 머물고 냄새가 심한 곳은 피하세요.|1차 기형아 검사 일정을 확인하세요.|직장과 가족에게 임신을 알릴 시기와 방법을 정하세요.|임산부 요가나 수영을 알아보세요.|편안한 속옷과 임부복을 준비하기 시작하세요.|하루 20~30분 걷기를 규칙적으로 하세요.|오래 누워 하는 운동은 피하고 옆으로 누워 쉬세요.|자세를 천천히 바꿔 어지러움을 줄이세요.|허리가 아프면 쿠션으로 받치고 바른 자세를 유지하세요.|다리 쥐가 나면 종아리를 천천히 펴 주세요.|정밀 초음파를 예약하세요. 베개를 다리 사이에 끼우면 편해요.|보습제를 배, 허벅지, 엉덩이에 아침저녁으로 바르세요.|굽 낮고 편한 신발을 신고 오래 서 있는 건 피하세요.|자기 전 다리를 올려 부종을 줄이세요.|임신성 당뇨 검사를 예약하세요.|코막힘엔 가습기를 쓰고 잇몸은 부드러운 칫솔로 관리하세요.|왼쪽으로 누워 자면 숨쉬기가 편해요.|백일해 접종 시기를 의사와 상의하세요.|태동을 매일 확인하는 습관을 들이세요.|오래 앉아 있을 땐 자주 일어나 스트레칭하세요.|출산 교실이나 호흡법 수업을 신청하세요.|불규칙한 배뭉침이 심하면 쉬세요. 규칙적이면 병원에 문의하세요.|출산 가방을 챙기기 시작하세요.|골반 통증엔 골반 벨트와 가벼운 스트레칭이 도움이 돼요.|장거리 여행은 피하고 병원 가까이에 머무르세요.|GBS 검사를 예약하고 병원 가는 길을 확인하세요.|분만 병원 입원 절차와 산후조리 계획을 최종 확인하세요.|카시트를 설치하고 출산 가방을 현관 가까이에 두세요.|휴대폰과 병원 연락처, 이동 방법을 항상 준비하세요.|가벼운 산책으로 몸을 풀고 충분히 쉬세요.|예정일이 지나도 당황하지 마세요. 병원 안내에 따라 검진받으세요.'.split('|');
const EX=[
['이 시기에는 느낄 수 있는 변화가 없어요. 걱정보다 규칙적인 생활과 충분한 휴식이 가장 도움이 돼요.','착상 직후에는 초음파로 보이지 않아요. 보통 5~6주쯤 아기집과 심장 박동을 확인해요.','엽산을 매일 챙기고 균형 잡힌 식사를 하세요. 날고기, 날생선, 살균되지 않은 유제품은 피하세요.','술과 담배는 끊고 카페인은 하루 200mg(커피 1~2잔) 이하로 줄이세요.','심한 복통이나 질 출혈이 있으면 바로 병원에 가세요.'],
['아직 소리는 듣지 못하지만 엄마의 편안한 마음이 도움이 돼요. 태명을 불러 보며 시작해 보세요.','초음파 사진을 보관하고 산모수첩에 기록해 두세요. 아빠도 함께 병원에 가면 좋아요.','메스꺼울 땐 마른 크래커, 생강차, 차가운 음식이 도움이 될 수 있어요. 비타민 복용 방법은 의사와 상의하세요.','무리한 운동은 피하고 가벼운 산책으로 시작하세요. 뜨거운 사우나는 피하세요.','하루 종일 물도 못 마시는 구토, 심한 복통, 출혈이 있으면 병원에 가세요.'],
['엄마가 읽어 주는 책이나 차분한 음악으로 하루를 시작해 보세요. 엄마의 마음이 편안해지는 게 가장 좋은 태교예요.','1차 검사 전에 가족력을 정리해 두세요. 아빠도 임신 정보를 같이 읽어 보세요.','단백질과 철분이 풍부한 음식을 챙기세요. 입덧이 심하면 비타민은 식후에 드세요.','졸리면 쉬세요. 자동차 안전벨트는 배 아래쪽으로 매세요.','하혈, 심한 복통, 열이 있으면 병원에 문의하세요.'],
['배를 쓰다듬으며 말을 걸어 보세요. 18주 전후부터 소리에 반응하는 아기가 많아요.','태교 일기나 초음파 앨범을 만들고 출산 병원과 분만 방식을 알아보기 시작하세요.','철분, 칼슘, 오메가3가 든 음식을 골고루 드세요. 간과 큰 생선은 양을 조절하세요.','임산부 요가, 수영, 걷기를 주 3회 정도 해 보세요. 오래 누워서 하는 운동은 피하세요.','질 출혈, 심한 복통, 맑은 물이 계속 흐르는 느낌이 있으면 바로 병원에 가세요.'],
['태동이 느껴지면 손을 얹고 반응해 보세요. 엄마 아빠 목소리를 자주 들려주세요.','정밀 초음파를 예약하고, 성별을 미리 알고 싶은지 부부가 이야기해 두세요.','하루 세 끼와 간식을 규칙적으로 드세요. 한꺼번에 많이 먹지 않는 게 좋아요.','왼쪽으로 누워 자고 다리 사이에 베개를 끼우면 편해요. 압박 스타킹도 도움이 돼요.','심한 두통, 시야가 흐려짐, 얼굴이나 손이 갑자기 붓는 증상이 있으면 병원에 가세요.'],
['청각이 발달하는 시기라 차분한 음악과 대화가 좋아요. 큰 소음은 피하세요.','태동을 기록하고 아빠가 배에 대고 말을 걸어 보세요.','당 검사 전에는 단 음료를 줄이고 채소, 단백질, 통곡물 위주로 드세요.','튼살 크림은 배, 허벅지, 엉덩이까지 아침저녁으로 바르세요.','배뭉침이 규칙적이거나 질 분비물이 갑자기 늘면 병원에 문의하세요.'],
['깨어 있을 때 태동이 늘어요. 책을 읽어 주거나 노래를 불러 주세요.','태동 기록을 시작하고 하루 평균 패턴을 알아 두세요.','철분이 부족하기 쉬운 시기예요. 붉은 살코기, 시금치, 콩류를 비타민C와 함께 드세요.','오래 서 있지 말고 다리를 높게 두세요. 자기 전 가벼운 스트레칭이 도움이 돼요.','심한 부종, 두통, 태동 감소, 규칙적인 진통이 있으면 병원에 가세요.'],
['엄마 목소리에 반응해 움직이는 경우가 많아요. 자기 전에 이야기해 주세요.','출산 교실에 함께 가고 육아휴직 신청 시기를 확인하세요.','한 번에 많이 먹지 말고 5~6끼로 나눠 드세요. 맵고 기름진 음식은 속쓰림을 키워요.','자기 전 2~3시간은 먹지 말고 베개를 높여 자면 속쓰림이 줄어요.','조기 진통 신호(규칙적인 배뭉침, 양수 터짐, 출혈)가 있으면 즉시 병원에 가세요.'],
['출산 후 만날 아기를 떠올리며 이름이나 육아 계획을 이야기해 보세요.','카시트 설치, 신생아 용품 세탁, 병원 가는 길 연습을 해 두세요.','식이섬유와 수분을 충분히 챙겨 변비를 막으세요.','출산 가방에 산모수첩, 신분증, 세면도구, 신생아 옷을 넣어 두세요.','태동이 평소보다 눈에 띄게 줄거나 양수가 흐르면 바로 병원에 가세요.'],
['곧 만날 아기에게 마음의 준비를 말해 주세요. 호흡법을 함께 연습해도 좋아요.','출산 연락 순서와 병원 이동 방법을 정해 두세요. 아빠 휴가도 확인하세요.','진통 때를 대비해 가볍고 소화가 잘 되는 음식으로 든든히 드세요.','충분히 자고 가벼운 걷기를 하세요. 예정일 전후로는 무리한 외출을 피하세요.','양수가 터졌거나 출혈, 규칙적인 진통, 태동 감소, 극심한 두통이 있으면 바로 병원에 가세요.']];
function showDetail(k){
  const s=stage();if(!s)return;
  const isP=S.mode==='preg',b=k==='baby',i=(isP?PREG:BABY).indexOf(s.st);
  const w=Math.min(Math.max(s.num,4),40)-4,ex=isP?EX[i]:null;
  const secs=isP?[[Math.max(s.num,1)+'주차 이야기',(b?WB:WM)[w]]].concat(DET[i][b?'b':'m'],b?[['태교와 교감',ex[0]],['부모가 할 수 있는 일',ex[1]]]:[['먹는 것',WF[w]],['생활과 운동',WL[w]],['이럴 땐 병원에',ex[4]]]):[[b?'아기':'엄마',s.st[b?2:3]]];
  let h='<div class="in"><div class="dtop"><button id="back" aria-label="뒤로">‹</button><strong>'+esc(S.nick)+' '+s.title+' · '+(b?'아기':'엄마')+'</strong></div>';
  if(b&&isP){
    if(s.num<6)h+='<section class="dsec"><p>아직 아주 작아서 초음파로 보기 어려워요.</p></section>';
    else{const[c,g,f]=SZ[Math.min(s.num,40)-6].split(',');
      h+='<div class="stats"><div class="stat"><b>'+c+'cm</b><span>길이</span></div><div class="stat"><b>'+(+g?(g>=1000?g/1000+'kg':g+'g'):'1g 미만')+'</b><span>몸무게</span></div><div class="stat"><b>'+f+'</b><span>크기 비유</span></div></div><p class="note">평균값이에요. 20주 전은 머리~엉덩이, 이후는 머리~발 길이예요.</p>';}
  }
  secs.forEach(x=>{h+='<section class="dsec"><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p></section>'});
  h+='<section class="dsec"><h3>이번 시기에 챙길 일</h3><ul class="tips">'+s.st[4].map((t,i)=>'<li><span>'+esc(t)+'</span><button class="mini" data-i="'+i+'">추가</button></li>').join('')+'</ul></section>';
  h+='<p class="note">일반적인 참고 정보예요. 걱정되는 증상은 담당 의사와 상담하세요.</p></div>';
  $('detail').innerHTML=h;$('detail').hidden=false;$('detail').scrollTop=0;
  $('detail').querySelectorAll('.mini').forEach(x=>{x.onclick=()=>openModal(ymd(today()),s.st[4][x.dataset.i])});
  $('back').onclick=()=>{location.hash='home'};
}
const CHECKUPS=[["1차 기형아 검사",11,13],["2차 기형아 검사",15,20],["정밀 초음파",20,24],["임신성 당뇨 검사",24,28],["백일해(Tdap) 예방접종",27,36],["GBS(B군 연쇄상구균) 검사",35,37]];
const SUPPS=["엽산","철분","비타민D","오메가3","칼슘"];
const fmtDur=s=>{const m=Math.floor(s/60),r=s%60;return m?m+"분 "+r+"초":r+"초"};
const fmtClock=ms=>{const s=Math.max(0,Math.floor(ms/1000));return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
const fmtHM=ts=>{const d=new Date(ts);return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")};
function renderCheckups(){
  const s=stage();
  if(!s||S.mode!=="preg"){$("checkups").hidden=true;return}
  $("checkups").hidden=false;
  const d0=parse(S.date),md=d=>(d.getMonth()+1)+"."+d.getDate();
  const rows=CHECKUPS.map(([name,w1,w2])=>{
    const a=addDays(d0,-280+w1*7),b=addDays(d0,-280+w2*7+6),mid=addDays(d0,-280+Math.round((w1+w2)/2)*7);
    const isNow=s.num>=w1&&s.num<=w2,done=S.tasks.some(t=>(t.do||t.title||"").includes(name.split("(")[0].trim()));
    return'<li><div class="chk-info"><strong>'+esc(name)+(done?' <span class="tag">등록됨</span>':'')+'</strong><small'+(isNow?' class="now"':'')+'>'+w1+'~'+w2+'주 ('+md(a)+' ~ '+md(b)+')'+(isNow?' · 지금 시기예요':'')+'</small></div><button class="mini" data-n="'+esc(name)+'" data-d="'+ymd(mid)+'">일정 추가</button></li>';
  }).join("");
  $("checkups").innerHTML='<h2>산전 검사·접종 일정표</h2><ul class="chk-list">'+rows+'</ul><p class="note">예정일 기준 권장 시기예요. 정확한 날짜는 병원과 상의하세요.</p>';
  $("checkups").querySelectorAll(".mini").forEach(b=>b.onclick=()=>{view=b.dataset.d.slice(0,7);renderCal();openModal(b.dataset.d,b.dataset.n,"병원/검사")});
}
function syncTimer(){
  if(timerId){clearInterval(timerId);timerId=null}
  if((toolTab==="kick"&&kickStart)||(toolTab==="cont"&&contStart)){
    timerId=setInterval(()=>{
      const el=$("tElapsed");
      if(el)el.textContent=fmtClock(Date.now()-(toolTab==="kick"?kickStart:contStart));
    },1000);
  }
}
function renderTools(){
  if(!S.date){$("tools").hidden=true;return}
  $("tools").hidden=false;
  const tabs='<div class="tabs" role="tablist"><button role="tab" data-tab="kick" aria-selected="'+(toolTab==="kick")+'">태동 카운터</button><button role="tab" data-tab="cont" aria-selected="'+(toolTab==="cont")+'">진통 타이머</button><button role="tab" data-tab="health" aria-selected="'+(toolTab==="health")+'">영양제·기록</button></div>';
  let body="";
  if(toolTab==="kick"){
    const el=kickStart?fmtClock(Date.now()-kickStart):"00:00";
    body='<div class="counter-box"><div class="counter-num">'+kickCount+'회</div><div class="counter-sub">경과 시간 <strong id="tElapsed">'+el+'</strong></div><div class="counter-acts"><button class="btn-lg" id="kickTap">태동 +1</button>'+(kickCount?'<button class="btn-sec" id="kickSave">저장</button><button class="btn-sec" id="kickReset">초기화</button>':'')+'</div></div>';
    if(S.kicks.length){
      body+='<ul class="hist">'+S.kicks.slice(0,5).map((k,i)=>'<li><span>'+k.date.slice(5)+' '+k.time+' · <b>'+k.count+'회</b> ('+k.mins+'분)</span><button class="mini" data-kdel="'+i+'">삭제</button></li>').join("")+'</ul>';
    }
  }else if(toolTab==="cont"){
    const el=contStart?fmtClock(Date.now()-contStart):"00:00";
    body='<div class="counter-box"><div class="counter-num" id="tElapsed">'+el+'</div><div class="counter-sub">'+(contStart?"진통 측정 중이에요":"진통이 시작되면 버튼을 누르세요")+'</div><div class="counter-acts"><button class="'+(contStart?"btn-warn":"btn-lg")+'" id="contBtn">'+(contStart?"진통 끝":"진통 시작")+'</button>'+(S.contractions.length?'<button class="btn-sec" id="contClear">비우기</button>':'')+'</div></div>';
    if(S.contractions.length){
      body+='<ul class="hist">'+S.contractions.slice(0,6).map(c=>'<li><span>'+fmtHM(c.start)+' · 지속 <b>'+fmtDur(c.durSec)+'</b></span><small>'+(c.gapSec?"간격 "+fmtDur(c.gapSec):"첫 기록")+'</small></li>').join("")+'</ul>';
    }
    body+='<p class="note">5분 간격으로 1분씩 1시간 이상 지속되면 병원에 연락하세요.</p>';
  }else{
    const td=ymd(today()),todaySupps=S.supps[td]||[];
    body='<h3>오늘 챙긴 영양제</h3><div class="supps">'+SUPPS.map(n=>'<button class="supp" data-sup="'+n+'" aria-pressed="'+todaySupps.includes(n)+'">'+n+'</button>').join("")+'</div><h3>체중 · 진료 메모</h3><div class="logform"><input id="logW" type="number" step="0.1" placeholder="체중(kg)" aria-label="체중"><input id="logM" placeholder="진료 메모 (예: 아기 500g)" aria-label="메모"><button class="btn" id="logAdd">저장</button></div>';
    if(S.logs.length){
      body+='<ul class="hist">'+S.logs.slice(0,5).map((l,i)=>'<li><span>'+l.date.slice(5)+(l.weight?' · <b>'+esc(l.weight)+'kg</b>':'')+(l.memo?' · '+esc(l.memo):'')+'</span><button class="mini" data-ldel="'+i+'">삭제</button></li>').join("")+'</ul>';
    }
  }
  $("tools").innerHTML='<h2>임산부 건강 기록</h2>'+tabs+body;
  $("tools").querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{toolTab=b.dataset.tab;renderTools()});
  if(toolTab==="kick"){
    $("kickTap").onclick=()=>{if(!kickStart)kickStart=Date.now();kickCount++;renderTools()};
    if($("kickSave"))$("kickSave").onclick=()=>{
      const mins=Math.max(1,Math.round((Date.now()-kickStart)/60000));
      S.kicks.unshift({date:ymd(today()),time:fmtHM(kickStart),count:kickCount,mins});
      S.kicks=S.kicks.slice(0,20);kickStart=null;kickCount=0;save();renderTools();
    };
    if($("kickReset"))$("kickReset").onclick=()=>{kickStart=null;kickCount=0;renderTools()};
    $("tools").querySelectorAll("[data-kdel]").forEach(b=>b.onclick=()=>{S.kicks.splice(+b.dataset.kdel,1);save();renderTools()});
  }else if(toolTab==="cont"){
    $("contBtn").onclick=()=>{
      const now=Date.now();
      if(!contStart){contStart=now}
      else{
        const durSec=Math.max(1,Math.round((now-contStart)/1000));
        const prev=S.contractions[0];
        const gapSec=prev?Math.round((contStart-prev.start)/1000):0;
        S.contractions.unshift({start:contStart,end:now,durSec,gapSec});
        S.contractions=S.contractions.slice(0,20);contStart=null;save();
      }
      renderTools();
    };
    if($("contClear"))$("contClear").onclick=()=>{S.contractions=[];contStart=null;save();renderTools()};
  }else{
    const td=ymd(today());
    $("tools").querySelectorAll("[data-sup]").forEach(b=>b.onclick=()=>{
      const cur=S.supps[td]||[],n=b.dataset.sup;
      S.supps[td]=cur.includes(n)?cur.filter(x=>x!==n):cur.concat(n);
      save();renderTools();
    });
    $("logAdd").onclick=()=>{
      const w=$("logW").value.trim(),m=$("logM").value.trim();
      if(!w&&!m){$("logM").focus();return}
      S.logs.unshift({date:td,weight:w,memo:m});
      S.logs=S.logs.slice(0,30);save();renderTools();
    };
    $("tools").querySelectorAll("[data-ldel]").forEach(b=>b.onclick=()=>{S.logs.splice(+b.dataset.ldel,1);save();renderTools()});
  }
  syncTimer();
}
function route(){const k=location.hash.slice(1);if((k==='baby'||k==='mom')&&S.date)showDetail(k);else $('detail').hidden=true}
window.addEventListener('hashchange',route);
db.ref("planner").on("value",snap=>{
  const v=snap.val();
  if(v){
    S.mode=v.mode||"preg";S.date=v.date||"";S.nick=v.nick||"오복이";S.theme=v.theme||"";
    S.kicks=Array.isArray(v.kicks)?v.kicks:[];
    S.contractions=Array.isArray(v.contractions)?v.contractions:[];
    S.supps=v.supps&&typeof v.supps==="object"?v.supps:{};
    S.logs=Array.isArray(v.logs)?v.logs:[];
  }
  applyTheme();render();route();
});
db.ref("alarm_list").on("value",snap=>{
  const v=snap.val();
  if(!v)S.tasks=[];
  else if(Array.isArray(v))S.tasks=v.map((x,i)=>x?Object.assign({id:String(i)},x):null).filter(Boolean);
  else S.tasks=Object.entries(v).map(([id,x])=>Object.assign({id},x));
  render();
});
render();route();
