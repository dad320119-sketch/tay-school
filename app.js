const SB_URL="https://"+"psqyckmqtzspzqoqpzmf"+".supabase.co";
const SB_KEY="sb_publishable_xVz4crCzvH0vEXHH9YW_vg_5UTHQgjr";
const $=id=>document.getElementById(id);
const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const isDir=l=>String(l||"").toLowerCase()==="developer";
const TEACHERS=["Мария Сергеевна","Братков Иван","Елена Викторовна","Соколов Алексей","Ольга Николаевна","Волкова Анна","Дмитрий Андреевич","Морозова Светлана","Кирилл Павлович","Лебедева Татьяна"];
const rndTeacher=()=>TEACHERS[Math.floor(Math.random()*TEACHERS.length)];

let authM=0,curTab=0,selQtr=1,uL=localStorage.getItem("ts_ul")||"";
let dbU={},grades=[],hws=[],news=[],cfg={qStart:0,shopOpen:true,shopFrom:10,shopTo:20,minAvg:3.8,rew:{5:120,4:70,3:20,2:-50,1:-100},lunch:"12:30–13:10 • Борщ, пюре с котлетой, компот",pendingQueue:[]};
let _srvOff=0,srvNow=()=>Date.now()+_srvOff,botSess=null,_schSubTab=0,_chatRoom="class",_readChatCnt=Number(localStorage.getItem("ts_rcnt")||0),_tmpImg="";

function toast(t){let e=$("toast");e.textContent=t;e.style.top="14px";clearTimeout(e._t);e._t=setTimeout(()=>e.style.top="-70px",2600);}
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

const Q_DAYS=[7,7,14,7,14,7,7];
function getCurQtr(){
  let st=Number(cfg.qStart||0);if(!st)return 1;
  let days=Math.floor((srvNow()-st)/86400000),acc=0;
  for(let i=0;i<7;i++){acc+=Q_DAYS[i];if(days<acc)return i+1;}
  return 7;
}
function getSubjs(clsNum){
  let n=Number(clsNum||1);
  if(n<=4)return ["Математика","Русский язык","Литературное чтение","Окружающий мир","Английский язык","Музыка","Технология","ИЗО","Физкультура"];
  if(n<=6)return ["Математика","Русский язык","Литература","История","Биология","География","Английский язык","Музыка","Технология","ИЗО","Физкультура"];
  if(n<=8)return ["Алгебра","Геометрия","Физика","Информатика","Русский язык","Литература","История","Обществознание","Биология","География","Английский язык","ОБЖ","Технология","Физкультура"];
  return ["Алгебра","Геометрия","Физика","Химия","Информатика","Русский язык","Литература","История","Обществознание","Биология","География","Английский язык","ОБЖ","Астрономия","Экономика","Черчение","Физкультура"];
}
const ageToCls=age=>Math.min(11,Math.max(7,Math.min(17,Number(age||7)))-6);

function setAM(m){authM=m;$("aTab0").classList.toggle("a",m===0);$("aTab1").classList.toggle("a",m===1);$("aNick").style.display=m===1?"block":"none";$("regStep1").style.display="block";$("regStep2").style.display="none";}
function previewAutoCls(){let a=Number($("aAge").value||7),c=ageToCls(a),lt=$("aLet").value||"А";$("autoClsPrev").textContent="Автоматически: "+c+lt+" класс";}

async function doAuthStep(){
  let l=$("aLog").value.trim().toLowerCase().replace(/[^a-z0-9_]/g,""),p=$("aPas").value.trim(),nk=$("aNick").value.trim();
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
  let l=$("aLog").value.trim().toLowerCase().replace(/[^a-z0-9_]/g,""),p=$("aPas").value.trim(),nk=$("aNick").value.trim(),age=Number($("aAge").value||0);
  if(age<7||age>17)return toast("Возраст должен быть строго от 7 до 17 лет!");
  await createAcc(l,p,nk,age,ageToCls(age),$("aLet").value||"А","student");
}
async function createAcc(l,p,d,age,cls_num,cls_let,role){
  let u={l,p,d,role,age,cls_num,cls_let,tay:role==="director"?99999:500,inv:[],bot_uses:[],note:"{}",writing:false,on:srvNow()};
  let r=await sb("sch_users","POST",u);
  if(!r)return toast("Ошибка регистрации");
  uL=l;localStorage.setItem("ts_ul",l);bootSchool();
}
const SB_URL="https://supabase.co";
const SB_KEY="sb_publishable_xVz4crCzvH0vEXHH9YW_vg_5UTHQgjr";
const $=id=>document.getElementById(id);
const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const isDir=l=>String(l||"").toLowerCase()==="developer";
const TEACHERS=["Мария Сергеевна","Братков Иван","Елена Викторовна","Соколов Алексей","Ольга Николаевна","Волкова Анна","Дмитрий Андреевич","Морозова Светлана","Кирилл Павлович","Лебедева Татьяна"];
const rndTeacher=()=>TEACHERS[Math.floor(Math.random()*TEACHERS.length)];

let authM=0,curTab=0,selQtr=1,uL=localStorage.getItem("ts_ul")||"";
let dbU={},grades=[],hws=[],news=[],cfg={qStart:0,shopOpen:true,shopFrom:10,shopTo:20,minAvg:3.8,rew:{5:120,4:70,3:20,2:-50,1:-100},lunch:"12:30–13:10 • Борщ, пюре с котлетой, компот",pendingQueue:[]};
let _srvOff=0,srvNow=()=>Date.now()+_srvOff,botSess=null,_schSubTab=0,_chatRoom="class",_readChatCnt=Number(localStorage.getItem("ts_rcnt")||0),_tmpImg="";

function toast(t){let e=$("toast");e.textContent=t;e.style.top="14px";clearTimeout(e._t);e._t=setTimeout(()=>e.style.top="-70px",2600);}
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

const Q_DAYS=[7,7,14,7,14,7,7];
function getCurQtr(){
  let st=Number(cfg.qStart||0);if(!st)return 1;
  let days=Math.floor((srvNow()-st)/86400000),acc=0;
  for(let i=0;i<7;i++){acc+=Q_DAYS[i];if(days<acc)return i+1;}
  return 7;
}
function getSubjs(clsNum){
  let n=Number(clsNum||1);
  if(n<=4)return ["Математика","Русский язык","Литературное чтение","Окружающий мир","Английский язык","Музыка","Технология","ИЗО","Физкультура"];
  if(n<=6)return ["Математика","Русский язык","Литература","История","Биология","География","Английский язык","Музыка","Технология","ИЗО","Физкультура"];
  if(n<=8)return ["Алгебра","Геометрия","Физика","Информатика","Русский язык","Литература","История","Обществознание","Биология","География","Английский язык","ОБЖ","Технология","Физкультура"];
  return ["Алгебра","Геометрия","Физика","Химия","Информатика","Русский язык","Литература","История","Обществознание","Биология","География","Английский язык","ОБЖ","Астрономия","Экономика","Черчение","Физкультура"];
}
const ageToCls=age=>Math.min(11,Math.max(7,Math.min(17,Number(age||7)))-6);

function setAM(m){authM=m;$("aTab0").classList.toggle("a",m===0);$("aTab1").classList.toggle("a",m===1);$("aNick").style.display=m===1?"block":"none";$("regStep1").style.display="block";$("regStep2").style.display="none";}
function previewAutoCls(){let a=Number($("aAge").value||7),c=ageToCls(a),lt=$("aLet").value||"А";$("autoClsPrev").textContent="Автоматически: "+c+lt+" класс";}

async function doAuthStep(){
  let l=$("aLog").value.trim().toLowerCase().replace(/[^a-z0-9_]/g,""),p=$("aPas").value.trim(),nk=$("aNick").value.trim();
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
  let l=$("aLog").value.trim().toLowerCase().replace(/[^a-z0-9_]/g,""),p=$("aPas").value.trim(),nk=$("aNick").value.trim(),age=Number($("aAge").value||0);
  if(age<7||age>17)return toast("Возраст должен быть строго от 7 до 17 лет!");
  await createAcc(l,p,nk,age,ageToCls(age),$("aLet").value||"А","student");
}
async function createAcc(l,p,d,age,cls_num,cls_let,role){
  let u={l,p,d,role,age,cls_num,cls_let,tay:role==="director"?99999:500,inv:[],bot_uses:[],note:"{}",writing:false,on:srvNow()};
  let r=await sb("sch_users","POST",u);
  if(!r)return toast("Ошибка регистрации");
  uL=l;localStorage.setItem("ts_ul",l);bootSchool();
}
async function bootSchool(){
  $("authScr").style.display="none";$("appScr").style.display="flex";
  await syncSchool();selQtr=getCurQtr()||1;goTab(0);
  if(!window._sLoop){
    window._sLoop=setInterval(syncSchool,4000);
    setInterval(()=>{if(uL)sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{on:srvNow()});},20000);
  }
}

