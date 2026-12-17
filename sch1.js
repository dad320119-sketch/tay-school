const SB_URL="https://"+"psqyckmqtzspzqoqpzmf"+".supabase.co";
const SB_KEY="sb_publishable_xVz4crCzvH0vEXHH9YW_vg_5UTHQgjr";
const $=id=>document.getElementById(id);
const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const isDir=l=>String(l||"").toLowerCase()==="developer";

let authM=0,curTab=0,selQtr=1,uL=localStorage.getItem("ts_ul")||"";
let dbU={},grades=[],hws=[],news=[],cfg={qStart:0,shopOpen:true,shopFrom:10,shopTo:20,minAvg:3.8,rew:{5:120,4:70,3:20,2:-50,1:-100},lunch:"12:30–13:10 • Борщ, пюре с котлетой, компот",sched:{}};
let _srvOff=0,srvNow=()=>Date.now()+_srvOff;

function toast(t){let e=$("toast");e.textContent=t;e.style.top="14px";clearTimeout(e._t);e._t=setTimeout(()=>e.style.top="-70px",2500);}
function openModal(id){$(id).style.display="flex";}
function closeModal(id){$(id).style.display="none";}

async function sb(path,method="GET",body=null){
  try{
    let opt={method,headers:{"apikey":SB_KEY,"Content-Type":"application/json","Prefer":"return=representation"}};
    if(body)opt.body=JSON.stringify(body);
    let r=await fetch(SB_URL+"/rest/v1/"+path,opt);
    let sd=r.headers.get("date");if(sd){let st=Date.parse(sd);if(!isNaN(st))_srvOff=st-Date.now();}
    if(!r.ok)return null;
    let txt=await r.text();return txt?JSON.parse(txt):[];
  }catch(e){return null;}
}

// 7 четвертей: 1,2,4,6,7 = 1 неделя (7д); 3 и 5 = 2 недели (14д)
const Q_DAYS=[7,7,14,7,14,7,7];
function getCurQtr(){
  let st=Number(cfg.qStart||0);if(!st)return 1;
  let days=Math.floor((srvNow()-st)/86400000),acc=0;
  for(let i=0;i<7;i++){acc+=Q_DAYS[i];if(days<acc)return i+1;}
  return 7;
}
function getSubjs(clsNum){
  let n=Number(clsNum||1);
  if(n<=4)return ["Математика","Русский язык","Литературное чтение","Окружающий мир","ИЗО","Физкультура"];
  if(n<=6)return ["Математика","Русский язык","Литература","История","Биология","География"];
  return ["Алгебра","Геометрия","Физика","Химия","Информатика","Русский язык","Литература","История","Обществознание"];
}
function ageToCls(age){let a=Math.max(7,Math.min(17,Number(age||7)));return Math.min(11,a-6);}

function setAM(m){authM=m;$("aTab0").classList.toggle("a",m===0);$("aTab1").classList.toggle("a",m===1);$("aNick").style.display=m===1?"block":"none";$("regStep1").style.display="block";$("regStep2").style.display="none";}
function previewAutoCls(){let a=Number($("aAge").value||7),c=ageToCls(a),lt=$("aLet").value||"А";$("autoClsPrev").textContent="Автоматически: "+c+lt+" класс";}