async function syncSchool(){
  if(!uL)return;
  let [us,gr,hw,nw,cf]=await Promise.all([
    sb("sch_users?select=*"),sb("sch_grades?order=created_at.desc&limit=500"),
    sb("sch_hw?order=created_at.desc&limit=150"),sb("sch_news?order=created_at.desc&limit=100"),
    sb("sch_cfg?id=eq.main")
  ]);
  if(Array.isArray(us)){dbU={};us.forEach(x=>dbU[x.l]=x);if(!dbU[uL]){localStorage.clear();location.reload();return;}}
  if(Array.isArray(gr))grades=gr;
  if(Array.isArray(hw))hws=hw;
  if(Array.isArray(nw))news=nw;
  if(Array.isArray(cf)&&cf[0]&&cf[0].data)cfg=Object.assign(cfg,cf[0].data);
  else if(Array.isArray(cf)&&!cf.length){cfg.qStart=srvNow();await sb("sch_cfg","POST",{id:"main",data:cfg});}

  let me=dbU[uL];
  if(me&&me.role==="expelled"){
    let rsn=me.note||"Нарушение устава школы";localStorage.clear();
    $("appScr").innerHTML='<div class="auth"><div class="logo">🚫</div><h2>Вы отчислены из школы</h2><p class="isub" style="margin-top:8px;color:#ff8a80">Причина: <b>'+esc(rsn)+'</b></p><button class="btn" style="margin-top:16px" onclick="location.reload()">На экран входа</button></div>';
    return;
  }
  await processPendingQueue();
  await checkOverdueHw();
  if(curTab===0)renderDiary();
  else if(curTab===2)renderSchool();
}

async function processPendingQueue(){
  let q=Array.isArray(cfg.pendingQueue)?cfg.pendingQueue:[],now=srvNow();
  if(!q.length)return;
  let due=q.filter(x=>now>=Number(x.readyAt||0));
  if(!due.length)return;
  cfg.pendingQueue=q.filter(x=>now<Number(x.readyAt||0));
  await sb("sch_cfg?id=eq.main","PATCH",{data:cfg});
  for(let item of due){
    if(item.kind==="hw"){
      await sb("sch_hw","POST",{id:item.id,cls:item.cls,subj:item.subj,title:item.title,descr:item.descr,done_by:[],created_at:now});
      if(item.u_l===uL)toast("📚 Появилось новое ДЗ по предмету «"+item.subj+"»!");
    }else if(item.kind==="grade"){
      let u=dbU[item.u_l]||{},val=String(item.val);
      if((val==="2"||val==="1")&&Array.isArray(u.inv)&&u.inv.includes("anti2")){
        val="3";let inv=u.inv.filter(x=>x!=="anti2");
        await sb("sch_users?l=eq."+encodeURIComponent(item.u_l),"PATCH",{inv});
      }
      let rsn=(val==="5"||val==="4")?item.tName:(item.tName+" • "+(item.rsn||"Ошибки на уроке"));
      await sb("sch_grades","POST",{id:item.id,u_l:item.u_l,subj:item.subj,val,weight:Number(item.w||1),tp:item.mode,qtr:Number(item.qtr||1),by_who:rsn,created_at:now});
      let delta=Number((cfg.rew&&cfg.rew[val])||0);
      if(u.l)await sb("sch_users?l=eq."+encodeURIComponent(item.u_l),"PATCH",{tay:Math.max(0,Number(u.tay||0)+delta)});
      if(item.u_l===uL)toast("📓 Оценка "+val+" по предмету «"+item.subj+"» выставлена в дневник!");
    }
  }
}

async function checkOverdueHw(){
  let me=dbU[uL];if(!me||me.role!=="student")return;
  let myCls=String(me.cls_num)+String(me.cls_let),now=srvNow(),qtr=selQtr||getCurQtr()||1;
  let overdue=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&!(w.done_by||[]).includes(uL)&&!(w.done_by||[]).includes("FAIL_"+uL)&&(now-Number(w.created_at||0)>5*86400000));
  for(let w of overdue){
    let marker="OVERDUE_"+w.id;
    if(grades.some(g=>g.u_l===uL&&g.tp===marker))continue;
    await sb("sch_grades","POST",{id:"G_"+now+"_"+Math.floor(Math.random()*999),u_l:uL,subj:w.subj,val:"2",weight:1,tp:marker,qtr:Number(qtr),by_who:"Система • Не сдано ДЗ (просрочка > 5 дней)",created_at:now});
    let arr=(w.done_by||[]).concat(["FAIL_"+uL]);
    await sb("sch_hw?id=eq."+encodeURIComponent(w.id),"PATCH",{done_by:arr});
  }
}

async function postAutoNews(title,body){
  let now=srvNow();
  await sb("sch_news","POST",{id:"N_"+now+"_"+Math.floor(Math.random()*99),title,body,auto_tp:true,created_at:now});
}

function getStreakInfo(u){
  let stk=Number(localStorage.getItem("ts_stk_val_"+u)||0);
  return {stk,disc:Math.min(30,stk*2)};
}
function addLessonToStreak(u){
  let day=new Date(srvNow()).toISOString().slice(0,10);
  let savedDay=localStorage.getItem("ts_stk_day_"+u)||"";
  let cnt=savedDay===day?Number(localStorage.getItem("ts_stk_cnt_"+u)||0):0;
  cnt++;localStorage.setItem("ts_stk_day_"+u,day);localStorage.setItem("ts_stk_cnt_"+u,String(cnt));
  if(cnt===2){
    let stk=Number(localStorage.getItem("ts_stk_val_"+u)||0)+1;
    localStorage.setItem("ts_stk_val_"+u,String(stk));return stk;
  }
  return Number(localStorage.getItem("ts_stk_val_"+u)||0);
}
const BANK={
  "Математика":[{t:"Сложение и вычитание",c:"48 + 37 = 85; 92 - 36 = 56",q:"Сколько будет 57 + 28?",a:"85",hw:"Решить примеры: 44+39, 81-27, 65+18"},{t:"Умножение и деление",c:"7 × 8 = 56; 72 : 9 = 8",q:"Чему равно 8 × 9?",a:"72",hw:"Повторить таблицу умножения на 7, 8 и 9"}],
  "Алгебра":[{t:"Линейные уравнения",c:"3x - 6 = 15 => 3x = 21 => x = 7",q:"Решите уравнение: 4x + 2 = 18",a:"4",hw:"Решить 3 линейных уравнения из параграфа"},{t:"Квадратные уравнения",c:"x² - 9 = 0 => x1 = 3, x2 = -3",q:"Положительный корень уравнения x² - 16 = 0?",a:"4",hw:"Найти корни уравнений через дискриминант"}],
  "Геометрия":[{t:"Сумма углов треугольника",c:"Сумма всех углов любого треугольника равна 180°.",q:"Чему равна сумма углов треугольника? (число)",a:"180",hw:"Начертить треугольник и измерить все его углы"}],
  "Русский язык":[{t:"Жи-Ши, Ча-Ща",c:"Сочетания жи-ши пиши с буквой И: машина, шишка.",q:"Какая буква пишется после Ш в слове 'маш_на'?",a:"и",hw:"Выписать 10 слов на правило жи-ши, ча-ща"},{t:"Безударная гласная",c:"В_да -> воды (проверочное слово), пишем О.",q:"Проверочное слово для слова 'л_са'?",a:"лес",hw:"Подобрать проверочные слова к 8 словам"}],
  "Литература":[{t:"Сказки А.С. Пушкина",c:"А.С. Пушкин написал «Сказку о рыбаке и рыбке».",q:"Кто написал «Сказку о рыбаке и рыбке»?",a:"пушкин",hw:"Выучить наизусть отрывок из сказки Пушкина"}],
  "История":[{t:"Крещение Руси (988 год)",c:"В 988 году князь Владимир крестил Русь.",q:"В каком году произошло Крещение Руси?",a:"988",hw:"Прочитать параграф о Древней Руси"},{t:"Отечественная война 1812",c:"Бородинское сражение произошло в 1812 году.",q:"В каком году была война с Наполеоном?",a:"1812",hw:"Подготовить сообщение о Бородинском сражении"}],
  "Биология":[{t:"Фотосинтез растений",c:"Фотосинтез — питание растений на свету в хлоропластах.",q:"Как называется питание растений на свету?",a:"фотосинтез",hw:"Зарисовать строение растительной клетки"}],
  "География":[{t:"Самое глубокое озеро",c:"Байкал — самое глубокое озеро планеты (1642 м).",q:"Как называется самое глубокое озеро мира?",a:"байкал",hw:"Отметить Байкал на контурной карте"}],
  "Физика":[{t:"Скорость, время и путь",c:"S = v × t; при v = 60 км/ч и t = 2 ч путь S = 120 км.",q:"Найдите путь S, если v = 40 км/ч, t = 3 ч",a:"120",hw:"Решить 3 задачи на расчёт пути и скорости"}],
  "Химия":[{t:"Формулы веществ",c:"Формула воды — H2O, поваренной соли — NaCl.",q:"Напишите формулу воды (латиницей)",a:"h2o",hw:"Выучить символы первых 10 элементов таблицы Менделеева"}],
  "Информатика":[{t:"Двоичная система",c:"Число 5 в двоичной системе записывается как 101.",q:"Переведите число 5 в двоичную систему",a:"101",hw:"Перевести числа 8 и 12 в двоичную систему"}],
  "Английский язык":[{t:"Школьная лексика",c:"«Школа» — school, «Книга» — book, «Учитель» — teacher.",q:"Переведите слово «Школа» на английский",a:"school",hw:"Выучить 10 английских слов по теме Школа"}],
  "Музыка":[{t:"Нотный звукоряд",c:"В музыкальной гамме 7 нот: до, ре, ми, фа, соль, ля, си.",q:"Сколько основных нот в гамме? (число)",a:"7",hw:"Нарисовать скрипичный ключ и 7 нот"}],
  "ОБЖ":[{t:"Экстренные службы",c:"Единый номер вызова экстренных служб — 112.",q:"Напишите единый номер экстренных служб (3 цифры)",a:"112",hw:"Повторить правила пожарной безопасности"}],
  "Технология":[{t:"Измерения в мм",c:"В 1 сантиметре ровно 10 миллиметров.",q:"Сколько миллиметров в одном сантиметре?",a:"10",hw:"Сделать чертёж развёртки куба"}],
  "Черчение":[{t:"Масштаб чертежа",c:"Масштаб 1:1 означает натуральную величину.",q:"Напишите масштаб натуральной величины (1:1)",a:"1:1",hw:"Начертить квадрат 40×40 мм в масштабе 1:1"}],
  "Астрономия":[{t:"Солнечная система",c:"Юпитер — самая большая планета Солнечной системы.",q:"Как называется самая большая планета системы?",a:"юпитер",hw:"Выписать все 8 планет по порядку от Солнца"}],
  "Экономика":[{t:"Доходы и прибыль",c:"Прибыль равна разнице между доходами и расходами.",q:"Разница между доходами и расходами? (одно слово)",a:"прибыль",hw:"Составить личный бюджет на неделю"}],
  "ИЗО":[{t:"Основные цвета",c:"Три основных цвета: красный, жёлтый и синий.",q:"Сколько основных цветов в живописи? (число)",a:"3",hw:"Нарисовать пейзаж в тёплых тонах"}],
  "Физкультура":[{t:"Олимпийские игры",c:"Олимпийские игры проводятся раз в 4 года.",q:"Раз в сколько лет проводятся Олимпийские игры?",a:"4",hw:"Сделать утреннюю зарядку 10 минут"}]
};
BANK["Окружающий мир"]=BANK["Биология"];BANK["Литературное чтение"]=BANK["Литература"];BANK["Обществознание"]=BANK["История"];
function pickTopic(subj){let a=BANK[subj]||BANK["Математика"];return a[Math.floor(Math.random()*a.length)];}

function calcAvg(uLogin,qtr=null,subj=null){
  let list=grades.filter(g=>g.u_l===uLogin&&["1","2","3","4","5"].includes(String(g.val))&&(qtr===null||Number(g.qtr)===Number(qtr))&&(!subj||g.subj===subj));
  if(!list.length)return 0;
  let sum=0,wSum=0;list.forEach(g=>{let w=Number(g.weight||1);sum+=Number(g.val)*w;wSum+=w;});
  return wSum?(sum/wSum):0;
}
function gCell(g){
  let v=String(g.val),cls=["1","2","3","4","5"].includes(v)?"g"+v:"gn",w=Number(g.weight||1);
  let dt=new Date(Number(g.created_at||srvNow())).toLocaleDateString("ru-RU",{day:"2-digit",month:"2-digit"});
  return '<div class="gcell"><span class="gdt">'+dt+'</span><span class="'+cls+'">'+esc(v)+(w>1?'<sup style="font-size:8px">×'+w+'</sup>':'')+'</span></div>';
}

function goTab(t){
  curTab=t;for(let i=0;i<5;i++)$("nav"+i).classList.toggle("a",i===t);
  if(t===0)renderDiary();else if(t===1)renderLessons();else if(t===2)renderSchool();else if(t===3)renderShop();else if(t===4)renderProfile();
}

function renderDiary(){
  let me=dbU[uL]||{},curQ=getCurQtr()||1,myCls=String(me.cls_num)+String(me.cls_let),now=srvNow();
  $("hdrTitle").innerHTML='📓 Дневник <span class="pill">'+esc(myCls)+'</span>';
  $("hdrRight").innerHTML='<button class="t" style="padding:5px 9px;font-size:12px" onclick="openNotebooks()">📓 Тетради</button><span class="pill">💰 '+Number(me.tay||0)+'</span>';

  let qTabs='<div style="display:flex;gap:5px;overflow-x:auto;padding-bottom:6px;margin-bottom:8px">';
  for(let q=1;q<=7;q++){let dur=(q===3||q===5)?"2 нед.":"1 нед.";qTabs+='<button class="t'+(selQtr===q?' a':'')+'" style="flex:none;padding:6px 10px;font-size:12px" onclick="selQtr='+q+';renderDiary()">'+q+' четв. ('+dur+')'+(q===curQ?' •':'')+'</button>';}
  qTabs+='</div>';

  let avgAll=calcAvg(uL,selQtr),qGrades=grades.filter(g=>g.u_l===uL&&Number(g.qtr)===Number(selQtr));
  let debts=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&!(w.done_by||[]).includes(uL)&&!(w.done_by||[]).includes("FAIL_"+uL)&&(now-Number(w.created_at||0)>86400000)).length;
  let h=qTabs+'<div class="box" style="display:flex;justify-content:space-between;align-items:center"><div><div class="isub">Балл ('+selQtr+' четв.) • Оценок: <b>'+qGrades.length+' шт.</b> • Долгов ДЗ: <b style="color:'+(debts?'var(--bad)':'var(--ok)')+'">'+debts+'</b></div><b style="font-size:20px">'+(avgAll?avgAll.toFixed(2):"—")+'</b></div><div style="text-align:right"><div class="isub">Итог четверти</div><b style="font-size:18px;color:var(--acc)">'+(avgAll?Math.round(avgAll):"—")+'</b></div></div>';

  let remarks=news.filter(n=>String(n.id).startsWith("REM_"+uL+"_"));
  if(remarks.length){
    h+='<div class="lbl">📋 Замечания и похвала</div>';
    remarks.slice(0,5).forEach(r=>h+='<div class="box" style="padding:8px;border-color:'+(r.auto_tp?'var(--ok)':'var(--bad)')+'"><b>'+esc(r.title)+'</b><div class="isub" style="color:var(--txt);margin-top:2px">'+esc(r.body)+'</div></div>');
  }

  h+='<div class="lbl">Предметы (оценки в ряд по датам • нажмите на предмет)</div>';
  getSubjs(me.cls_num).forEach(s=>{
    let sg=qGrades.filter(g=>g.subj===s).slice().reverse(),savg=calcAvg(uL,selQtr,s);
    let sDebt=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&w.subj===s&&!(w.done_by||[]).includes(uL)&&!(w.done_by||[]).includes("FAIL_"+uL)&&(now-Number(w.created_at||0)>86400000)).length;
    let sAct=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&w.subj===s&&!(w.done_by||[]).includes(uL)&&!(w.done_by||[]).includes("FAIL_"+uL)&&(now-Number(w.created_at||0)<=86400000)).length;
    let row=sg.length?('<div class="grow">'+sg.map(g=>gCell(g)).join("")+'</div>'):'<span class="isub">Нет оценок</span>';
    let tag=sDebt?' <span style="color:var(--bad);font-size:11px">⚠️ Долг ДЗ ('+sDebt+')</span>':sAct?' <span style="color:var(--acc);font-size:11px">📚 ДЗ ('+sAct+')</span>':'';
    h+='<div class="box" style="padding:10px;cursor:pointer" onclick="openSubjCard(\''+esc(s)+'\')"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><b>'+esc(s)+tag+'</b><span class="pill">'+(savg?savg.toFixed(2):"—")+'</span></div>'+row+'</div>';
  });
  $("mainView").innerHTML=h;
}
function splitImg(txt){let s=String(txt||""),i=s.indexOf("|||IMG:");return i<0?{t:s,img:""}:{t:s.slice(0,i),img:s.slice(i+7)};}

function openSubjCard(subj){
  let me=dbU[uL]||{},myCls=String(me.cls_num)+String(me.cls_let),now=srvNow();
  let sg=grades.filter(g=>g.u_l===uL&&Number(g.qtr)===Number(selQtr)&&g.subj===subj).slice().reverse();
  let savg=calcAvg(uL,selQtr,subj),shw=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&w.subj===subj).slice(0,10);

  let h='<h3>📘 '+esc(subj)+'</h3><p class="isub" style="margin:4px 0 8px">Средний балл по предмету: <b>'+(savg?savg.toFixed(2):"—")+'</b></p>';
  h+='<div class="lbl">📊 Оценки в ряд по датам</div>';
  if(sg.length)h+='<div class="grow" style="margin-bottom:8px">'+sg.map(g=>gCell(g)).join("")+'</div>';
  else h+='<div class="box"><span class="isub">Оценок пока нет</span></div>';

  sg.forEach(g=>{
    let v=String(g.val),raw=String(g.by_who||"Учитель"),parts=raw.split("•");
    let teacher=parts[0].trim()==="ИИ-учитель"?rndTeacher():parts[0].trim();
    let rsn=parts[1]?parts[1].trim():(v==="2"||v==="1"?"Нарушение дисциплины на уроке":v==="3"?"Неполный ответ на уроке":"");
    let work=String(g.tp||"").startsWith("OVERDUE_")?"Просрочка ДЗ":g.tp;
    let gDate=new Date(Number(g.created_at||now)).toLocaleDateString("ru-RU",{day:"numeric",month:"short"});
    h+='<div class="box" style="padding:8px"><div><b>'+esc(v)+'</b> ('+esc(work)+' • вес ×'+Number(g.weight||1)+') • <span class="isub" style="display:inline">'+gDate+'</span></div>';
    h+='<div class="isub" style="color:var(--txt);margin-top:2px">👨‍🏫 Вёл урок: <b>'+esc(teacher)+'</b></div>';
    if(!["5","4"].includes(v)&&rsn)h+='<div class="isub" style="color:#ff8a80;margin-top:2px">Причина: '+esc(rsn)+'</div>';
    h+='</div>';
  });

  h+='<div class="lbl">📚 Домашние задания (до 10 последних)</div>';
  if(!shw.length)h+='<div class="box"><span class="isub">ДЗ нет</span></div>';
  shw.forEach(w=>{
    let done=(w.done_by||[]).includes(uL),failed=(w.done_by||[]).includes("FAIL_"+uL),age=now-Number(w.created_at||0);
    let dt=new Date(Number(w.created_at||now)).toLocaleDateString("ru-RU",{day:"numeric",month:"short"}),sp=splitImg(w.descr);
    let isDebt=!done&&!failed&&(age>86400000);
    h+='<div class="box" style="border-color:'+(done?'var(--ok)':failed||isDebt?'var(--bad)':'var(--acc)')+'"><div style="display:flex;justify-content:space-between;align-items:center"><b>'+esc(w.title)+' <span class="isub" style="display:inline">('+dt+')</span></b>';
    if(failed)h+='<span style="color:var(--bad);font-size:11px;font-weight:700">❌ Просрочено (2)</span>';
    else h+='<button class="t" style="flex:none;padding:4px 8px;font-size:11px;'+(done?'color:var(--ok);border-color:var(--ok)':'')+'" onclick="openSubmitHw(\''+w.id+'\',\''+esc(subj)+'\')">'+(done?'✅ Сдано':isDebt?'⚠️ Долг ДЗ':'Сдать ДЗ')+'</button>';
    h+='</div>'+(sp.t?'<p class="isub" style="margin-top:4px;color:var(--txt)">'+esc(sp.t)+'</p>':'')+(sp.img?'<img src="'+sp.img+'" style="max-width:100%;border-radius:8px;margin-top:6px">':'');
    if(!done&&!failed&&age<=86400000)h+='<div class="isub" style="margin-top:4px;color:var(--acc)">⏳ На выполнение: ~'+Math.max(1,Math.ceil((86400000-age)/3600000))+' ч.</div>';
    h+='</div>';
  });
  h+='<button class="t" style="width:100%;margin-top:8px" onclick="closeModal(\'mainMod\')">Закрыть</button>';
  $("modBody").innerHTML=h;openModal("mainMod");
}