async function doAuthStep(){
  let l=$("aLog").value.trim().toLowerCase().replace(/[^a-z0-9_]/g,"");
  let p=$("aPas").value.trim(),nk=$("aNick").value.trim();
  if(!l||!p)return toast("Введите логин и пароль");
  let ex=await sb("sch_users?l=eq."+encodeURIComponent(l));
  if(authM===0){
    if(!ex||!ex.length)return toast("Аккаунт не найден");
    if(ex[0].p!==p)return toast("Неверный пароль");
    uL=l;localStorage.setItem("ts_ul",l);bootSchool();return;
  }
  if(!nk)return toast("Введите отображаемое имя");
  if(ex&&ex.length)return toast("Этот логин уже занят");
  if(isDir(l)){await createAcc(l,p,nk,17,11,"А","director");return;}
  $("regStep1").style.display="none";$("regStep2").style.display="block";previewAutoCls();
}
async function finishReg(){
  let l=$("aLog").value.trim().toLowerCase().replace(/[^a-z0-9_]/g,"");
  let p=$("aPas").value.trim(),nk=$("aNick").value.trim();
  let age=Number($("aAge").value||0);
  if(age<7||age>17)return toast("Возраст должен быть строго от 7 до 17 лет!");
  let cls=ageToCls(age),letC=$("aLet").value||"А";
  await createAcc(l,p,nk,age,cls,letC,"student");
}
async function createAcc(l,p,d,age,cls_num,cls_let,role){
  let u={l,p,d,role,age,cls_num,cls_let,tay:role==="director"?99999:500,inv:[],bot_uses:[],note:"",writing:false,on:srvNow()};
  let r=await sb("sch_users","POST",u);
  if(!r)return toast("Ошибка регистрации");
  uL=l;localStorage.setItem("ts_ul",l);bootSchool();
}

async function bootSchool(){
  $("authScr").style.display="none";$("appScr").style.display="flex";
  await syncSchool();selQtr=getCurQtr();goTab(0);
  if(!window._sLoop){
    window._sLoop=setInterval(syncSchool,4000);
    setInterval(()=>{if(uL)sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{on:srvNow()});},20000);
  }
}

async function syncSchool(){
  if(!uL)return;
  let [us,gr,hw,nw,cf]=await Promise.all([
    sb("sch_users?select=*"),sb("sch_grades?order=created_at.desc&limit=400"),
    sb("sch_hw?order=created_at.desc&limit=100"),sb("sch_news?order=created_at.desc&limit=60"),
    sb("sch_cfg?id=eq.main")
  ]);
  if(Array.isArray(us)){dbU={};us.forEach(x=>dbU[x.l]=x);if(!dbU[uL]){localStorage.clear();location.reload();return;}}
  if(Array.isArray(gr))grades=gr;
  if(Array.isArray(hw))hws=hw;
  if(Array.isArray(nw))news=nw;
  if(Array.isArray(cf)&&cf[0]&&cf[0].data)cfg=Object.assign(cfg,cf[0].data);
  else if(Array.isArray(cf)&&!cf.length){cfg.qStart=srvNow();await sb("sch_cfg","POST",{id:"main",data:cfg});}
  if(curTab===0)renderDiary();
  else if(curTab===2&&typeof renderSchool==="function")renderSchool();
}

async function postAutoNews(title,body){
  let now=srvNow();
  await sb("sch_news","POST",{id:"N_"+now+"_"+Math.floor(Math.random()*99),title,body,auto_tp:true,created_at:now});
}

function calcAvg(uLogin,qtr=null,subj=null){
  let list=grades.filter(g=>g.u_l===uLogin&&["1","2","3","4","5"].includes(String(g.val))&&(qtr===null||Number(g.qtr)===Number(qtr))&&(!subj||g.subj===subj));
  if(!list.length)return 0;
  let sum=0,wSum=0;
  list.forEach(g=>{let w=Number(g.weight||1);sum+=Number(g.val)*w;wSum+=w;});
  return wSum?(sum/wSum):0;
}

function gBadge(g){
  let v=String(g.val);
  let cls=["1","2","3","4","5"].includes(v)?"g"+v:"gn";
  let w=Number(g.weight||1);
  return '<span class="'+cls+'" title="'+esc(g.tp)+' (вес ×'+w+')">'+esc(v)+(w>1?'<sup style="font-size:9px">×'+w+'</sup>':'')+'</span>';
}

function goTab(t){
  curTab=t;
  for(let i=0;i<5;i++)$("nav"+i).classList.toggle("a",i===t);
  if(t===0)renderDiary();
  else if(t===1&&typeof renderLessons==="function")renderLessons();
  else if(t===2&&typeof renderSchool==="function")renderSchool();
  else if(t===3&&typeof renderShop==="function")renderShop();
  else if(t===4&&typeof renderProfile==="function")renderProfile();
}