function getBooksObj(u){try{return JSON.parse(u.note||"{}");}catch(e){return {};}}
function openSubmitHw(hwId,subj){
  let w=hws.find(x=>x.id===hwId);if(!w)return;
  let sp=splitImg(w.descr);
  let h='<h3>📝 Сдача ДЗ: '+esc(subj)+'</h3><div class="box"><b>'+esc(w.title)+'</b><p class="isub" style="margin-top:5px;color:var(--txt)">'+esc(sp.t)+'</p></div>';
  h+='<textarea id="hwAnsTxt" rows="3" placeholder="Напишите решение или ответ..."></textarea><button class="btn" style="margin-bottom:6px" onclick="confirmSubmitHw(\''+hwId+'\',\''+esc(subj)+'\')">✅ Отправить учителю</button><button class="t" style="width:100%" onclick="openSubjCard(\''+esc(subj)+'\')">Назад</button>';
  $("modBody").innerHTML=h;
}
async function confirmSubmitHw(hwId,subj){
  let ans=($("hwAnsTxt")?.value||"").trim();if(ans.length<2)return toast("Напишите ответ на ДЗ!");
  let w=hws.find(x=>x.id===hwId);if(!w)return;
  let arr=(w.done_by||[]).filter(x=>x!==uL&&x!=="CHK_"+uL).concat([uL]);
  await sb("sch_hw?id=eq."+encodeURIComponent(hwId),"PATCH",{done_by:arr});
  let me=dbU[uL]||{},books=getBooksObj(me);if(!books[subj])books[subj]=[];
  books[subj].push({dt:"ДЗ ("+new Date(srvNow()).toLocaleDateString("ru-RU")+")",t:w.title+" → Ответ: "+ans});
  await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{note:JSON.stringify(books)});
  toast("✅ ДЗ отправлено учителю на проверку!");await syncSchool();openSubjCard(subj);
}

function renderLessons(){
  let me=dbU[uL]||{};
  $("hdrTitle").textContent="🎓 Уроки и Классы";$("hdrRight").innerHTML='<span class="pill">'+esc(me.cls_num+me.cls_let)+'</span>';
  if(botSess){paintBotLesson();return;}
  let now=srvNow(),uses=(me.bot_uses||[]).filter(t=>now-Number(t)<25*3600000),left=Math.max(0,2-uses.length);
  let h='<div class="box"><h3>🤖 Урок с ИИ-учителем</h3><p class="isub" style="margin:4px 0 8px">Длительность: <b>7–11 мин</b> • Доступно уроков за 25 ч: <b>'+left+' из 2</b></p><button class="btn" onclick="startBotLesson()">🚀 Начать урок с ботом</button></div>';
  let live=cfg.liveLesson;
  if(live&&live.cls===(me.cls_num+me.cls_let)){
    h+='<div class="box" style="border-color:var(--ok)"><h3>🔴 Идёт живой урок: '+esc(live.subj)+'</h3><p class="isub" style="margin:4px 0 8px">Учитель: <b>'+esc(live.by)+'</b></p><button class="btn" style="background:var(--ok)" onclick="openLiveStudent()">Войти в класс на урок</button></div>';
  }
  if(["director","vice","teacher"].includes(me.role)||isDir(uL)){
    h+='<div class="box" style="border-color:var(--acc)"><h3>👨‍🏫 Пульт Учителя / Директора</h3><p class="isub" style="margin:4px 0 8px">Живые уроки без лимита, живой монитор тетрадей и выставление оценок</p><button class="btn" onclick="openTeacherDesk()">Открыть пульт учителя</button></div>';
  }
  $("mainView").innerHTML=h;
}

async function startBotLesson(){
  let me=dbU[uL]||{},now=srvNow(),myCls=String(me.cls_num)+String(me.cls_let);
  let uses=(me.bot_uses||[]).filter(t=>now-Number(t)<25*3600000);
  if(uses.length>=2&&!isDir(uL))return toast("⏳ Лимит: 2 урока у бота в 25 часов исчерпан!");
  uses.push(now);await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{bot_uses:uses});
  let subjs=getSubjs(me.cls_num),subj=subjs[Math.floor(Math.random()*subjs.length)],top=pickTopic(subj),tName=rndTeacher();
  let subjCount=grades.filter(g=>g.u_l===uL&&g.subj===subj).length,need=2+Math.floor(Math.random()*3);
  let mode="Урок",w=1.0,roll=Math.random();
  if(subjCount>=need){if(roll<0.18){mode="Контрольная работа";w=2.0;}else if(roll<0.68){mode="Самостоятельная работа";w=1.5;}}
  let canPeek=(mode==="Урок")||(Math.random()<0.4),waitSec=40+Math.floor(Math.random()*20),durSec=(7+Math.floor(Math.random()*5))*60;
  let mates=Object.values(dbU).filter(u=>u&&u.role==="student"&&u.l!==uL&&(u.cls_num+u.cls_let)===myCls);
  botSess={subj,tName,top,mode,w,canPeek,subjCount,endAt:now+durSec*1000,waitEnd:mates.length?now+waitSec*1000:0,checkedMates:!mates.length,copied:false,answered:false,warns:0,lastAct:now,hwGiven:false,
    log:["👨‍🏫 Вёл урок: "+tName+" • Предмет: "+subj+" ("+mode+", вес ×"+w+")","📖 Тема: «"+top.t+"». "+(!canPeek?"🚫 Смотреть в тетрадь запрещено!":"✅ Можно заглянуть в тетрадь."),"✍️ Запишите в тетрадь: "+top.c]};
  if(mates.length)botSess.log.push("⏳ Ждём одноклассников ("+waitSec+" сек.), иначе им поставят Н!");
  clearInterval(window._botTick);window._botTick=setInterval(tickBotLesson,1000);paintBotLesson();
}

function tickBotLesson(){
  if(!botSess){clearInterval(window._botTick);return;}
  let now=srvNow(),left=Math.max(0,Math.floor((botSess.endAt-now)/1000));
  let el=$("botTimer");if(el)el.textContent=String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0");
  if(!botSess.checkedMates&&botSess.waitEnd&&now>=botSess.waitEnd){
    botSess.checkedMates=true;
    let me=dbU[uL]||{},myCls=String(me.cls_num)+String(me.cls_let),qtr=selQtr||getCurQtr()||1;
    let mates=Object.values(dbU).filter(u=>u&&u.role==="student"&&u.l!==uL&&(u.cls_num+u.cls_let)===myCls&&(now-Number(u.on||0)>50000));
    mates.forEach(m=>sb("sch_grades","POST",{id:"G_"+now+"_"+m.l,u_l:m.l,subj:botSess.subj,val:"Н",weight:1,tp:"Урок",qtr:Number(qtr),by_who:botSess.tName+" • Отсутствовал на уроке",created_at:now}));
    if(mates.length){botSess.log.push("📋 Перекличка окончена: отсутствующим поставлено Н.");paintBotLesson();}
  }
  if(left<=59&&!botSess.hwGiven){
    botSess.hwGiven=true;
    if(botSess.subjCount>=1){
      let me=dbU[uL]||{},cls=String(me.cls_num)+String(me.cls_let);
      botSess.log.push("📚 Домашнее задание задано — появится в дневнике через 2 минуты!");
      let q=Array.isArray(cfg.pendingQueue)?cfg.pendingQueue:[];
      q.push({kind:"hw",id:"HW_"+now,u_l:uL,cls,subj:botSess.subj,title:botSess.tName+": "+botSess.top.t,descr:botSess.top.hw,readyAt:now+120000});
      cfg.pendingQueue=q;sb("sch_cfg?id=eq.main","PATCH",{data:cfg});paintBotLesson();
    }
  }
  if(!botSess.copied&&now-botSess.lastAct>45000){
    botSess.lastAct=now;botSess.warns++;
    if(botSess.warns<=3){botSess.log.push("⚠️ Предупреждение "+botSess.warns+"/3: @"+uL+", почему не пишем в тетрадь?!");paintBotLesson();}
    else{finishBotLesson("2","Бездействие на уроке");return;}
  }
  if(left<=0)finishBotLesson(botSess.answered?"5":null,"Не выполнен опрос на уроке");
}

function paintBotLesson(){
  if(!botSess)return;
  let me=dbU[uL]||{},inv=Array.isArray(me.inv)?me.inv:[];
  let h='<div class="box" style="border-color:var(--acc)"><div style="display:flex;justify-content:space-between"><b>👨‍🏫 '+esc(botSess.subj)+' • '+esc(botSess.mode)+'</b><span class="pill" id="botTimer">--:--</span></div>';
  h+='<div style="max-height:175px;overflow-y:auto;margin:8px 0;font-size:13px;line-height:1.4">'+botSess.log.map(x=>'<div style="margin-bottom:5px">'+esc(x)+'</div>').join("")+'</div></div>';
  if(!botSess.copied)h+='<div class="box"><div class="lbl" style="margin-top:0">📓 Тетрадь (оценка за тетрадь не ставится)</div><textarea id="botNoteIn" rows="2" placeholder="Пишите сюда..." oninput="if(botSess)botSess.lastAct=srvNow()"></textarea><button class="btn" onclick="checkBotNote()">✍️ Записать в тетрадь</button></div>';
  else if(!botSess.answered)h+='<div class="box"><div class="lbl" style="margin-top:0">❓ Задание на оценку: '+esc(botSess.top.q)+'</div><input id="botAnsIn" placeholder="Ваш ответ..."><div class="r"><button class="btn" onclick="checkBotAns()">Ответить</button>'+(botSess.canPeek?'<button class="t" style="flex:none" onclick="openNotebooks()">📓 Тетрадь</button>':'')+(inv.includes("cheat")?'<button class="t" style="flex:none" onclick="useCheat()">📄 Шпаргалка</button>':'')+'</div></div>';
  h+='<div class="r">'+(inv.includes("paper")?'<button class="t" onclick="throwPaper()">🧻 Бумажка</button>':'')+'<button class="t" style="color:var(--bad)" onclick="finishBotLesson(\'2\',\'Сбежал с урока\')">Сбежать с урока (2)</button></div>';
  $("mainView").innerHTML=h;
}
async function checkBotNote(){
  let txt=($("botNoteIn")?.value||"").trim();if(txt.length<5)return toast("Слишком мало написано в тетради!");
  let me=dbU[uL]||{},books=getBooksObj(me);if(!books[botSess.subj])books[botSess.subj]=[];
  books[botSess.subj].push({dt:new Date(srvNow()).toLocaleDateString("ru-RU"),t:txt});
  await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{note:JSON.stringify(books)});
  botSess.copied=true;botSess.lastAct=srvNow();botSess.log.push("✅ Конспект сохранён в тетрадь! Теперь ответьте на вопрос.");paintBotLesson();
}
function useCheat(){toast("📄 Подсказка: "+botSess.top.a);}
async function throwPaper(){
  let me=dbU[uL]||{},inv=(me.inv||[]).filter(x=>x!=="paper");
  await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{inv});
  if(Math.random()<0.5){botSess.log.push("🧻 Класс рассмеялся, учитель не заметил (+50 Tay)!");await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{tay:Number(me.tay||0)+50});}
  else{botSess.log.push("💢 Учитель поймал вас с бумажкой! Вес оценки снижен.");botSess.w=1.0;}
  paintBotLesson();
}
function checkBotAns(){
  let ans=($("botAnsIn")?.value||"").trim().toLowerCase();if(!ans)return;
  botSess.answered=true;finishBotLesson(ans===String(botSess.top.a).toLowerCase()?"5":"3","Неправильный ответ на уроке");
}
async function finishBotLesson(val,rsn=""){
  let s=botSess;botSess=null;clearInterval(window._botTick);if(!s)return;
  let me=dbU[uL]||{},qtr=selQtr||getCurQtr()||1,myCls=String(me.cls_num)+String(me.cls_let),now=srvNow();
  let stk=addLessonToStreak(uL);
  if(s.mode==="Контрольная работа")await postAutoNews("Контрольная "+myCls,"В "+myCls+" классе прошла контрольная работа по предмету «"+s.subj+"»! Результаты скоро появятся в электронном дневнике!");
  if(!val){toast("🎓 Урок окончен! 🔥 Стрик: "+stk);await syncSchool();goTab(0);return;}
  let q=Array.isArray(cfg.pendingQueue)?cfg.pendingQueue:[];
  q.push({kind:"grade",id:"G_"+now+"_"+uL,u_l:uL,subj:s.subj,val,w:s.w,mode:s.mode,qtr:Number(qtr),tName:s.tName,rsn,readyAt:now+120000});
  cfg.pendingQueue=q;await sb("sch_cfg?id=eq.main","PATCH",{data:cfg});
  toast("⏳ "+s.tName+" забрал(а) работу (оценка через 2 мин на сервере) • 🔥 Стрик: "+stk);goTab(0);
}
function openTeacherDesk(){
  let clsOpts="",todayStr=new Date(srvNow()).toISOString().slice(0,10);
  for(let c=1;c<=11;c++)["А","Б","В","Г"].forEach(l=>clsOpts+='<option value="'+c+l+'">'+c+l+' класс</option>');
  let h='<h3>👨‍🏫 Пульт Учителя / Директора</h3><div class="box"><div class="lbl" style="margin-top:0">1. Класс и предмет</div><div class="r"><select id="tdCls" style="margin:0" onchange="updTdSubjs()">'+clsOpts+'</select><select id="tdSubj" style="margin:0"></select></div>';
  h+='<div class="lbl">2. Подсказки</div><div class="r"><button class="t" onclick="genTdHint(\'c\')">💡 Тема</button><button class="t" onclick="genTdHint(\'q\')">🧮 Пример</button><button class="t" onclick="genTdHint(\'hw\')">📚 ДЗ</button></div><textarea id="tdText" rows="3" placeholder="Текст урока..."></textarea><div class="r"><button class="btn" onclick="startLiveLesson()">🔴 Начать урок</button><button class="t" onclick="forceWriteAll()">✍️ Заставить писать</button></div></div>';
  h+='<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><div class="lbl" style="margin:0">3. Журнал, даты и замечания</div><button class="t" style="flex:none;padding:4px 9px;font-size:11px" onclick="syncSchool().then(paintTdStuds)">🔄 Обновить</button></div>';
  h+='<div class="r"><select id="tdVal" style="margin:0"><option value="5">5</option><option value="4">4</option><option value="3">3</option><option value="2">2</option><option value="1">1</option><option value="Н">Н</option><option value="П">П</option></select><select id="tdW" style="margin:0"><option value="1">Урок (×1)</option><option value="1.5">Самост. (×1.5)</option><option value="2">Контр. (×2)</option></select></div><input id="tdDate" type="date" value="'+todayStr+'"><div id="tdStuds"></div></div>';
  h+='<button class="t" style="width:100%" onclick="endLiveLesson()">⏹ Завершить живой урок</button>';
  $("mainView").innerHTML=h;updTdSubjs();
  clearInterval(window._tdLiveLoop);window._tdLiveLoop=setInterval(()=>{if($("tdStuds"))syncSchool().then(paintTdStuds);else clearInterval(window._tdLiveLoop);},2500);
}
function updTdSubjs(){let cls=$("tdCls")?.value||"1А";$("tdSubj").innerHTML=getSubjs(parseInt(cls)).map(s=>'<option value="'+s+'">'+s+'</option>').join("");paintTdStuds();}
function genTdHint(k){let top=pickTopic($("tdSubj").value);$("tdText").value=k==="c"?("Тема: "+top.t+"\nКонспект: "+top.c):k==="q"?("Задание: "+top.q):("ДЗ: "+top.hw);}
async function startLiveLesson(){let cls=$("tdCls").value,subj=$("tdSubj").value,txt=$("tdText").value.trim();cfg.liveLesson={cls,subj,by:(dbU[uL]&&dbU[uL].d)||uL,task:txt||"Слушаем объяснение учителя",force:false};await sb("sch_cfg?id=eq.main","PATCH",{data:cfg});toast("🔴 Урок запущен для "+cls);}
async function forceWriteAll(){let cls=$("tdCls").value,subj=$("tdSubj").value,txt=$("tdText").value.trim()||"Перепишите тему урока в тетрадь!";cfg.liveLesson={cls,subj,by:(dbU[uL]&&dbU[uL].d)||uL,task:txt,force:true};await sb("sch_cfg?id=eq.main","PATCH",{data:cfg});toast("✍️ Отправлено классу!");}
async function endLiveLesson(){let live=cfg.liveLesson,w=Number($("tdW")?.value||1);if(live&&(w===2||String(live.task||"").toLowerCase().includes("контрольн")))await postAutoNews("Контрольная "+live.cls,"В "+live.cls+" классе прошла контрольная работа по предмету «"+live.subj+"»! Результаты скоро появятся в электронном дневнике!");cfg.liveLesson=null;await sb("sch_cfg?id=eq.main","PATCH",{data:cfg});toast("🔔 Урок завершён");goTab(1);}
function paintTdStuds(){
  let cls=$("tdCls")?.value||"1А",subj=$("tdSubj")?.value||"",box=$("tdStuds");if(!box)return;
  let list=Object.values(dbU).filter(u=>u&&u.role==="student"&&(u.cls_num+u.cls_let)===cls);
  box.innerHTML=list.map(u=>{let books=getBooksObj(u),arr=books[subj]||[],lastRec=arr.length?arr[arr.length-1].t:"",st=u.writing?"✍️ пишет...":lastRec?"✅ сдал тетрадь":"💤 бездействует";return '<div class="item" style="flex-direction:column;align-items:stretch"><div style="display:flex;justify-content:space-between"><b>'+esc(u.d)+' <span class="isub" style="display:inline">('+st+')</span></b><div style="display:flex;gap:4px"><button class="t" style="padding:4px 7px;font-size:11px" onclick="giveRemark(\''+u.l+'\',0)">⚠️</button><button class="t" style="padding:4px 7px;font-size:11px" onclick="giveRemark(\''+u.l+'\',1)">🌟</button><button class="btn" style="width:auto;padding:4px 10px;font-size:12px" onclick="putGrade(\''+u.l+'\')">Оценка</button></div></div>'+(lastRec?'<div class="isub" style="margin-top:4px;color:var(--txt)">📓 '+esc(lastRec)+'</div>':'')+'</div>';}).join("")||'<div class="isub">В этом классе нет учеников</div>';
}
async function giveRemark(stLogin,isPraise){let txt=prompt(isPraise?"Текст похвалы:":"Текст замечания:");if(!txt)return;let myNick=(dbU[uL]&&dbU[uL].d)||uL,now=srvNow();await sb("sch_news","POST",{id:"REM_"+stLogin+"_"+now,title:(isPraise?"🌟 Похвала от ":"⚠️ Замечание от ")+myNick,body:txt,auto_tp:Boolean(isPraise),created_at:now});toast("Сохранено в дневник!");await syncSchool();}
async function putGrade(stLogin){let subj=$("tdSubj").value,val=$("tdVal").value,w=Number($("tdW").value||1),qtr=selQtr||getCurQtr()||1,tp=w===2?"Контрольная":w===1.5?"Самостоятельная":"Урок",dtVal=$("tdDate")?.value,ts=dtVal?Date.parse(dtVal+"T12:00:00"):srvNow(),myNick=(dbU[uL]&&dbU[uL].d)||uL,rsn=["3","2","1","Н","П"].includes(val)?(myNick+" • Выставлено учителем на уроке"):myNick;await sb("sch_grades","POST",{id:"G_"+srvNow()+"_"+Math.floor(Math.random()*99),u_l:stLogin,subj,val:String(val),weight:w,tp,qtr:Number(qtr),by_who:rsn,created_at:ts||srvNow()});let st=dbU[stLogin];if(st&&cfg.rew&&cfg.rew[val])await sb("sch_users?l=eq."+encodeURIComponent(stLogin),"PATCH",{tay:Math.max(0,Number(st.tay||0)+Number(cfg.rew[val]))});toast("✅ Выставлено: "+val);await syncSchool();paintTdStuds();}
function openLiveStudent(){let live=cfg.liveLesson;if(!live)return renderLessons();$("mainView").innerHTML='<div class="box" style="border-color:var(--ok)"><h3>🔴 Урок: '+esc(live.subj)+'</h3><p class="isub">Учитель: '+esc(live.by)+'</p><div class="box" style="margin-top:8px;background:var(--card)">'+esc(live.task)+'</div></div><div class="box"><div class="lbl" style="margin-top:0">📓 Ваша тетрадь</div><textarea id="stLiveNote" rows="3" placeholder="Пишите сюда..." oninput="sb(\'sch_users?l=eq.\'+encodeURIComponent(uL),\'PATCH\',{writing:true})"></textarea><button class="btn" onclick="saveLiveNote()">✍️ Записать в тетрадь</button></div><button class="t" style="width:100%" onclick="renderLessons()">Назад</button>';}
async function saveLiveNote(){let txt=$("stLiveNote").value.trim(),live=cfg.liveLesson;if(!txt||!live)return;let me=dbU[uL]||{},books=getBooksObj(me);if(!books[live.subj])books[live.subj]=[];books[live.subj].push({dt:new Date(srvNow()).toLocaleDateString("ru-RU"),t:txt});await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{note:JSON.stringify(books),writing:false});toast("✅ Записано в тетрадь!");}
function pickSchImg(inp,pid){let f=inp.files&&inp.files[0];if(!f)return;let rd=new FileReader();rd.onload=e=>{let im=new Image();im.onload=()=>{let c=document.createElement("canvas"),k=Math.min(1,500/Math.max(im.width,im.height));c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);_tmpImg=c.toDataURL("image/jpeg",0.7);if($(pid))$(pid).innerHTML='<img src="'+_tmpImg+'" style="max-width:100%;border-radius:8px;margin-top:6px">';};im.src=e.target.result;};rd.readAsDataURL(f);}
function renderSchool(){
  let me=dbU[uL]||{},isStaff=["director","vice","teacher"].includes(me.role)||isDir(uL),allChat=news.filter(n=>String(n.id).startsWith("CHAT_")),unr=Math.max(0,allChat.length-_readChatCnt);
  $("hdrTitle").textContent="🏫 Школа";$("hdrRight").innerHTML='<span class="pill">'+(getCurQtr()||1)+' четв.</span>';
  let h='<div class="r"><button class="t'+(_schSubTab===0?' a':'')+'" onclick="_schSubTab=0;renderSchool()">📰 Новости</button><button class="t'+(_schSubTab===3?' a':'')+'" onclick="_schSubTab=3;_readChatCnt='+allChat.length+';localStorage.setItem(\'ts_rcnt\',\''+allChat.length+'\');renderSchool()">💬 Чаты'+(unr?' ('+unr+')':'')+'</button><button class="t'+(_schSubTab===1?' a':'')+'" onclick="_schSubTab=1;renderSchool()">🍽 Обеды</button><button class="t'+(_schSubTab===2?' a':'')+'" onclick="_schSubTab=2;renderSchool()">🏆 Топ</button></div>';
  if(_schSubTab===3){
    h+='<div class="r"><button class="t'+(_chatRoom==="class"?' a':'')+'" onclick="_chatRoom=\'class\';renderSchool()">🏫 Классный чат</button><button class="t'+(_chatRoom==="stud"?' a':'')+'" onclick="_chatRoom=\'stud\';renderSchool()">🎒 Чат учеников</button></div><div class="box" style="max-height:260px;overflow-y:auto">';
    let msgs=allChat.filter(n=>String(n.id).startsWith("CHAT_"+_chatRoom+"_")).slice().reverse();
    msgs.forEach(m=>{let canDel=isStaff||m.title===me.d,dt=new Date(Number(m.created_at||srvNow())).toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"});h+='<div style="padding:6px 0;border-bottom:1px solid var(--brd)"><div style="display:flex;justify-content:space-between;font-size:12px"><b>'+esc(m.title)+' <span class="isub" style="display:inline">'+dt+'</span></b><div><span style="cursor:pointer;margin-right:8px" onclick="navigator.clipboard&&navigator.clipboard.writeText(\''+esc(m.body)+'\');toast(\'📋 Скопировано\')">📋</span>'+(canDel?'<span style="cursor:pointer;color:var(--bad)" onclick="sb(\'sch_news?id=eq.'+m.id+'\',\'DELETE\').then(()=>syncSchool())">🗑</span>':'')+'</div></div><div style="font-size:13px;margin-top:2px">'+esc(m.body)+'</div></div>';});
    if(!msgs.length)h+='<div class="isub" style="text-align:center">Сообщений пока нет</div>';
    $("mainView").innerHTML=h+'</div><div class="r"><input id="schChatIn" placeholder="Написать в чат..." style="margin:0"><button class="btn" style="width:auto" onclick="sendSchChat()">➤</button></div>';return;
  }
  if(_schSubTab===0){
    let feed=news.filter(n=>!String(n.id).startsWith("CHAT_")&&!String(n.id).startsWith("REM_"));
    h+=feed.map(n=>{let sp=splitImg(n.body),dt=new Date(Number(n.created_at||srvNow())).toLocaleString("ru-RU",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});return '<div class="box"><div style="display:flex;justify-content:space-between"><b>'+esc(n.title)+'</b><div><span class="isub" style="display:inline;margin-right:6px">'+dt+'</span>'+(isStaff?'<span style="cursor:pointer;color:var(--bad)" onclick="sb(\'sch_news?id=eq.'+n.id+'\',\'DELETE\').then(()=>syncSchool())">🗑</span>':'')+'</div></div><p class="isub" style="margin-top:5px;color:var(--txt)">'+esc(sp.t)+'</p>'+(sp.img?'<img src="'+sp.img+'" style="max-width:100%;border-radius:8px;margin-top:6px">':'')+'</div>';}).join("")||'<div class="isub" style="text-align:center;padding:20px">Новостей пока нет</div>';
  }else if(_schSubTab===1)h+='<div class="box"><h3>🍽 Расписание обедов</h3><p style="margin-top:8px;font-size:14px">'+esc(cfg.lunch)+'</p></div>';
  else h+=Object.values(dbU).filter(u=>u&&u.role==="student").map(u=>({u,avg:calcAvg(u.l)})).sort((a,b)=>b.avg-a.avg).map((x,i)=>'<div class="item"><b>#'+(i+1)+'</b><div class="imeta"><div class="iname">'+esc(x.u.d)+' <span class="pill" style="font-size:10px">'+x.u.cls_num+x.u.cls_let+'</span></div><div class="isub">💰 '+Number(x.u.tay||0)+' Tay</div></div><span class="pill">'+(x.avg?x.avg.toFixed(2):"—")+'</span></div>').join("");
  $("mainView").innerHTML=h;
}
async function sendSchChat(){let txt=($("schChatIn")?.value||"").trim();if(!txt)return;let me=dbU[uL]||{};await sb("sch_news","POST",{id:"CHAT_"+_chatRoom+"_"+srvNow(),title:me.d||uL,body:txt,auto_tp:false,created_at:srvNow()});$("schChatIn").value="";await syncSchool();}
function renderShop(){
  let me=dbU[uL]||{},avg=calcAvg(uL),hr=new Date(srvNow()).getHours(),isOpen=cfg.shopOpen&&(hr>=Number(cfg.shopFrom||10)&&hr<Number(cfg.shopTo||20))||isDir(uL),minA=Number(cfg.minAvg||3.8),goodAvg=(avg>=minA)||isDir(uL),si=getStreakInfo(uL);
  $("hdrTitle").textContent="🛒 Новогодний магазин";$("hdrRight").innerHTML='<span class="pill">💰 '+Number(me.tay||0)+'</span>';
  let h='<div class="box"><div>Часы: <b>'+Number(cfg.shopFrom||10)+':00–'+Number(cfg.shopTo||20)+':00</b> • '+(isOpen?'<span style="color:var(--ok)">Открыт</span>':'<span style="color:var(--bad)">Закрыт</span>')+'</div><div class="isub" style="margin-top:4px">Мин. балл: <b>'+minA.toFixed(1)+'</b> • 🔥 Стрик: <b>'+si.stk+'</b> (Скидка: <b>'+si.disc+'%</b>)</div></div>';
  [{id:"santa",n:"🎅 Шапка Санты",d:"Праздничный аксессуар",p:400},{id:"tree",n:"🎄 Ёлочный салют",d:"Новогодний эффект",p:350},{id:"snow",n:"❄️ Иммунитет от Н-ки",d:"Защита от пропуска",p:550},{id:"gift",n:"🎁 Тайный подарок",d:"Откройте в Инвентаре (100–1000 Tay)",p:500},{id:"coffee",n:"☕ Какао бодрости",d:"+100 Tay при использовании",p:300},{id:"cheat",n:"📄 Шпаргалка",d:"Подсказка ответа на уроке",p:250},{id:"paper",n:"🧻 Бумажка",d:"Кинуть в учителя",p:150},{id:"anti2",n:"🛡️ Анти-Двойка",d:"Превращает 2 или 1 в 3",p:600},{id:"vip",n:"👑 Статус Отличника",d:"Золотой бейдж",p:1200}].forEach(it=>{let fp=Math.max(50,Math.round(it.p*(100-si.disc)/100));h+='<div class="item"><div class="imeta"><div class="iname">'+it.n+'</div><div class="isub">'+it.d+'</div></div><button class="btn" style="width:auto;padding:7px 11px;font-size:12px" onclick="buySchItem(\''+it.id+'\','+fp+','+(isOpen?1:0)+','+(goodAvg?1:0)+')">'+fp+' Tay</button></div>';});
  $("mainView").innerHTML=h;
}
async function buySchItem(id,p,open,good){if(!open)return toast("⏰ Магазин закрыт!");if(!good)return toast("📉 Нужен средний балл от "+Number(cfg.minAvg||3.8));let me=dbU[uL]||{};if(Number(me.tay||0)<p)return toast("Недостаточно Tay");let inv=(me.inv||[]).concat([id]);await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{tay:Number(me.tay)-p,inv});toast("✅ Куплено!");await syncSchool();renderShop();}
function openNotebooks(tl=null){let u=dbU[tl||uL]||{},books=getBooksObj(u),h='<h3>📓 Тетради: '+esc(u.d)+'</h3>';getSubjs(u.cls_num).forEach(s=>{let arr=books[s]||[];h+='<div class="box"><b>📘 '+esc(s)+' ('+arr.length+')</b>'+(arr.length?arr.slice(-5).map(x=>'<div class="isub" style="margin-top:4px;color:var(--txt)">• <b>'+esc(x.dt)+':</b> '+esc(x.t)+'</div>').join(""):'<div class="isub">Пусто</div>')+'</div>';});$("modBody").innerHTML=h+'<button class="t" style="width:100%" onclick="closeModal(\'mainMod\')">Закрыть</button>';openModal("mainMod");}
async function useInv(i,id){let me=dbU[uL]||{},inv=(me.inv||[]).slice();inv.splice(i,1);let b=id==="gift"?(100+Math.floor(Math.random()*901)):100;await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{inv,tay:Number(me.tay||0)+b});toast("🎉 +"+b+" Tay!");await syncSchool();openInventory();}
function renderProfile(){
  let me=dbU[uL]||{},rn={director:"👑 Директор",vice:"🎖 Помощник директора",teacher:"👨‍🏫 Учитель",student:"🎒 Ученик"},si=getStreakInfo(uL),inv=Array.isArray(me.inv)?me.inv:[];
  $("hdrTitle").textContent="👤 Профиль";$("hdrRight").innerHTML='<span class="pill">🔥 '+si.stk+'</span>';
  let h='<div class="box"><h3>'+esc(me.d)+'</h3><div class="isub" style="margin:4px 0">@'+esc(uL)+' • '+(rn[me.role]||"Ученик")+' • <b>'+me.cls_num+me.cls_let+'</b></div><div>Баланс: <b>'+Number(me.tay||0)+' Tay</b> • 🔥 Стрик: <b>'+si.stk+'</b> (скидка '+si.disc+'%)</div></div>';
  h+='<div class="r"><button class="t" onclick="openInventory()">🎒 Инвентарь ('+inv.length+')</button><button class="t" onclick="openNotebooks()">📓 Тетради</button><button class="t" style="flex:none" onclick="checkSchPing()">📶 Пинг</button></div><div id="schPingRes" class="isub" style="text-align:center;margin-bottom:8px"></div>';
  if(["director","vice","teacher"].includes(me.role)||isDir(uL))h+='<button class="btn" style="margin-bottom:8px" onclick="openAdminPanel()">⚙️ Панель управления школой</button>';
  h+='<button class="t" style="width:100%;color:var(--bad)" onclick="localStorage.clear();location.reload()">🚪 Выйти из аккаунта</button>';
  $("mainView").innerHTML=h;
}
async function checkSchPing(){
  let t0=Date.now();$("schPingRes").textContent="Проверка связи...";
  let r=await sb("sch_users?limit=1");
  $("schPingRes").innerHTML=r?'✅ Онлайн • Пинг: <b>'+(Date.now()-t0)+' мс</b>':'❌ Нет связи';
}
function openAdminPanel(){
  _tmpImg="";let me=dbU[uL]||{},isBoss=me.role==="director"||isDir(uL),isVice=isBoss||me.role==="vice",now=srvNow();
  let clsOpts='<option value="ALL">Все классы</option>';
  for(let c=1;c<=11;c++)["А","Б","В","Г"].forEach(l=>clsOpts+='<option value="'+c+l+'">'+c+l+' класс</option>');
  let subjOpts=Array.from(new Set(getSubjs(1).concat(getSubjs(6),getSubjs(11)))).map(s=>'<option value="'+s+'">'+s+'</option>').join("");
  let subs=[];
  hws.forEach(w=>(w.done_by||[]).forEach(it=>{
    if(String(it).startsWith("FAIL_")||String(it).startsWith("CHK_"))return;
    let u=dbU[it];if(!u)return;
    let chk=(w.done_by||[]).includes("CHK_"+it),rec=(getBooksObj(u)[w.subj]||[]).slice().reverse().find(r=>String(r.t||"").includes(w.title));
    subs.push({w,u,chk,late:(now-Number(w.created_at||0)>86400000),ans:rec?String(rec.t).split("→ Ответ:")[1]||rec.t:"Выполнено"});
  }));
  let h='<h3>⚙️ Управление школой</h3><div class="box"><div class="lbl" style="margin-top:0">📥 Сданные ДЗ ('+subs.length+')</div>';
  if(!subs.length)h+='<div class="isub">Пока нет сданных ДЗ</div>';
  subs.forEach(s=>{
    h+='<div style="padding:7px 0;border-bottom:1px solid var(--brd)"><div style="font-size:12px"><b>'+esc(s.u.d)+' ('+s.u.cls_num+s.u.cls_let+')</b> • '+esc(s.w.subj)+(s.late?' <span style="color:var(--bad)">⚠️ Долг</span>':'')+'</div>';
    h+='<div style="font-size:13px;margin:3px 0">✍️ '+esc(s.ans)+'</div>';
    h+=s.chk?'<div class="isub" style="color:var(--ok)">✅ Оценено</div>':'<div class="r" style="margin:3px 0 0">'+["5","4","3","2"].map(v=>'<button class="t" style="padding:4px" onclick="gradeHwSub(\''+s.w.id+'\',\''+s.u.l+'\',\''+esc(s.w.subj)+'\',\''+v+'\')">'+v+'</button>').join("")+'</div>';
    h+='</div>';
  });
  h+='</div><div class="box"><div class="lbl" style="margin-top:0">📚 Задать ДЗ</div><div class="r"><select id="hwClsSel" style="margin:0">'+clsOpts+'</select><select id="hwSubjSel" style="margin:0">'+subjOpts+'</select></div><input id="hwTitle" placeholder="Тема задания"><textarea id="hwDesc" rows="2" placeholder="Описание ДЗ..."></textarea><label class="t" style="display:block;text-align:center;margin-bottom:8px;cursor:pointer">🖼 Картинка к ДЗ<input type="file" accept="image/*" style="display:none" onchange="pickSchImg(this,\'hwImgPrev\')"></label><div id="hwImgPrev"></div><button class="btn" onclick="addAdminHw2()">Опубликовать ДЗ</button></div>';
  if(isVice)h+='<div class="box"><div class="lbl" style="margin-top:0">📰 Новость и 🍽 Столовая</div><input id="nwTitle" placeholder="Заголовок"><textarea id="nwBody" rows="2" placeholder="Текст..."></textarea><label class="t" style="display:block;text-align:center;margin-bottom:8px;cursor:pointer">🖼 Картинка<input type="file" accept="image/*" style="display:none" onchange="pickSchImg(this,\'nwImgPrev\')"></label><div id="nwImgPrev"></div><button class="btn" style="margin-bottom:8px" onclick="addAdminNews2()">Опубликовать новость</button><input id="lunchIn" value="'+esc(cfg.lunch||"")+'"><button class="t" style="width:100%" onclick="saveLunch()">Сохранить обеды</button></div>';
  if(isBoss)h+='<div class="box"><div class="lbl" style="margin-top:0">💰 Экономика и Магазин</div><div class="r"><div><div class="isub">За 5 (Tay)</div><input id="rw5" type="number" value="'+Number(cfg.rew?.[5]||120)+'" style="margin:0"></div><div><div class="isub">За 4 (Tay)</div><input id="rw4" type="number" value="'+Number(cfg.rew?.[4]||70)+'" style="margin:0"></div><div><div class="isub">За 2 (штраф)</div><input id="rw2" type="number" value="'+Number(cfg.rew?.[2]||-50)+'" style="margin:0"></div></div><div class="r"><div><div class="isub">С (час)</div><input id="shFrom" type="number" value="'+Number(cfg.shopFrom||10)+'" style="margin:0"></div><div><div class="isub">До (час)</div><input id="shTo" type="number" value="'+Number(cfg.shopTo||20)+'" style="margin:0"></div><div><div class="isub">Мин. балл</div><input id="shAvg" type="number" step="0.1" value="'+Number(cfg.minAvg||3.8)+'" style="margin:0"></div></div><button class="btn" onclick="saveBossCfg()">Сохранить экономику</button></div>';
  h+='<div class="lbl">👥 Люди</div>'+Object.values(dbU).map(u=>'<div class="box" style="padding:9px;font-size:12px"><b>'+esc(u.d)+'</b> (@'+esc(u.l)+') • <b>'+u.cls_num+u.cls_let+'</b> • <b>'+esc(u.role)+'</b>'+(isVice?'<div class="r" style="margin-top:6px"><input id="mvC_'+u.l+'" type="number" min="1" max="11" value="'+u.cls_num+'" style="margin:0"><select id="mvL_'+u.l+'" style="margin:0">'+["А","Б","В","Г"].map(x=>'<option'+(u.cls_let===x?' selected':'')+'>'+x+'</option>').join("")+'</select><button class="t" style="flex:none" onclick="moveStud(\''+u.l+'\')">Перевести</button></div>':'')+(isBoss&&!isDir(u.l)?'<div class="r" style="margin-top:4px"><button class="t" style="padding:5px" onclick="setRole(\''+u.l+'\',\'student\')">Ученик</button><button class="t" style="padding:5px" onclick="setRole(\''+u.l+'\',\'teacher\')">Учитель</button><button class="t" style="padding:5px" onclick="setRole(\''+u.l+'\',\'vice\')">Помощник</button></div>':'')+'<div class="r" style="margin:4px 0 0"><button class="t" style="padding:5px" onclick="openNotebooks(\''+u.l+'\')">📓 Тетради</button>'+(isBoss&&!isDir(u.l)?'<button class="t" style="padding:5px;color:var(--bad)" onclick="expelStud(\''+u.l+'\')">🚫 Выгнать</button>':'')+'</div></div>').join("");
  $("mainView").innerHTML=h+'<button class="t" style="width:100%" onclick="renderProfile()">Назад</button>';
}
async function gradeHwSub(hwId,stLogin,subj,val){let w=hws.find(x=>x.id===hwId);if(!w)return;let myNick=(dbU[uL]&&dbU[uL].d)||uL,qtr=selQtr||getCurQtr()||1,rsn=["3","2","1"].includes(val)?(myNick+" • Ошибки в ДЗ"):myNick;let res=await sb("sch_grades","POST",{id:"G_"+srvNow()+"_"+Math.floor(Math.random()*999),u_l:stLogin,subj,val:String(val),weight:1,tp:"Домашнее задание",qtr:Number(qtr),by_who:rsn,created_at:srvNow()});if(!res)return toast("❌ Ошибка записи оценки!");let st=dbU[stLogin];if(st&&cfg.rew&&cfg.rew[val])await sb("sch_users?l=eq."+encodeURIComponent(stLogin),"PATCH",{tay:Math.max(0,Number(st.tay||0)+Number(cfg.rew[val]))});await sb("sch_hw?id=eq."+encodeURIComponent(hwId),"PATCH",{done_by:(w.done_by||[]).filter(x=>x!=="CHK_"+stLogin).concat(["CHK_"+stLogin])});toast("✅ Оценка "+val+" выставлена!");await syncSchool();openAdminPanel();}
async function addAdminHw2(){let cls=$("hwClsSel").value,subj=$("hwSubjSel").value,title=$("hwTitle").value.trim(),descr=$("hwDesc").value.trim()+(_tmpImg?"|||IMG:"+_tmpImg:"");if(!title)return toast("Введите тему ДЗ");await sb("sch_hw","POST",{id:"HW_"+srvNow(),cls,subj,title,descr,done_by:[],created_at:srvNow()});_tmpImg="";toast("✅ ДЗ опубликовано");await syncSchool();}
async function addAdminNews2(){let title=$("nwTitle").value.trim(),body=$("nwBody").value.trim()+(_tmpImg?"|||IMG:"+_tmpImg:"");if(!title||!$("nwBody").value.trim())return toast("Заполните новость");await sb("sch_news","POST",{id:"N_"+srvNow(),title,body,auto_tp:false,created_at:srvNow()});_tmpImg="";toast("✅ Новость опубликована");await syncSchool();}
async function saveLunch(){cfg.lunch=$("lunchIn").value.trim();await sb("sch_cfg?id=eq.main","PATCH",{data:cfg});toast("✅ Сохранено");}
async function saveBossCfg(){cfg.rew={5:Number($("rw5").value),4:Number($("rw4").value),3:20,2:Number($("rw2").value),1:-100};cfg.shopFrom=Number($("shFrom").value);cfg.shopTo=Number($("shTo").value);cfg.minAvg=Number($("shAvg").value);await sb("sch_cfg?id=eq.main","PATCH",{data:cfg});toast("✅ Экономика сохранена");}
async function moveStud(l){let c=Math.max(1,Math.min(11,Number($("mvC_"+l).value||1))),lt=$("mvL_"+l).value;await sb("sch_users?l=eq."+encodeURIComponent(l),"PATCH",{cls_num:c,cls_let:lt});toast("✅ Переведён в "+c+lt);await syncSchool();openAdminPanel();}
async function setRole(l,r){await sb("sch_users?l=eq."+encodeURIComponent(l),"PATCH",{role:r});toast("✅ Роль обновлена");await syncSchool();openAdminPanel();}
async function expelStud(lg){let rsn=prompt("Причина отчисления:");if(rsn===null)return;await sb("sch_users?l=eq."+encodeURIComponent(lg),"PATCH",{role:"expelled",note:rsn||"Нарушение устава"});toast("🚫 Отчислен");await syncSchool();openAdminPanel();}
window.addEventListener("load",()=>{if(uL)bootSchool();});
function openInventory(){let me=dbU[uL]||{},inv=Array.isArray(me.inv)?me.inv:new Array(),nm={santa:"🎅 Шапка Санты",tree:"🎄 Ёлочный салют",snow:"❄️ Иммунитет от Н-ки",gift:"🎁 Тайный подарок",coffee:"☕ Какао бодрости",cheat:"📄 Шпаргалка",paper:"🧻 Бумажка",anti2:"🛡️ Анти-Двойка",vip:"👑 Статус Отличника"},h='<h3>🎒 Инвентарь ('+inv.length+')</h3>';if(!inv.length)h+='<div class="box"><span class="isub">Пусто</span></div>';inv.forEach((id,i)=>h+='<div class="item"><div class="imeta"><div class="iname">'+(nm[id]||id)+'</div></div>'+((id==="gift"||id==="coffee")?'<button class="btn" style="width:auto;padding:5px 10px;font-size:12px" onclick="useInv('+i+',\''+id+'\')">Открыть</button>':'')+'</div>');$("modBody").innerHTML=h+'<button class="t" style="width:100%" onclick="closeModal(\'mainMod\')">Закрыть</button>';openModal("mainMod");}