function renderDiary(){
  let me=dbU[uL]||{};
  let curQ=getCurQtr();
  $("hdrTitle").innerHTML='📓 Дневник <span class="pill">'+esc(me.cls_num+me.cls_let)+'</span>';
  $("hdrRight").innerHTML='<span class="pill">💰 '+Number(me.tay||0)+' Tay</span>';

  let qTabs='<div style="display:flex;gap:5px;overflow-x:auto;padding-bottom:6px;margin-bottom:8px">';
  for(let q=1;q<=7;q++){
    let dur=(q===3||q===5)?"2 нед.":"1 нед.";
    qTabs+='<button class="t'+(selQtr===q?' a':'')+'" style="flex:none;padding:6px 10px;font-size:12px" onclick="selQtr='+q+';renderDiary()">'+q+' четв. ('+dur+')'+(q===curQ?' •':'')+'</button>';
  }
  qTabs+='</div>';

  let avgAll=calcAvg(uL,selQtr);
  let h=qTabs+'<div class="box" style="display:flex;justify-content:space-between;align-items:center"><div><div class="isub">Средний балл за '+selQtr+' четверть</div><b style="font-size:20px">'+(avgAll?avgAll.toFixed(2):"—")+'</b></div><div style="text-align:right"><div class="isub">Итог четверти</div><b style="font-size:18px;color:var(--acc)">'+(avgAll?Math.round(avgAll):"—")+'</b></div></div>';

  let subjs=getSubjs(me.cls_num);
  h+='<div class="lbl">Оценки и посещаемость (Н / П)</div>';
  subjs.forEach(s=>{
    let sg=grades.filter(g=>g.u_l===uL&&Number(g.qtr)===Number(selQtr)&&g.subj===s);
    let savg=calcAvg(uL,selQtr,s);
    let badges=sg.map(g=>gBadge(g)).join(" ")||'<span class="isub">Нет оценок</span>';
    h+='<div class="box" style="padding:10px"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><b>'+esc(s)+'</b><span class="pill">'+(savg?savg.toFixed(2):"—")+'</span></div><div style="display:flex;gap:5px;flex-wrap:wrap">'+badges+'</div></div>';
  });

  let myCls=String(me.cls_num)+String(me.cls_let);
  let myHw=hws.filter(x=>x.cls===myCls||x.cls==="ALL");
  h+='<div class="lbl">📚 Домашние задания ('+myHw.length+')</div>';
  myHw.forEach(w=>{
    let done=Array.isArray(w.done_by)&&w.done_by.includes(uL);
    h+='<div class="box" style="border-color:'+(done?'var(--ok)':'var(--brd)')+'"><div style="display:flex;justify-content:space-between;align-items:center"><b>'+esc(w.subj)+': '+esc(w.title)+'</b><button class="t" style="flex:none;padding:4px 9px;font-size:11px;'+(done?'color:var(--ok);border-color:var(--ok)':'')+'" onclick="togHwDone(\''+w.id+'\')">'+(done?'✅ Сделано':'Отметить')+'</button></div>'+(w.descr?'<p class="isub" style="margin-top:5px">'+esc(w.descr)+'</p>':'')+'</div>';
  });
  if(!myHw.length)h+='<div class="isub" style="text-align:center;padding:12px">Домашних заданий пока нет</div>';
  $("mainView").innerHTML=h;
}

async function togHwDone(id){
  let w=hws.find(x=>x.id===id);if(!w)return;
  let arr=Array.isArray(w.done_by)?w.done_by.slice():[];
  let i=arr.indexOf(uL);if(i>=0)arr.splice(i,1);else arr.push(uL);
  await sb("sch_hw?id=eq."+encodeURIComponent(id),"PATCH",{done_by:arr});
  await syncSchool();
}

window.addEventListener("load",()=>{if(uL)bootSchool();});
