// === SCH3.JS: ПОЛНОЕ ОБНОВЛЕНИЕ ТАУ ШКОЛЫ ===
const TEACHERS_NAMES=["Мария Сергеевна","Братков Иван","Елена Викторовна","Соколов Алексей","Ольга Николаевна","Волкова Анна","Дмитрий Андреевич","Морозова Светлана","Кирилл Павлович","Лебедева Татьяна"];
function rndTeacher(){return TEACHERS_NAMES[Math.floor(Math.random()*TEACHERS_NAMES.length)];}

const FULL_BANK={
  "История":{
    low:[{t:"Древняя Русь и князь Владимир",c:"988 год — Крещение Руси князем Владимиром.",q:"В каком году произошло Крещение Руси?",a:"988",hw:"Прочитать параграф о Древней Руси и выписать 3 даты"}],
    mid:[{t:"Отечественная война 1812 года",c:"Бородинское сражение состоялось 26 августа (7 сентября) 1812 года.",q:"В каком году была Отечественная война против Наполеона?",a:"1812",hw:"Подготовить краткий рассказ о Бородинском сражении"}],
    high:[{t:"Великая Отечественная война (1941–1945)",c:"22 июня 1941 — начало ВОВ; 9 мая 1945 — День Победы.",q:"В каком году закончилась Великая Отечественная война?",a:"1945",hw:"Выписать основные битвы 1941–1945 гг."}]
  },
  "Биология":{
    low:[{t:"Строение клетки и растения",c:"Фотосинтез — образование органических веществ на свету в хлоропластах.",q:"Как называется процесс питания растений на свету?",a:"фотосинтез",hw:"Зарисовать строение растительной клетки"}],
    mid:[{t:"Классы животных: Млекопитающие",c:"Млекопитающие вскармливают детёнышей молоком и имеют шерсть.",q:"Чем млекопитающие вскармливают детёнышей?",a:"молоком",hw:"Привести 5 примеров млекопитающих"}],
    high:[{t:"Кровеносная система человека",c:"Сердце человека состоит из 4 камер: 2 предсердия и 2 желудочка.",q:"Сколько камер в сердце человека?",a:"4",hw:"Изучить круги кровообращения человека"}]
  },
  "География":{
    low:[{t:"Материки и океаны Земли",c:"На Земле 6 материков. Самый большой — Евразия.",q:"Как называется самый большой материк на Земле?",a:"евразия",hw:"Выписать все 6 материков и 4 океана"}],
    mid:[{t:"Климатические пояса и рельеф",c:"Самые высокие горы на Земле — Гималаи (гора Эверест, 8848 м).",q:"Как называется самая высокая вершина мира?",a:"эверест",hw:"Отметить на карте Гималаи, Анды и Уральские горы"}],
    high:[{t:"Население и страны мира",c:"Самая большая по площади страна мира — Россия.",q:"Какая страна занимает 1-е место в мире по площади?",a:"россия",hw:"Повторить столицы крупнейших стран Евразии"}]
  },
  "Литература":{
    low:[{t:"Сказки А.С. Пушкина",c:"А.С. Пушкин написал «Сказку о рыбаке и рыбке» в 1833 году.",q:"Кто написал «Сказку о рыбаке и рыбке»?",a:"пушкин",hw:"Выучить отрывок из «У лукоморья дуб зелёный»"}],
    mid:[{t:"Повести Н.В. Гоголя",c:"«Тарас Бульба» — историческая повесть Н.В. Гоголя.",q:"Кто автор повести «Тарас Бульба»?",a:"гоголь",hw:"Прочитать 1–2 главы «Тараса Бульбы»"}],
    high:[{t:"Роман «Преступление и наказание»",c:"Главный герой романа Ф.М. Достоевского — Родион Раскольников.",q:"Фамилия главного героя «Преступления и наказания»?",a:"раскольников",hw:"Написать мини-сочинение о теории Раскольникова"}]
  },
  "Химия":{
    low:[{t:"Вещества и химические элементы",c:"Формула воды — H2O, кислорода — O2.",q:"Напишите химическую формулу воды (латиницей, например H2O)",a:"h2o",hw:"Выучить символы первых 10 элементов таблицы Менделеева"}],
    mid:[{t:"Кислоты, соли и основания",c:"Поваренная соль имеет формулу NaCl (хлорид натрия).",q:"Формула поваренной соли (латиницей)?",a:"nacl",hw:"Составить 5 формул солей и кислот"}],
    high:[{t:"Окислительно-восстановительные реакции",c:"Окисление — процесс отдачи электронов атомом.",q:"Как называется процесс отдачи электронов?",a:"окисление",hw:"Уравнять 3 окислительно-восстановительные реакции"}]
  },
  "Информатика":{
    low:[{t:"Устройство компьютера",c:"Процессор (CPU) — главный вычислительный блок компьютера.",q:"Как сокращённо называется центральный процессор (3 буквы)?",a:"cpu",hw:"Перечислить устройства ввода и вывода информации"}],
    mid:[{t:"Системы счисления",c:"В двоичной системе используются только цифры 0 и 1. Число 5 = 101.",q:"Переведите число 5 в двоичную систему",a:"101",hw:"Перевести числа 8, 12 и 15 в двоичную систему"}],
    high:[{t:"Алгоритмы и программирование",c:"Цикл for используется для повторения действий заданное число раз.",q:"Какое ключевое слово задаёт цикл со счётчиком (3 буквы)?",a:"for",hw:"Написать программу нахождения суммы чисел от 1 до 10"}]
  }
};
Object.assign(LESSONS_BANK,FULL_BANK);
LESSONS_BANK["Окружающий мир"]=FULL_BANK["Биология"];
LESSONS_BANK["Литературное чтение"]=FULL_BANK["Литература"];
LESSONS_BANK["Обществознание"]=FULL_BANK["История"];
LESSONS_BANK["Геометрия"]=LESSONS_BANK["Алгебра"];
LESSONS_BANK["ИЗО"]=FULL_BANK["Литература"];
LESSONS_BANK["Физкультура"]={low:[{t:"Здоровый образ жизни и разминка",c:"Разминка перед тренировкой защищает мышцы от травм.",q:"Что нужно обязательно делать перед тренировкой?",a:"разминку",hw:"Сделать утреннюю зарядку 10 минут"}],mid:[{t:"Олимпийские игры",c:"Олимпийские игры проводятся раз в 4 года.",q:"Раз в сколько лет проводятся Олимпийские игры?",a:"4",hw:"Подготовить сообщение о любимом виде спорта"}],high:[{t:"Лёгкая атлетика и выносливость",c:"Марафонская дистанция составляет 42 км 195 м.",q:"Сколько километров в марафоне (целое число)?",a:"42",hw:"Выполнить комплекс ОФП дома"}]};
async function checkOverdueHw(){
  let me=dbU[uL];if(!me||me.role!=="student")return;
  let myCls=String(me.cls_num)+String(me.cls_let),now=srvNow(),qtr=getCurQtr();
  let overdue=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&!(w.done_by||[]).includes(uL)&&(now-Number(w.created_at||0)>5*86400000));
  for(let w of overdue){
    let marker="OVERDUE_"+w.id;
    if(grades.some(g=>g.u_l===uL&&g.tp===marker))continue;
    await sb("sch_grades","POST",{id:"G_"+now+"_"+Math.floor(Math.random()*999),u_l:uL,subj:w.subj,val:"2",weight:1.0,tp:marker,qtr,by_who:"Не сдано ДЗ (просрочка > 5 дней)",created_at:now});
    let arr=(w.done_by||[]).concat(["FAIL_"+uL]);
    await sb("sch_hw?id=eq."+encodeURIComponent(w.id),"PATCH",{done_by:arr});
  }
}

window.renderDiary=function(){
  let me=dbU[uL]||{},curQ=getCurQtr(),myCls=String(me.cls_num)+String(me.cls_let);
  $("hdrTitle").innerHTML='📓 Дневник <span class="pill">'+esc(myCls)+'</span>';
  $("hdrRight").innerHTML='<button class="t" style="padding:5px 9px;font-size:12px" onclick="openNotebooks()">📓 Тетради</button><span class="pill">💰 '+Number(me.tay||0)+'</span>';

  let qTabs='<div style="display:flex;gap:5px;overflow-x:auto;padding-bottom:6px;margin-bottom:8px">';
  for(let q=1;q<=7;q++){
    let dur=(q===3||q===5)?"2 нед.":"1 нед.";
    qTabs+='<button class="t'+(selQtr===q?' a':'')+'" style="flex:none;padding:6px 10px;font-size:12px" onclick="selQtr='+q+';renderDiary()">'+q+' четв. ('+dur+')'+(q===curQ?' •':'')+'</button>';
  }
  qTabs+='</div>';

  let avgAll=calcAvg(uL,selQtr);
  let debts=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&!(w.done_by||[]).includes(uL)&&!(w.done_by||[]).includes("FAIL_"+uL)).length;
  let h=qTabs+'<div class="box" style="display:flex;justify-content:space-between;align-items:center"><div><div class="isub">Общий балл ('+selQtr+' четв.) • Долгов ДЗ: <b style="color:'+(debts?'var(--bad)':'var(--ok)')+'">'+debts+'</b></div><b style="font-size:20px">'+(avgAll?avgAll.toFixed(2):"—")+'</b></div><div style="text-align:right"><div class="isub">Итог четверти</div><b style="font-size:18px;color:var(--acc)">'+(avgAll?Math.round(avgAll):"—")+'</b></div></div>';

  let subjs=getSubjs(me.cls_num);
  h+='<div class="lbl">Предметы (нажмите для подробностей)</div>';
  subjs.forEach(s=>{
    let sg=grades.filter(g=>g.u_l===uL&&Number(g.qtr)===Number(selQtr)&&g.subj===s);
    let savg=calcAvg(uL,selQtr,s);
    let sDebt=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&w.subj===s&&!(w.done_by||[]).includes(uL)&&!(w.done_by||[]).includes("FAIL_"+uL)).length;
    let badges=sg.map(g=>gBadge(g)).join(" ")||'<span class="isub">Нет оценок</span>';
    h+='<div class="box" style="padding:10px;cursor:pointer" onclick="openSubjCard(\''+esc(s)+'\')"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><b>'+esc(s)+(sDebt?' <span style="color:var(--bad);font-size:11px">⚠️ Долг ДЗ ('+sDebt+')</span>':'')+'</b><span class="pill">'+(savg?savg.toFixed(2):"—")+'</span></div><div style="display:flex;gap:5px;flex-wrap:wrap">'+badges+'</div></div>';
  });
  $("mainView").innerHTML=h;
};

function openSubjCard(subj){
  let me=dbU[uL]||{},myCls=String(me.cls_num)+String(me.cls_let),now=srvNow();
  let sg=grades.filter(g=>g.u_l===uL&&Number(g.qtr)===Number(selQtr)&&g.subj===subj);
  let savg=calcAvg(uL,selQtr,subj);
  let shw=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&w.subj===subj).slice(0,10);

  let h='<h3>📘 '+esc(subj)+'</h3><p class="isub" style="margin:4px 0 8px">Средний балл по предмету: <b>'+(savg?savg.toFixed(2):"—")+'</b></p>';
  h+='<div class="lbl">📚 Домашние задания (до 10 последних)</div>';
  if(!shw.length)h+='<div class="box"><span class="isub">ДЗ нет</span></div>';
  shw.forEach(w=>{
    let done=(w.done_by||[]).includes(uL),failed=(w.done_by||[]).includes("FAIL_"+uL);
    let dt=new Date(Number(w.created_at||now)).toLocaleDateString("ru-RU",{day:"numeric",month:"short"});
    let isDebt=!done&&!failed&&(now-Number(w.created_at||0)>3600000);
    h+='<div class="box" style="border-color:'+(done?'var(--ok)':failed||isDebt?'var(--bad)':'var(--brd)')+'"><div style="display:flex;justify-content:space-between;align-items:center"><b>'+esc(w.title)+' <span class="isub" style="display:inline">('+dt+')</span></b>';
    if(failed)h+='<span style="color:var(--bad);font-size:11px;font-weight:700">❌ Просрочено (2)</span>';
    else h+='<button class="t" style="flex:none;padding:4px 8px;font-size:11px;'+(done?'color:var(--ok);border-color:var(--ok)':'')+'" onclick="togHwDone(\''+w.id+'\').then(()=>openSubjCard(\''+esc(subj)+'\'))">'+(done?'✅ Сдано':isDebt?'⚠️ Долг ДЗ':'Сдать')+'</button>';
    h+='</div>'+(w.descr?'<p class="isub" style="margin-top:4px;color:var(--txt)">'+esc(w.descr)+'</p>':'')+'</div>';
  });

  h+='<div class="lbl">📊 Оценки, вес заданий и причины</div>';
  if(!sg.length)h+='<div class="box"><span class="isub">Оценок пока нет</span></div>';
  sg.forEach(g=>{
    let v=String(g.val),rsn=(v==="5"||v==="4")?"":(g.by_who||"Урок");
    let work=String(g.tp||"").startsWith("OVERDUE_")?"Просрочка ДЗ":g.tp;
    h+='<div class="box" style="padding:9px"><div style="display:flex;justify-content:space-between;align-items:center"><div>'+gBadge(g)+' <b>'+esc(work)+'</b> • вес <b>×'+Number(g.weight||1)+'</b></div></div>'+(rsn?'<div class="isub" style="margin-top:4px;color:#ff8a80">Причина: '+esc(rsn)+'</div>':'')+'</div>';
  });
  h+='<button class="t" style="width:100%;margin-top:8px" onclick="closeModal(\'mainMod\')">Закрыть</button>';
  $("modBody").innerHTML=h;openModal("mainMod");
}

function getBooksObj(u){try{return JSON.parse(u.note||"{}");}catch(e){return u.note?{"Общая тетрадь":[{dt:"Запись",t:u.note}]}:{};}}
function openNotebooks(targetLogin=null){
  let u=dbU[targetLogin||uL]||{};
  let books=getBooksObj(u),subjs=getSubjs(u.cls_num);
  let h='<h3>📓 Тетради: '+esc(u.d)+'</h3>';
  subjs.forEach(s=>{
    let arr=books[s]||[];
    h+='<div class="box"><b>📘 '+esc(s)+' ('+arr.length+' зап.)</b>';
    if(!arr.length)h+='<div class="isub" style="margin-top:4px">Записей пока нет</div>';
    arr.slice(-5).forEach(x=>h+='<div class="isub" style="margin-top:5px;color:var(--txt)">• <b>'+esc(x.dt)+':</b> '+esc(x.t)+'</div>');
    h+='</div>';
  });
  h+='<button class="t" style="width:100%" onclick="closeModal(\'mainMod\')">Закрыть</button>';
  $("modBody").innerHTML=h;openModal("mainMod");
}
window.startBotLesson=async function(){
  let me=dbU[uL]||{},now=srvNow(),myCls=String(me.cls_num)+String(me.cls_let);
  let uses=(me.bot_uses||[]).filter(t=>now-Number(t)<25*3600000);
  if(uses.length>=2&&!isDir(uL))return toast("⏳ Лимит: 2 урока у бота в 25 часов исчерпан!");
  uses.push(now);
  await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{bot_uses:uses});

  let subjs=getSubjs(me.cls_num),subj=subjs[Math.floor(Math.random()*subjs.length)];
  let top=pickTopic(subj,me.cls_num),tName=rndTeacher();
  let subjCount=grades.filter(g=>g.u_l===uL&&g.subj===subj).length;
  let needLessons=2+Math.floor(Math.random()*3); // 2-4 урока до проверки
  let mode="Урок",w=1.0,roll=Math.random();
  if(subjCount>=needLessons){
    if(roll<0.18){mode="Контрольная работа";w=2.0;}
    else if(roll<0.68){mode="Самостоятельная работа";w=1.5;}
  }
  let canPeek=(mode==="Урок")||(Math.random()<0.4);
  let waitSec=40+Math.floor(Math.random()*20); // 40-59 сек ожидание класса
  let durSec=(7+Math.floor(Math.random()*5))*60;
  let mates=Object.values(dbU).filter(u=>u&&u.role==="student"&&u.l!==uL&&(u.cls_num+u.cls_let)===myCls);

  if(mates.length){
    cfg.botRoom={cls:myCls,subj,tName,mode,w,top,canPeek,ts:now};
    await sb("sch_cfg?id=eq.main","PATCH",{data:cfg});
  }
  botSess={subj,tName,top,mode,w,canPeek,subjCount,endAt:now+durSec*1000,waitEnd:mates.length?now+waitSec*1000:0,checkedMates:!mates.length,copied:false,answered:false,warns:0,lastAct:now,hwGiven:false,
    log:["👨‍🏫 Учитель: "+tName+" • Предмет: "+subj+" ("+mode+", вес ×"+w+")","📖 Тема: «"+top.t+"». "+(!canPeek?"🚫 Смотреть в тетрадь запрещено!":"✅ Можно заглянуть в тетрадь."),"✍️ Запишите в тетрадь: "+top.c]};
  if(mates.length)botSess.log.push("⏳ Ждём одноклассников ("+waitSec+" сек.), иначе им поставят Н!");
  if(mode!=="Урок")postAutoNews("📝 "+mode,"В "+myCls+" классе ("+tName+") началась "+mode.toLowerCase()+" по предмету «"+subj+"»!");
  clearInterval(window._botTick);window._botTick=setInterval(tickBotLesson,1000);paintBotLesson();
};

window.tickBotLesson=function(){
  if(!botSess){clearInterval(window._botTick);return;}
  let now=srvNow(),left=Math.max(0,Math.floor((botSess.endAt-now)/1000));
  let el=$("botTimer");if(el)el.textContent=String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0");

  if(!botSess.checkedMates&&botSess.waitEnd&&now>=botSess.waitEnd){
    botSess.checkedMates=true;
    let me=dbU[uL]||{},myCls=String(me.cls_num)+String(me.cls_let),qtr=getCurQtr();
    let mates=Object.values(dbU).filter(u=>u&&u.role==="student"&&u.l!==uL&&(u.cls_num+u.cls_let)===myCls&&(now-Number(u.on||0)>50000));
    mates.forEach(m=>{
      sb("sch_grades","POST",{id:"G_"+now+"_"+m.l,u_l:m.l,subj:botSess.subj,val:"Н",weight:1.0,tp:"Урок",qtr,by_who:botSess.tName+" • Не пришёл на урок",created_at:now});
    });
    if(mates.length){botSess.log.push("📋 Перекличка окончена: отсутствующим поставлено Н в журнал.");paintBotLesson();}
  }

  if(left<=59&&!botSess.hwGiven){
    botSess.hwGiven=true;
    if(botSess.subjCount>=1){
      let me=dbU[uL]||{},cls=String(me.cls_num)+String(me.cls_let);
      botSess.log.push("📚 Домашнее задание задано — посмотрите в электронном дневнике!");
      sb("sch_hw","POST",{id:"HW_"+now,cls,subj:botSess.subj,title:botSess.tName+": "+botSess.top.t,descr:botSess.top.hw,done_by:[],created_at:now});
      paintBotLesson();
    }
  }
  if(!botSess.copied&&now-botSess.lastAct>45000){
    botSess.lastAct=now;botSess.warns++;
    if(botSess.warns<=3){botSess.log.push("⚠️ Предупреждение "+botSess.warns+"/3: @"+uL+", почему не пишем в тетрадь?!");paintBotLesson();}
    else{botSess.log.push("❌ Вы бездействовали весь урок! Ставлю 2 в журнал.");finishBotLesson("2","Бездействие на уроке");return;}
  }
  if(left<=0)finishBotLesson(botSess.answered?"5":null,"Не выполнен опрос на уроке");
};

window.paintBotLesson=function(){
  if(!botSess)return;
  let me=dbU[uL]||{},inv=me.inv||[];
  let h='<div class="box" style="border-color:var(--acc)"><div style="display:flex;justify-content:space-between"><b>👨‍🏫 '+esc(botSess.subj)+' • '+esc(botSess.mode)+'</b><span class="pill" id="botTimer">--:--</span></div>';
  h+='<div style="max-height:175px;overflow-y:auto;margin:8px 0;font-size:13px;line-height:1.4">'+botSess.log.map(x=>'<div style="margin-bottom:5px">'+esc(x)+'</div>').join("")+'</div></div>';
  if(!botSess.copied){
    h+='<div class="box"><div class="lbl" style="margin-top:0">📓 Тетрадь (за переписывание оценка не ставится, это конспект)</div><textarea id="botNoteIn" rows="2" placeholder="Пишите сюда..." oninput="if(botSess)botSess.lastAct=srvNow()"></textarea><button class="btn" onclick="checkBotNote()">✍️ Записать в тетрадь</button></div>';
  }else if(!botSess.answered){
    h+='<div class="box"><div class="lbl" style="margin-top:0">❓ Задание на оценку: '+esc(botSess.top.q)+'</div><input id="botAnsIn" placeholder="Ваш ответ..."><div class="r"><button class="btn" onclick="checkBotAns()">Ответить</button>'+(botSess.canPeek?'<button class="t" style="flex:none" onclick="openNotebooks()">📓 Тетрадь</button>':'')+(inv.includes("cheat")?'<button class="t" style="flex:none" onclick="useCheat()">📄 Шпаргалка</button>':'')+'</div></div>';
  }
  h+='<div class="r">'+(inv.includes("paper")?'<button class="t" onclick="throwPaper()">🧻 Бумажка</button>':'')+'<button class="t" style="color:var(--bad)" onclick="finishBotLesson(\'2\',\'Сбежал с урока\')">Сбежать с урока (2)</button></div>';
  $("mainView").innerHTML=h;
};

window.checkBotNote=async function(){
  let txt=($("botNoteIn")?.value||"").trim();if(txt.length<5)return toast("Слишком мало написано в тетради!");
  let me=dbU[uL]||{},books=getBooksObj(me);
  if(!books[botSess.subj])books[botSess.subj]=[];
  books[botSess.subj].push({dt:new Date(srvNow()).toLocaleDateString("ru-RU"),t:txt});
  await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{note:JSON.stringify(books)});
  botSess.copied=true;botSess.lastAct=srvNow();
  botSess.log.push("✅ Конспект сохранён в вашу тетрадь по предмету «"+botSess.subj+"» (оценка за тетрадь не ставится). Теперь ответьте на вопрос!");
  paintBotLesson();
};

window.finishBotLesson=async function(val,rsn=""){
  let s=botSess;botSess=null;clearInterval(window._botTick);if(!s)return;
  let me=dbU[uL]||{},qtr=getCurQtr(),st=Number(me.age||10);
  if(!val){toast("🎓 Урок окончен!");await syncSchool();goTab(0);return;}
  if((val==="2"||val==="1")&&Array.isArray(me.inv)&&me.inv.includes("anti2")){val="3";let inv=me.inv.filter(x=>x!=="anti2");await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{inv});toast("🛡️ Сработала Анти-Двойка!");}
  let reasonTxt=(val==="5"||val==="4")?s.tName:(s.tName+" • "+(rsn||"Ошибки в работе"));
  await sb("sch_grades","POST",{id:"G_"+srvNow(),u_l:uL,subj:s.subj,val,weight:s.w,tp:s.mode,qtr,by_who:reasonTxt,created_at:srvNow()});
  let stk=Number(localStorage.getItem("ts_streak_"+uL)||0);
  if(["5","4","3"].includes(val))stk++;else stk=0;
  localStorage.setItem("ts_streak_"+uL,String(stk));
  let delta=Number((cfg.rew&&cfg.rew[val])||0);
  await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{tay:Math.max(0,Number(me.tay||0)+delta)});
  toast("🎓 Оценка: "+val+" ("+(delta>=0?"+"+delta:delta)+" Tay) • 🔥 Стрик: "+stk);
  await syncSchool();goTab(0);
};
const BOT_CHAT_PHRASES=["Ребят, дай дз списать по алгебре срочно!","Кто знает, сегодня контрольная будет?","Я вчера в тетрадь всё переписал, могу скинуть","У кого сколько Tay-баллов уже накопилось?","Кто пойдёт в столовую на большой перемене?","Мне ИИ-учитель чуть двойку не влепил за бездействие 😅","Скиньте ответ на 3-й номер, пожалуйста!"];
let _chatRoom="class",_readChatCnt=Number(localStorage.getItem("ts_rcnt")||0);

setInterval(async()=>{
  if(!uL||Math.random()>0.28)return;
  let me=dbU[uL];if(!me)return;
  let mates=Object.values(dbU).filter(u=>u&&u.role==="student"&&u.l!==uL);
  let who=mates.length?mates[Math.floor(Math.random()*mates.length)].d:"Одноклассник";
  let ph=BOT_CHAT_PHRASES[Math.floor(Math.random()*BOT_CHAT_PHRASES.length)];
  await sb("sch_news","POST",{id:"CHAT_stud_"+srvNow(),title:who,body:ph,auto_tp:false,created_at:srvNow()});
},25000);

window.renderSchool=function(){
  let allChat=news.filter(n=>String(n.id).startsWith("CHAT_"));
  let unr=Math.max(0,allChat.length-_readChatCnt);
  $("hdrTitle").textContent="🏫 Школа";$("hdrRight").innerHTML='<span class="pill">'+getCurQtr()+' четв.</span>';
  let h='<div class="r"><button class="t'+(_schSubTab===0?' a':'')+'" onclick="_schSubTab=0;renderSchool()">📰 Новости</button><button class="t'+(_schSubTab===3?' a':'')+'" onclick="_schSubTab=3;_readChatCnt='+allChat.length+';localStorage.setItem(\'ts_rcnt\',\''+allChat.length+'\');renderSchool()">💬 Чаты'+(unr?' ('+unr+')':'')+'</button><button class="t'+(_schSubTab===1?' a':'')+'" onclick="_schSubTab=1;renderSchool()">🍽 Обеды</button><button class="t'+(_schSubTab===2?' a':'')+'" onclick="_schSubTab=2;renderSchool()">🏆 Топ</button></div>';

  if(_schSubTab===3){
    let me=dbU[uL]||{},isStaff=["director","vice","teacher"].includes(me.role)||isDir(uL);
    h+='<div class="r"><button class="t'+(_chatRoom==="class"?' a':'')+'" onclick="_chatRoom=\'class\';renderSchool()">🏫 Классный чат</button><button class="t'+(_chatRoom==="stud"?' a':'')+'" onclick="_chatRoom=\'stud\';renderSchool()">🎒 Чат учеников</button></div>';
    let msgs=allChat.filter(n=>String(n.id).startsWith("CHAT_"+_chatRoom+"_")).slice().reverse();
    h+='<div class="box" style="max-height:260px;overflow-y:auto">';
    msgs.forEach(m=>{
      let canDel=isStaff||m.title===me.d;
      h+='<div style="padding:6px 0;border-bottom:1px solid var(--brd)"><div style="display:flex;justify-content:space-between;font-size:12px"><b>'+esc(m.title)+'</b><div><span style="cursor:pointer;margin-right:8px" onclick="navigator.clipboard&&navigator.clipboard.writeText(\''+esc(m.body)+'\');toast(\'📋 Скопировано\')">📋</span>'+(canDel?'<span style="cursor:pointer;color:var(--bad)" onclick="sb(\'sch_news?id=eq.'+m.id+'\',\'DELETE\').then(()=>syncSchool())">🗑</span>':'')+'</div></div><div style="font-size:13px;margin-top:2px">'+esc(m.body)+'</div></div>';
    });
    if(!msgs.length)h+='<div class="isub" style="text-align:center">Сообщений пока нет</div>';
    h+='</div><div class="r"><input id="schChatIn" placeholder="Написать в чат..." style="margin:0"><button class="btn" style="width:auto" onclick="sendSchChat()">➤</button></div>';
    $("mainView").innerHTML=h;return;
  }
  if(_schSubTab===0){
    let feed=news.filter(n=>!String(n.id).startsWith("CHAT_"));
    h+=feed.map(n=>'<div class="box"><div style="display:flex;justify-content:space-between"><b>'+esc(n.title)+'</b>'+(n.auto_tp?'<span class="pill" style="font-size:10px">Авто</span>':'')+'</div><p class="isub" style="margin-top:5px;color:var(--txt)">'+esc(n.body)+'</p></div>').join("")||'<div class="isub" style="text-align:center;padding:20px">Новостей пока нет</div>';
  }else if(_schSubTab===1){
    h+='<div class="box"><h3>🍽 Расписание обедов и меню</h3><p style="margin-top:8px;line-height:1.5;font-size:14px">'+esc(cfg.lunch)+'</p></div>';
  }else{
    let studs=Object.values(dbU).filter(u=>u&&u.role==="student").map(u=>({u,avg:calcAvg(u.l)})).sort((a,b)=>b.avg-a.avg);
    h+=studs.map((x,i)=>'<div class="item"><b>#'+(i+1)+'</b><div class="imeta"><div class="iname">'+esc(x.u.d)+' <span class="pill" style="font-size:10px">'+x.u.cls_num+x.u.cls_let+'</span></div><div class="isub">💰 '+Number(x.u.tay||0)+' Tay</div></div><span class="pill">'+(x.avg?x.avg.toFixed(2):"—")+'</span></div>').join("");
  }
  $("mainView").innerHTML=h;
};
async function sendSchChat(){
  let txt=($("schChatIn")?.value||"").trim();if(!txt)return;
  let me=dbU[uL]||{};
  await sb("sch_news","POST",{id:"CHAT_"+_chatRoom+"_"+srvNow(),title:me.d||uL,body:txt,auto_tp:false,created_at:srvNow()});
  $("schChatIn").value="";await syncSchool();
}

window.renderShop=function(){
  let me=dbU[uL]||{},avg=calcAvg(uL),hr=new Date(srvNow()).getHours();
  let isOpen=cfg.shopOpen&&(hr>=Number(cfg.shopFrom||10)&&hr<Number(cfg.shopTo||20))||isDir(uL);
  let minA=Number(cfg.minAvg||3.8),goodAvg=(avg>=minA)||isDir(uL);
  let stk=Number(localStorage.getItem("ts_streak_"+uL)||0),disc=Math.min(30,stk*5);
  $("hdrTitle").textContent="🛒 Новогодний магазин";$("hdrRight").innerHTML='<span class="pill">💰 '+Number(me.tay||0)+'</span>';
  let h='<div class="box"><div>Часы работы: <b>'+Number(cfg.shopFrom||10)+':00–'+Number(cfg.shopTo||20)+':00</b> • '+(isOpen?'<span style="color:var(--ok)">Открыт</span>':'<span style="color:var(--bad)">Закрыт</span>')+'</div><div class="isub" style="margin-top:4px">Мин. балл: <b>'+minA.toFixed(1)+'</b> (Ваш: <b>'+(avg?avg.toFixed(2):"—")+'</b>) • 🔥 Стрик: <b>'+stk+'</b> (Скидка: <b>'+disc+'%</b>)</div></div>';
  const items=[
    {id:"santa",n:"🎅 Новогодняя шапка Санты",d:"Праздничный новогодний образ в профиле",p:400},
    {id:"tree",n:"🎄 Ёлочный салют на уроке",d:"Запускает новогоднее настроение всему классу",p:350},
    {id:"snow",n:"❄️ Зимний иммунитет от Н-ки",d:"Защищает от одного пропуска в журнале",p:550},
    {id:"gift",n:"🎁 Тайный новогодний подарок",d:"Случайный приз от 100 до 1000 Tay-баллов",p:500},
    {id:"coffee",n:"☕ Горячее какао бодрости",d:"+100 Tay к следующему уроку",p:300},
    {id:"cheat",n:"📄 Шпаргалка на урок",d:"Подсказывает точный ответ на вопросе бота",p:250},
    {id:"paper",n:"🧻 Кинуть бумажку в учителя",d:"Шанс рассмешить класс (+50 Tay) или получить замечание",p:150},
    {id:"anti2",n:"🛡️ Анти-Двойка",d:"Автоматически превращает полученную 2 или 1 в 3",p:600},
    {id:"vip",n:"👑 Статус Отличника",d:"Золотой бейдж в профиле и рейтинге",p:1200}
  ];
  items.forEach(it=>{
    let finalP=Math.max(50,Math.round(it.p*(100-disc)/100));
    h+='<div class="item"><div class="imeta"><div class="iname">'+it.n+'</div><div class="isub">'+it.d+'</div></div><button class="btn" style="width:auto;padding:7px 11px;font-size:12px" onclick="buySchItem(\''+it.id+'\','+finalP+','+(isOpen?1:0)+','+(goodAvg?1:0)+')">'+finalP+' Tay</button></div>';
  });
  $("mainView").innerHTML=h;
};

window.renderProfile=function(){
  let me=dbU[uL]||{},rNames={director:"👑 Директор",vice:"🎖 Помощник директора",teacher:"👨‍🏫 Учитель",student:"🎒 Ученик"};
  let stk=Number(localStorage.getItem("ts_streak_"+uL)||0);
  $("hdrTitle").textContent="👤 Профиль";$("hdrRight").innerHTML='<span class="pill">🔥 '+stk+'</span>';
  let h='<div class="box"><h3>'+esc(me.d)+'</h3><div class="isub" style="margin:4px 0">@'+esc(uL)+' • '+(rNames[me.role]||"Ученик")+' • Класс: <b>'+me.cls_num+me.cls_let+'</b> ('+me.age+' лет)</div><div>Баланс: <b>'+Number(me.tay||0)+' Tay</b> • 🔥 Стрик: <b>'+stk+'</b> (скидка '+Math.min(30,stk*5)+'%)</div></div>';
  h+='<div class="r"><button class="t" onclick="openNotebooks()">📓 Мои тетради</button><button class="t" onclick="checkSchPing()">📶 Пинг</button></div><div id="schPingRes" class="isub" style="text-align:center;margin-bottom:8px"></div>';
  if(["director","vice","teacher"].includes(me.role)||isDir(uL)){
    h+='<button class="btn" style="margin-bottom:8px" onclick="openAdminPanel()">⚙️ Панель управления школой</button>';
  }
  h+='<button class="t" style="width:100%;color:var(--bad)" onclick="localStorage.clear();location.reload()">🚪 Выйти из аккаунта</button>';
  $("mainView").innerHTML=h;
};
async function checkSchPing(){
  let t0=Date.now();$("schPingRes").textContent="Проверка связи...";
  let r=await sb("sch_users?limit=1");
  $("schPingRes").innerHTML=r?'✅ Сервер школы онлайн • Пинг: <b>'+(Date.now()-t0)+' мс</b>':'❌ Нет связи с сервером';
}

const _origAdmin=window.openAdminPanel;
window.openAdminPanel=function(){
  _origAdmin();
  let b=$("mainView"),isBoss=(dbU[uL]?.role==="director")||isDir(uL);
  b.querySelectorAll(".box").forEach(card=>{
    let m=card.innerHTML.match(/@([a-z0-9_]+)/);if(!m)return;
    let lg=m[1];
    let row=document.createElement("div");row.className="r";row.style.marginTop="6px";
    row.innerHTML='<button class="t" style="padding:5px" onclick="openNotebooks(\''+lg+'\')">📓 Тетради</button>'+(isBoss&&!isDir(lg)?'<button class="t" style="padding:5px;color:var(--bad)" onclick="expelStud(\''+lg+'\')">🚫 Выгнать из школы</button>':'');
    card.appendChild(row);
  });
};
async function expelStud(lg){
  let rsn=prompt("Укажите причину отчисления из школы:");if(rsn===null)return;
  await sb("sch_users?l=eq."+encodeURIComponent(lg),"PATCH",{role:"expelled",note:rsn||"Нарушение устава школы"});
  toast("🚫 Ученик отчислен из школы");await syncSchool();openAdminPanel();
}

const _origSyncAllSch=window.syncSchool;
window.syncSchool=async function(){
  await _origSyncAllSch();
  let me=dbU[uL];
  if(me&&me.role==="expelled"){
    let rsn=me.note||"Нарушение устава школы";localStorage.clear();
    $("appScr").innerHTML='<div class="auth"><div class="logo">🚫</div><h2>Вы отчислены из школы</h2><p class="isub" style="margin-top:8px;color:#ff8a80">Причина: <b>'+esc(rsn)+'</b></p><button class="btn" style="margin-top:16px" onclick="location.reload()">На экран входа</button></div>';
    return;
  }
  await checkOverdueHw();
};
// === ОБНОВЛЕНИЕ SCH3.JS: 50+ ТЕМ, ЧИСТЫЕ ЧАТЫ, ДАТЫ ОЦЕНОК И ЗАДЕРЖКА ПРОВЕРКИ ===
const EXTRA_SUBJS=["Английский язык","ОБЖ","Технология","Музыка","Черчение","Астрономия","Экономика"];
const _origGetSubjs=window.getSubjs;
window.getSubjs=function(clsNum){
  let base=_origGetSubjs(clsNum),n=Number(clsNum||1);
  if(n<=4)return base.concat(["Английский язык","Музыка","Технология"]);
  if(n<=8)return base.concat(["Английский язык","ОБЖ","Технология","Музыка"]);
  return base.concat(["Английский язык","ОБЖ","Астрономия","Экономика","Черчение"]);
};

const _origPickTopic=window.pickTopic;
window.pickTopic=function(subj,cls){
  let b=LESSONS_BANK[subj];
  if(b){
    let tier=cls<=4?"low":cls<=7?"mid":"high";
    let arr=b[tier]||b.low;
    if(arr&&arr.length>1)return arr[Math.floor(Math.random()*arr.length)];
  }
  let a=5+Math.floor(Math.random()*45),k=2+Math.floor(Math.random()*19),v=1+Math.floor(Math.random()*40);
  if(["Математика","Алгебра","Геометрия","Физика","Химия","Информатика","Экономика"].includes(subj)){
    let ops=[
      {t:subj+": Вычисления и формулы №"+v,c:"Пример разбора: "+a+" × "+k+" + "+v+" = "+(a*k+v),q:"Вычислите: "+a+" × "+k+" + "+v,a:String(a*k+v),hw:"Решить задачи №"+v+"–"+(v+4)+" по теме «"+subj+"»"},
      {t:subj+": Уравнения и задачи №"+(v+10),c:"Если x + "+a+" = "+(a+k)+", то x = "+k,q:"Найдите x: x + "+a+" = "+(a+k),a:String(k),hw:"Составить и решить 3 уравнения по образцу №"+v},
      {t:subj+": Пропорции и величины №"+(v+20),c:"Величина A = "+(a*2)+", величина B = "+a+". Отношение A/B = 2",q:"Чему равно "+(a*3)+" разделить на "+a+"?",a:"3",hw:"Выполнить самостоятельный расчёт по варианту №"+k}
    ];
    return ops[Math.floor(Math.random()*ops.length)];
  }
  const facts={
    "История":[["Куликовская битва","1380"],["Отмена крепостного права","1861"],["Первый полёт человека в космос","1961"],["Основание Санкт-Петербурга","1703"],["Ледовое побоище","1242"]],
    "Биология":[["Главный орган кровеносной системы","сердце"],["Зелёный пигмент растений","хлорофилл"],["Наука о животных","зоология"],["Наука о растениях","ботаника"],["Самая крупная кость человека","бедренная"]],
    "География":[["Самое глубокое озеро мира","байкал"],["Самая длинная река России","обь"],["Столица России","москва"],["Самый холодный материк","антарктида"],["Самый большой океан","тихий"]],
    "Английский язык":[["Перевод слова 'Школа' на английский","school"],["Перевод слова 'Книга' на английский","book"],["Перевод слова 'Учитель' на английский","teacher"],["Перевод слова 'Друг' на английский","friend"],["Перевод слова 'Время' на английский","time"]],
    "Астрономия":[["Ближайшая к Солнцу планета","меркурий"],["Самая большая планета Солнечной системы","юпитер"],["Естественный спутник Земли","луна"],["Четвёртая планета от Солнца","марс"],["Звезда в центре нашей системы","солнце"]]
  };
  let pool=facts[subj]||[["Ключевое понятие темы №"+v,"верно"],["Основное правило параграфа №"+k,"да"],["Главный термин урока №"+a,"знаю"]];
  let item=pool[Math.floor(Math.random()*pool.length)];
  return {t:subj+": "+item[0]+" (урок №"+v+")",c:"Запомните: "+item[0]+" — "+item[1]+".",q:"Укажите ответ по теме «"+item[0]+"»:",a:item[1],hw:"Изучить параграф №"+v+" ("+item[0]+") и выписать основные термины"};
};

window.openSubjCard=function(subj){
  let me=dbU[uL]||{},myCls=String(me.cls_num)+String(me.cls_let),now=srvNow();
  let sg=grades.filter(g=>g.u_l===uL&&Number(g.qtr)===Number(selQtr)&&g.subj===subj);
  let savg=calcAvg(uL,selQtr,subj);
  let shw=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&w.subj===subj).slice(0,10);

  let h='<h3>📘 '+esc(subj)+'</h3><p class="isub" style="margin:4px 0 8px">Средний балл по предмету: <b>'+(savg?savg.toFixed(2):"—")+'</b></p>';
  h+='<div class="lbl">📚 Домашние задания (до 10 последних)</div>';
  if(!shw.length)h+='<div class="box"><span class="isub">ДЗ нет</span></div>';
  shw.forEach(w=>{
    let done=(w.done_by||[]).includes(uL),failed=(w.done_by||[]).includes("FAIL_"+uL);
    let dt=new Date(Number(w.created_at||now)).toLocaleDateString("ru-RU",{day:"numeric",month:"short"});
    let isDebt=!done&&!failed&&(now-Number(w.created_at||0)>3600000);
    h+='<div class="box" style="border-color:'+(done?'var(--ok)':failed||isDebt?'var(--bad)':'var(--brd)')+'"><div style="display:flex;justify-content:space-between;align-items:center"><b>'+esc(w.title)+' <span class="isub" style="display:inline">('+dt+')</span></b>';
    if(failed)h+='<span style="color:var(--bad);font-size:11px;font-weight:700">❌ Просрочено (2)</span>';
    else h+='<button class="t" style="flex:none;padding:4px 8px;font-size:11px;'+(done?'color:var(--ok);border-color:var(--ok)':'')+'" onclick="openSubmitHw(\''+w.id+'\',\''+esc(subj)+'\')">'+(done?'✅ Сдано':isDebt?'⚠️ Долг ДЗ':'Сдать ДЗ')+'</button>';
    h+='</div>'+(w.descr?'<p class="isub" style="margin-top:4px;color:var(--txt)">'+esc(w.descr)+'</p>':'')+'</div>';
  });

  h+='<div class="lbl">📊 Оценки, вес заданий и причины</div>';
  if(!sg.length)h+='<div class="box"><span class="isub">Оценок пока нет</span></div>';
  sg.forEach(g=>{
    let v=String(g.val),raw=String(g.by_who||"Учитель");
    let parts=raw.split("•"),teacher=parts[0].trim()==="ИИ-учитель"?rndTeacher():parts[0].trim();
    let rsn=parts[1]?parts[1].trim():(v==="2"||v==="1"?"Нарушение дисциплины на уроке":v==="3"?"Неполный ответ на уроке":"");
    let work=String(g.tp||"").startsWith("OVERDUE_")?"Просрочка ДЗ":g.tp;
    let gDate=new Date(Number(g.created_at||now)).toLocaleDateString("ru-RU",{day:"numeric",month:"short"});
    h+='<div class="box" style="padding:9px"><div>'+gBadge(g)+' <b>'+esc(work)+'</b> • вес <b>×'+Number(g.weight||1)+'</b> • <span class="isub" style="display:inline">'+gDate+'</span></div>';
    h+='<div class="isub" style="margin-top:4px;color:var(--txt)">👨‍🏫 Вёл урок: <b>'+esc(teacher)+'</b></div>';
    if(!["5","4"].includes(v)&&rsn)h+='<div class="isub" style="margin-top:2px;color:#ff8a80">Причина: '+esc(rsn)+'</div>';
    h+='</div>';
  });
  h+='<button class="t" style="width:100%;margin-top:8px" onclick="closeModal(\'mainMod\')">Закрыть</button>';
  $("modBody").innerHTML=h;openModal("mainMod");
};
function openSubmitHw(hwId,subj){
  let w=hws.find(x=>x.id===hwId);if(!w)return;
  let me=dbU[uL]||{};
  let h='<h3>📝 Сдача ДЗ: '+esc(subj)+'</h3><div class="box"><b>'+esc(w.title)+'</b><p class="isub" style="margin-top:5px;color:var(--txt)">'+esc(w.descr)+'</p></div>';
  h+='<textarea id="hwAnsTxt" rows="3" placeholder="Напишите решение или ответ на домашнее задание..."></textarea>';
  h+='<button class="btn" style="margin-bottom:6px" onclick="confirmSubmitHw(\''+hwId+'\',\''+esc(subj)+'\')">✅ Отправить на проверку</button><button class="t" style="width:100%" onclick="openSubjCard(\''+esc(subj)+'\')">Назад</button>';
  $("modBody").innerHTML=h;
}
async function confirmSubmitHw(hwId,subj){
  let ans=($("hwAnsTxt")?.value||"").trim();if(ans.length<2)return toast("Напишите ответ на ДЗ!");
  let w=hws.find(x=>x.id===hwId);if(!w)return;
  let arr=(w.done_by||[]).filter(x=>x!==uL).concat([uL]);
  await sb("sch_hw?id=eq."+encodeURIComponent(hwId),"PATCH",{done_by:arr});
  let me=dbU[uL]||{},books=getBooksObj(me);
  if(!books[subj])books[subj]=[];
  books[subj].push({dt:"ДЗ ("+new Date(srvNow()).toLocaleDateString("ru-RU")+")",t:w.title+" → Ответ: "+ans});
  await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{note:JSON.stringify(books)});
  toast("✅ ДЗ сдано и записано в тетрадь!");await syncSchool();openSubjCard(subj);
}

window.tickBotLesson=function(){
  if(!botSess){clearInterval(window._botTick);return;}
  let now=srvNow(),left=Math.max(0,Math.floor((botSess.endAt-now)/1000));
  let el=$("botTimer");if(el)el.textContent=String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0");

  if(!botSess.checkedMates&&botSess.waitEnd&&now>=botSess.waitEnd){
    botSess.checkedMates=true;
    let me=dbU[uL]||{},myCls=String(me.cls_num)+String(me.cls_let),qtr=getCurQtr();
    let mates=Object.values(dbU).filter(u=>u&&u.role==="student"&&u.l!==uL&&(u.cls_num+u.cls_let)===myCls&&(now-Number(u.on||0)>50000));
    mates.forEach(m=>{
      sb("sch_grades","POST",{id:"G_"+now+"_"+m.l,u_l:m.l,subj:botSess.subj,val:"Н",weight:1.0,tp:"Урок",qtr,by_who:botSess.tName+" • Отсутствовал на уроке",created_at:now});
    });
    if(mates.length){botSess.log.push("📋 Перекличка окончена: отсутствующим поставлено Н.");paintBotLesson();}
  }

  if(left<=59&&!botSess.hwGiven){
    botSess.hwGiven=true;
    if(botSess.subjCount>=1){
      let me=dbU[uL]||{},cls=String(me.cls_num)+String(me.cls_let);
      let sSubj=botSess.subj,sTName=botSess.tName,sTop=botSess.top;
      botSess.log.push("📚 Домашнее задание будет опубликовано в электронном дневнике через 2 минуты после проверки!");
      setTimeout(()=>{
        sb("sch_hw","POST",{id:"HW_"+srvNow(),cls,subj:sSubj,title:sTName+": "+sTop.t,descr:sTop.hw,done_by:[],created_at:srvNow()});
        toast("📚 Появилось новое ДЗ по предмету «"+sSubj+"»!");
      },120000);
      paintBotLesson();
    }
  }
  if(!botSess.copied&&now-botSess.lastAct>45000){
    botSess.lastAct=now;botSess.warns++;
    if(botSess.warns<=3){botSess.log.push("⚠️ Предупреждение "+botSess.warns+"/3: @"+uL+", почему не пишем в тетрадь?!");paintBotLesson();}
    else{botSess.log.push("❌ Вы бездействовали весь урок!");finishBotLesson("2","Бездействие на уроке");return;}
  }
  if(left<=0)finishBotLesson(botSess.answered?"5":null,"Не выполнен опрос на уроке");
};

window.finishBotLesson=async function(val,rsn=""){
  let s=botSess;botSess=null;clearInterval(window._botTick);if(!s)return;
  let me=dbU[uL]||{},qtr=getCurQtr(),myCls=String(me.cls_num)+String(me.cls_let);
  if(s.mode==="Контрольная работа"){
    await postAutoNews("Контрольная "+myCls,"В "+myCls+" классе прошла контрольная работа по предмету «"+s.subj+"»! Результаты скоро появятся в электронном дневнике!");
  }
  if(!val){toast("🎓 Урок окончен!");await syncSchool();goTab(0);return;}
  toast("⏳ "+s.tName+" забрал(а) работу на проверку — оценка появится в дневнике через 2 минуты!");
  goTab(0);
  setTimeout(async()=>{
    let fresh=dbU[uL]||me,finalVal=val;
    if((finalVal==="2"||finalVal==="1")&&Array.isArray(fresh.inv)&&fresh.inv.includes("anti2")){
      finalVal="3";let inv=fresh.inv.filter(x=>x!=="anti2");
      await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{inv});toast("🛡️ Сработала Анти-Двойка!");
    }
    let reasonTxt=(finalVal==="5"||finalVal==="4")?s.tName:(s.tName+" • "+(rsn||"Ошибки при ответе на уроке"));
    await sb("sch_grades","POST",{id:"G_"+srvNow(),u_l:uL,subj:s.subj,val:finalVal,weight:s.w,tp:s.mode,qtr,by_who:reasonTxt,created_at:srvNow()});
    let stk=Number(localStorage.getItem("ts_streak_"+uL)||0);
    if(["5","4","3"].includes(finalVal))stk++;else stk=0;
    localStorage.setItem("ts_streak_"+uL,String(stk));
    let delta=Number((cfg.rew&&cfg.rew[finalVal])||0);
    await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{tay:Math.max(0,Number(fresh.tay||0)+delta)});
    toast("📓 Проверено! Оценка "+finalVal+" по предмету «"+s.subj+"» выставлена в дневник!");
    await syncSchool();
  },120000);
};
window.openTeacherDesk=function(){
  let clsOpts="";
  for(let c=1;c<=11;c++)["А","Б","В","Г"].forEach(l=>clsOpts+='<option value="'+c+l+'">'+c+l+' класс</option>');
  let todayStr=new Date(srvNow()).toISOString().slice(0,10);
  let h='<h3>👨‍🏫 Пульт Учителя / Директора</h3>';
  h+='<div class="box"><div class="lbl" style="margin-top:0">1. Выберите класс и предмет</div><div class="r"><select id="tdCls" style="margin:0" onchange="updTdSubjs()">'+clsOpts+'</select><select id="tdSubj" style="margin:0"></select></div>';
  h+='<div class="lbl">2. Подсказки (50+ вариантов от класса)</div><div class="r"><button class="t" onclick="genTdHint(\'c\')">💡 Тема</button><button class="t" onclick="genTdHint(\'q\')">🧮 Пример</button><button class="t" onclick="genTdHint(\'hw\')">📚 ДЗ</button></div>';
  h+='<textarea id="tdText" rows="3" placeholder="Текст объяснения, пример или задание для тетради..."></textarea>';
  h+='<div class="r"><button class="btn" onclick="startLiveLesson()">🔴 Начать урок / Отправить</button><button class="t" onclick="forceWriteAll()">✍️ Заставить писать</button></div></div>';
  h+='<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><div class="lbl" style="margin:0">3. Журнал и монитор класса</div><button class="t" style="flex:none;padding:4px 9px;font-size:11px" onclick="syncSchool().then(paintTdStuds)">🔄 Обновить класс</button></div>';
  h+='<div class="r"><select id="tdVal" style="margin:0"><option value="5">5 (Отлично)</option><option value="4">4 (Хорошо)</option><option value="3">3 (Удовл.)</option><option value="2">2 (Неуд.)</option><option value="1">1 (Кол)</option><option value="Н">Н (Не был)</option><option value="П">П (Прогул)</option></select><select id="tdW" style="margin:0"><option value="1.0">Урок (×1.0)</option><option value="1.5">Самост. (×1.5)</option><option value="2.0">Контр. (×2.0)</option></select></div>';
  h+='<div class="lbl">Дата оценки (можно поставить за прошлый день)</div><input id="tdDate" type="date" value="'+todayStr+'">';
  h+='<div id="tdStuds"></div></div>';
  h+='<button class="t" style="width:100%" onclick="endLiveLesson()">⏹ Завершить живой урок</button>';
  $("mainView").innerHTML=h;updTdSubjs();
  clearInterval(window._tdLiveLoop);
  window._tdLiveLoop=setInterval(()=>{if($("tdStuds"))syncSchool().then(paintTdStuds);else clearInterval(window._tdLiveLoop);},2500);
};

window.endLiveLesson=async function(){
  let live=cfg.liveLesson,w=Number($("tdW")?.value||1);
  if(live&&(w===2||String(live.task||"").toLowerCase().includes("контрольн"))){
    await postAutoNews("Контрольная "+live.cls,"В "+live.cls+" классе прошла контрольная работа по предмету «"+live.subj+"»! Результаты скоро появятся в электронном дневнике!");
  }
  cfg.liveLesson=null;await sb("sch_cfg?id=eq.main","PATCH",{data:cfg});
  toast("🔔 Урок завершён");goTab(1);
};

window.paintTdStuds=function(){
  let cls=$("tdCls")?.value||"1А",subj=$("tdSubj")?.value||"",box=$("tdStuds");if(!box)return;
  let list=Object.values(dbU).filter(u=>u&&u.role==="student"&&(u.cls_num+u.cls_let)===cls);
  box.innerHTML=list.map(u=>{
    let books=getBooksObj(u),arr=books[subj]||[],lastRec=arr.length?arr[arr.length-1].t:"";
    let st=u.writing?"✍️ пишет...":lastRec?"✅ написал в тетрадь":"💤 бездействует";
    return '<div class="item" style="flex-direction:column;align-items:stretch"><div style="display:flex;justify-content:space-between"><b>'+esc(u.d)+' <span class="isub" style="display:inline">('+st+')</span></b><button class="btn" style="width:auto;padding:4px 10px;font-size:12px" onclick="putGrade(\''+u.l+'\')">Поставить</button></div>'+(lastRec?'<div class="isub" style="margin-top:4px;color:var(--txt)">📓 '+esc(subj)+': '+esc(lastRec)+'</div>':'')+'</div>';
  }).join("")||'<div class="isub">В этом классе пока нет учеников</div>';
};

window.putGrade=async function(stLogin){
  let subj=$("tdSubj").value,val=$("tdVal").value,w=Number($("tdW").value||1),qtr=getCurQtr();
  let tp=w===2?"Контрольная":w===1.5?"Самостоятельная":"Урок";
  let dtVal=$("tdDate")?.value,ts=dtVal?Date.parse(dtVal+"T12:00:00"):srvNow();
  let myNick=(dbU[uL]&&dbU[uL].d)||uL;
  let rsn=["3","2","1","Н","П"].includes(val)?(myNick+" • Выставлено учителем на уроке"):myNick;
  await sb("sch_grades","POST",{id:"G_"+srvNow()+"_"+Math.floor(Math.random()*99),u_l:stLogin,subj,val,weight:w,tp,qtr,by_who:rsn,created_at:ts||srvNow()});
  let st=dbU[stLogin];
  if(st&&cfg.rew&&cfg.rew[val])await sb("sch_users?l=eq."+encodeURIComponent(stLogin),"PATCH",{tay:Math.max(0,Number(st.tay||0)+Number(cfg.rew[val]))});
  toast("✅ Выставлено: "+val+" ("+subj+")");await syncSchool();paintTdStuds();
};

window.saveLiveNote=async function(){
  let txt=$("stLiveNote").value.trim(),live=cfg.liveLesson;if(!txt||!live)return;
  let me=dbU[uL]||{},books=getBooksObj(me);
  if(!books[live.subj])books[live.subj]=[];
  books[live.subj].push({dt:new Date(srvNow()).toLocaleDateString("ru-RU"),t:txt});
  await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{note:JSON.stringify(books),writing:false});
  toast("✅ Записано в тетрадь по предмету «"+live.subj+"»!");
};
(function(){
  let lastSys=Number(localStorage.getItem("ts_sys_bot24")||0);
  if(Date.now()-lastSys>86400000){
    localStorage.setItem("ts_sys_bot24",String(Date.now()));
    setTimeout(()=>{if(uL)sb("sch_news","POST",{id:"CHAT_class_"+srvNow(),title:"🤖 Школьный бот",body:"Напоминание: проверьте домашние задания и долги в электронном дневнике!",auto_tp:true,created_at:srvNow()});},5000);
  }
})();

let _tmpImg="";
function pickSchImg(input,prevId){
  let f=input.files&&input.files[0];if(!f)return;
  let rd=new FileReader();
  rd.onload=e=>{
    let img=new Image();
    img.onload=()=>{
      let c=document.createElement("canvas"),max=520,k=Math.min(1,max/Math.max(img.width,img.height));
      c.width=img.width*k;c.height=img.height*k;c.getContext("2d").drawImage(img,0,0,c.width,c.height);
      _tmpImg=c.toDataURL("image/jpeg",0.72);
      let p=$(prevId);if(p)p.innerHTML='<img src="'+_tmpImg+'" style="max-width:100%;border-radius:10px;margin-top:6px">';
    };
    img.src=e.target.result;
  };
  rd.readAsDataURL(f);
}
function splitImg(txt){
  let s=String(txt||""),idx=s.indexOf("|||IMG:");
  return idx<0?{t:s,img:""}:{t:s.slice(0,idx),img:s.slice(idx+7)};
}
window.renderSchool=function(){
  let me=dbU[uL]||{},isStaff=["director","vice","teacher"].includes(me.role)||isDir(uL);
  let allChat=news.filter(n=>String(n.id).startsWith("CHAT_")&&n.title!=="Одноклассник");
  let unr=Math.max(0,allChat.length-_readChatCnt);
  $("hdrTitle").textContent="🏫 Школа";$("hdrRight").innerHTML='<span class="pill">'+getCurQtr()+' четв.</span>';
  let h='<div class="r"><button class="t'+(_schSubTab===0?' a':'')+'" onclick="_schSubTab=0;renderSchool()">📰 Новости</button><button class="t'+(_schSubTab===3?' a':'')+'" onclick="_schSubTab=3;_readChatCnt='+allChat.length+';localStorage.setItem(\'ts_rcnt\',\''+allChat.length+'\');renderSchool()">💬 Чаты'+(unr?' ('+unr+')':'')+'</button><button class="t'+(_schSubTab===1?' a':'')+'" onclick="_schSubTab=1;renderSchool()">🍽 Обеды</button><button class="t'+(_schSubTab===2?' a':'')+'" onclick="_schSubTab=2;renderSchool()">🏆 Топ</button></div>';

  if(_schSubTab===3){
    h+='<div class="r"><button class="t'+(_chatRoom==="class"?' a':'')+'" onclick="_chatRoom=\'class\';renderSchool()">🏫 Классный чат</button><button class="t'+(_chatRoom==="stud"?' a':'')+'" onclick="_chatRoom=\'stud\';renderSchool()">🎒 Чат учеников</button></div>';
    let msgs=allChat.filter(n=>String(n.id).startsWith("CHAT_"+_chatRoom+"_")).slice().reverse();
    h+='<div class="box" style="max-height:260px;overflow-y:auto">';
    msgs.forEach(m=>{
      let canDel=isStaff||m.title===me.d,dt=new Date(Number(m.created_at||srvNow())).toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"});
      h+='<div style="padding:6px 0;border-bottom:1px solid var(--brd)"><div style="display:flex;justify-content:space-between;font-size:12px"><b>'+esc(m.title)+' <span class="isub" style="display:inline">'+dt+'</span></b><div><span style="cursor:pointer;margin-right:8px" onclick="navigator.clipboard&&navigator.clipboard.writeText(\''+esc(m.body)+'\');toast(\'📋 Скопировано\')">📋</span>'+(canDel?'<span style="cursor:pointer;color:var(--bad)" onclick="sb(\'sch_news?id=eq.'+m.id+'\',\'DELETE\').then(()=>syncSchool())">🗑</span>':'')+'</div></div><div style="font-size:13px;margin-top:2px">'+esc(m.body)+'</div></div>';
    });
    if(!msgs.length)h+='<div class="isub" style="text-align:center">Сообщений пока нет — напишите первым!</div>';
    h+='</div><div class="r"><input id="schChatIn" placeholder="Написать в чат..." style="margin:0"><button class="btn" style="width:auto" onclick="sendSchChat()">➤</button></div>';
    $("mainView").innerHTML=h;return;
  }
  if(_schSubTab===0){
    let feed=news.filter(n=>!String(n.id).startsWith("CHAT_"));
    h+=feed.map(n=>{
      let sp=splitImg(n.body),dt=new Date(Number(n.created_at||srvNow())).toLocaleString("ru-RU",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});
      return '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center"><b>'+esc(n.title)+'</b><div style="display:flex;align-items:center;gap:6px"><span class="isub">'+dt+'</span>'+(n.auto_tp?'<span class="pill" style="font-size:10px">Авто</span>':'')+(isStaff?'<span style="cursor:pointer;color:var(--bad)" onclick="sb(\'sch_news?id=eq.'+n.id+'\',\'DELETE\').then(()=>syncSchool())">🗑</span>':'')+'</div></div><p class="isub" style="margin-top:5px;color:var(--txt)">'+esc(sp.t)+'</p>'+(sp.img?'<img src="'+sp.img+'" style="max-width:100%;border-radius:10px;margin-top:7px">':'')+'</div>';
    }).join("")||'<div class="isub" style="text-align:center;padding:20px">Новостей пока нет</div>';
  }else if(_schSubTab===1){
    h+='<div class="box"><h3>🍽 Расписание обедов и меню</h3><p style="margin-top:8px;line-height:1.5;font-size:14px">'+esc(cfg.lunch)+'</p></div>';
  }else{
    let studs=Object.values(dbU).filter(u=>u&&u.role==="student").map(u=>({u,avg:calcAvg(u.l)})).sort((a,b)=>b.avg-a.avg);
    h+=studs.map((x,i)=>'<div class="item"><b>#'+(i+1)+'</b><div class="imeta"><div class="iname">'+esc(x.u.d)+' <span class="pill" style="font-size:10px">'+x.u.cls_num+x.u.cls_let+'</span></div><div class="isub">💰 '+Number(x.u.tay||0)+' Tay</div></div><span class="pill">'+(x.avg?x.avg.toFixed(2):"—")+'</span></div>').join("");
  }
  $("mainView").innerHTML=h;
};

window.openAdminPanel=function(){
  _tmpImg="";let me=dbU[uL]||{},isBoss=me.role==="director"||isDir(uL),isVice=isBoss||me.role==="vice";
  let clsOpts='<option value="ALL">Все классы</option>';
  for(let c=1;c<=11;c++)["А","Б","В","Г"].forEach(l=>clsOpts+='<option value="'+c+l+'">'+c+l+' класс</option>');
  let allS=Array.from(new Set(getSubjs(1).concat(getSubjs(6),getSubjs(11)))),subjOpts=allS.map(s=>'<option value="'+s+'">'+s+'</option>').join("");
  let h='<h3>⚙️ Управление школой</h3><div class="box"><div class="lbl" style="margin-top:0">📚 Задать домашнее задание (ДЗ)</div><div class="r"><select id="hwClsSel" style="margin:0">'+clsOpts+'</select><select id="hwSubjSel" style="margin:0">'+subjOpts+'</select></div><input id="hwTitle" placeholder="Тема задания"><textarea id="hwDesc" rows="2" placeholder="Описание ДЗ..."></textarea><label class="t" style="display:block;text-align:center;margin-bottom:8px;cursor:pointer">🖼 Картинка к ДЗ<input type="file" accept="image/*" style="display:none" onchange="pickSchImg(this,\'hwImgPrev\')"></label><div id="hwImgPrev"></div><button class="btn" onclick="addAdminHw2()">Опубликовать ДЗ</button></div>';
  if(isVice)h+='<div class="box"><div class="lbl" style="margin-top:0">📰 Новость и 🍽 Столовая</div><input id="nwTitle" placeholder="Заголовок новости"><textarea id="nwBody" rows="2" placeholder="Текст новости..."></textarea><label class="t" style="display:block;text-align:center;margin-bottom:8px;cursor:pointer">🖼 Картинка к новости<input type="file" accept="image/*" style="display:none" onchange="pickSchImg(this,\'nwImgPrev\')"></label><div id="nwImgPrev"></div><button class="btn" style="margin-bottom:8px" onclick="addAdminNews2()">Опубликовать новость</button><div class="lbl">Расписание обедов</div><input id="lunchIn" value="'+esc(cfg.lunch||"")+'"><button class="t" style="width:100%" onclick="saveLunch()">Сохранить расписание обедов</button></div>';
  if(isBoss)h+='<div class="box"><div class="lbl" style="margin-top:0">💰 Экономика: награды Tay за оценки</div><div class="r"><div><div class="isub">За 5 (Tay)</div><input id="rw5" type="number" value="'+Number(cfg.rew?.[5]||120)+'" style="margin:0"></div><div><div class="isub">За 4 (Tay)</div><input id="rw4" type="number" value="'+Number(cfg.rew?.[4]||70)+'" style="margin:0"></div><div><div class="isub">За 2 (штраф)</div><input id="rw2" type="number" value="'+Number(cfg.rew?.[2]||-50)+'" style="margin:0"></div></div><div class="lbl">🛒 Магазин (часы и мин. балл)</div><div class="r"><div><div class="isub">С (час)</div><input id="shFrom" type="number" value="'+Number(cfg.shopFrom||10)+'" style="margin:0"></div><div><div class="isub">До (час)</div><input id="shTo" type="number" value="'+Number(cfg.shopTo||20)+'" style="margin:0"></div><div><div class="isub">Мин. балл</div><input id="shAvg" type="number" step="0.1" value="'+Number(cfg.minAvg||3.8)+'" style="margin:0"></div></div><button class="btn" onclick="saveBossCfg()">Сохранить экономику</button></div>';
  h+='<div class="lbl">👥 Люди: перевод, тетради и роли</div>';
  Object.values(dbU).forEach(u=>{
    h+='<div class="box" style="padding:9px;font-size:12px"><b>'+esc(u.d)+'</b> (@'+esc(u.l)+') • <b>'+u.cls_num+u.cls_let+'</b> • <b>'+esc(u.role)+'</b>';
    if(isVice)h+='<div class="r" style="margin-top:6px"><input id="mvC_'+u.l+'" type="number" min="1" max="11" value="'+u.cls_num+'" style="margin:0"><select id="mvL_'+u.l+'" style="margin:0">'+["А","Б","В","Г"].map(x=>'<option'+(u.cls_let===x?' selected':'')+'>'+x+'</option>').join("")+'</select><button class="t" style="flex:none" onclick="moveStud(\''+u.l+'\')">Перевести</button></div>';
    if(isBoss&&!isDir(u.l))h+='<div class="r" style="margin-top:4px"><button class="t" style="padding:5px" onclick="setRole(\''+u.l+'\',\'student\')">Ученик</button><button class="t" style="padding:5px" onclick="setRole(\''+u.l+'\',\'teacher\')">Учитель</button><button class="t" style="padding:5px" onclick="setRole(\''+u.l+'\',\'vice\')">Помощник</button></div>';
    h+='<div class="r" style="margin:4px 0 0"><button class="t" style="padding:5px" onclick="openNotebooks(\''+u.l+'\')">📓 Тетради</button>'+(isBoss&&!isDir(u.l)?'<button class="t" style="padding:5px;color:var(--bad)" onclick="expelStud(\''+u.l+'\')">🚫 Выгнать</button>':'')+'</div></div>';
  });
  h+='<button class="t" style="width:100%" onclick="renderProfile()">Назад в профиль</button>';$("mainView").innerHTML=h;
};
async function addAdminHw2(){let cls=$("hwClsSel").value,subj=$("hwSubjSel").value,title=$("hwTitle").value.trim(),descr=$("hwDesc").value.trim()+(_tmpImg?"|||IMG:"+_tmpImg:"");if(!title)return toast("Введите тему ДЗ");await sb("sch_hw","POST",{id:"HW_"+srvNow(),cls,subj,title,descr,done_by:[],created_at:srvNow()});_tmpImg="";toast("✅ ДЗ опубликовано для "+cls);await syncSchool();}
async function addAdminNews2(){let title=$("nwTitle").value.trim(),body=$("nwBody").value.trim()+(_tmpImg?"|||IMG:"+_tmpImg:"");if(!title||!$("nwBody").value.trim())return toast("Заполните заголовок и текст");await sb("sch_news","POST",{id:"N_"+srvNow(),title,body,auto_tp:false,created_at:srvNow()});_tmpImg="";toast("✅ Новость опубликована");await syncSchool();}
// === ЧЕСТНЫЕ 24 ЧАСА НА СДАЧУ ДЗ ДО ПОЯВЛЕНИЯ ДОЛГА ===
window.renderDiary=function(){
  let me=dbU[uL]||{},curQ=getCurQtr(),myCls=String(me.cls_num)+String(me.cls_let),now=srvNow();
  $("hdrTitle").innerHTML='📓 Дневник <span class="pill">'+esc(myCls)+'</span>';
  $("hdrRight").innerHTML='<button class="t" style="padding:5px 9px;font-size:12px" onclick="openNotebooks()">📓 Тетради</button><span class="pill">💰 '+Number(me.tay||0)+'</span>';

  let qTabs='<div style="display:flex;gap:5px;overflow-x:auto;padding-bottom:6px;margin-bottom:8px">';
  for(let q=1;q<=7;q++){
    let dur=(q===3||q===5)?"2 нед.":"1 нед.";
    qTabs+='<button class="t'+(selQtr===q?' a':'')+'" style="flex:none;padding:6px 10px;font-size:12px" onclick="selQtr='+q+';renderDiary()">'+q+' четв. ('+dur+')'+(q===curQ?' •':'')+'</button>';
  }
  qTabs+='</div>';

  let avgAll=calcAvg(uL,selQtr);
  let debts=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&!(w.done_by||[]).includes(uL)&&!(w.done_by||[]).includes("FAIL_"+uL)&&(now-Number(w.created_at||0)>86400000)).length;
  let h=qTabs+'<div class="box" style="display:flex;justify-content:space-between;align-items:center"><div><div class="isub">Общий балл ('+selQtr+' четв.) • Долгов ДЗ: <b style="color:'+(debts?'var(--bad)':'var(--ok)')+'">'+debts+'</b></div><b style="font-size:20px">'+(avgAll?avgAll.toFixed(2):"—")+'</b></div><div style="text-align:right"><div class="isub">Итог четверти</div><b style="font-size:18px;color:var(--acc)">'+(avgAll?Math.round(avgAll):"—")+'</b></div></div>';

  let subjs=getSubjs(me.cls_num);
  h+='<div class="lbl">Предметы (нажмите для подробностей)</div>';
  subjs.forEach(s=>{
    let sg=grades.filter(g=>g.u_l===uL&&Number(g.qtr)===Number(selQtr)&&g.subj===s);
    let savg=calcAvg(uL,selQtr,s);
    let sDebt=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&w.subj===s&&!(w.done_by||[]).includes(uL)&&!(w.done_by||[]).includes("FAIL_"+uL)&&(now-Number(w.created_at||0)>86400000)).length;
    let sAct=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&w.subj===s&&!(w.done_by||[]).includes(uL)&&!(w.done_by||[]).includes("FAIL_"+uL)&&(now-Number(w.created_at||0)<=86400000)).length;
    let badges=sg.map(g=>gBadge(g)).join(" ")||'<span class="isub">Нет оценок</span>';
    let tag=sDebt?' <span style="color:var(--bad);font-size:11px">⚠️ Долг ДЗ ('+sDebt+')</span>':sAct?' <span style="color:var(--acc);font-size:11px">📚 ДЗ ('+sAct+')</span>':'';
    h+='<div class="box" style="padding:10px;cursor:pointer" onclick="openSubjCard(\''+esc(s)+'\')"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><b>'+esc(s)+tag+'</b><span class="pill">'+(savg?savg.toFixed(2):"—")+'</span></div><div style="display:flex;gap:5px;flex-wrap:wrap">'+badges+'</div></div>';
  });
  $("mainView").innerHTML=h;
};

const _origSubjCard24=window.openSubjCard;
window.openSubjCard=function(subj){
  _origSubjCard24(subj);
  let me=dbU[uL]||{},myCls=String(me.cls_num)+String(me.cls_let),now=srvNow();
  let shw=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&w.subj===subj).slice(0,10);
  let cards=$("modBody").querySelectorAll(".box");
  shw.forEach((w,i)=>{
    if(!cards[i])return;
    let done=(w.done_by||[]).includes(uL),failed=(w.done_by||[]).includes("FAIL_"+uL),age=now-Number(w.created_at||0);
    if(!done&&!failed&&age<=86400000){
      cards[i].style.borderColor="var(--acc)";
      let btn=cards[i].querySelector("button");if(btn)btn.textContent="Сдать ДЗ";
      let leftH=Math.max(1,Math.ceil((86400000-age)/3600000));
      let info=document.createElement("div");info.className="isub";info.style.cssText="margin-top:4px;color:var(--acc)";
      info.textContent="⏳ На выполнение осталось: ~"+leftH+" ч. (без долга)";
      cards[i].appendChild(info);
    }
  });
};
// === ПОЛНЫЙ ЦИКЛ ДЗ: ВХОДЯЩИЕ ОТВЕТЫ УЧЕНИКОВ + ОЦЕНКА В 1 КЛИК ===
const _origAdminHwCheck=window.openAdminPanel;
window.openAdminPanel=function(){
  _origAdminHwCheck();
  let b=$("mainView"),box=document.createElement("div");box.className="box";
  let subs=[];
  hws.forEach(w=>{
    (w.done_by||[]).forEach(item=>{
      if(String(item).startsWith("FAIL_")||String(item).startsWith("CHK_"))return;
      let u=dbU[item];if(!u)return;
      let checked=(w.done_by||[]).includes("CHK_"+item);
      let books=getBooksObj(u),arr=books[w.subj]||[];
      let rec=arr.slice().reverse().find(r=>String(r.t||"").includes(w.title));
      let ans=rec?String(rec.t).split("→ Ответ:")[1]||rec.t:"Отмечено выполненным (текст в тетради)";
      subs.push({w,u,ans:ans.trim(),checked});
    });
  });
  let h='<div class="lbl" style="margin-top:0">📥 Сданные ДЗ от учеников ('+subs.length+')</div>';
  if(!subs.length)h+='<div class="isub">Пока никто не сдал ДЗ</div>';
  subs.forEach(s=>{
    h+='<div style="padding:8px 0;border-bottom:1px solid var(--brd)"><div style="display:flex;justify-content:space-between;font-size:12px"><b>'+esc(s.u.d)+' ('+s.u.cls_num+s.u.cls_let+')</b><span class="pill" style="font-size:10px">'+esc(s.w.subj)+'</span></div>';
    h+='<div class="isub" style="margin-top:2px">Задание: <b>'+esc(s.w.title)+'</b></div>';
    h+='<div style="font-size:13px;margin:4px 0;color:var(--txt)">✍️ Ответ: '+esc(s.ans)+'</div>';
    if(s.checked)h+='<div class="isub" style="color:var(--ok)">✅ Проверено и оценено</div>';
    else h+='<div class="r" style="margin:4px 0 0">'+["5","4","3","2"].map(v=>'<button class="t" style="padding:4px" onclick="gradeHwSub(\''+s.w.id+'\',\''+s.u.l+'\',\''+esc(s.w.subj)+'\',\''+v+'\')">'+v+'</button>').join("")+'</div>';
    h+='</div>';
  });
  box.innerHTML=h;b.insertBefore(box,b.children[2]);
};

async function gradeHwSub(hwId,stLogin,subj,val){
  let w=hws.find(x=>x.id===hwId);if(!w)return;
  let myNick=(dbU[uL]&&dbU[uL].d)||uL,qtr=getCurQtr();
  let rsn=["3","2","1"].includes(val)?(myNick+" • Ошибки в домашнем задании"):myNick;
  await sb("sch_grades","POST",{id:"G_"+srvNow()+"_"+Math.floor(Math.random()*99),u_l:stLogin,subj,val,weight:1.0,tp:"Домашнее задание",qtr,by_who:rsn,created_at:srvNow()});
  let st=dbU[stLogin];
  if(st&&cfg.rew&&cfg.rew[val])await sb("sch_users?l=eq."+encodeURIComponent(stLogin),"PATCH",{tay:Math.max(0,Number(st.tay||0)+Number(cfg.rew[val]))});
  let arr=(w.done_by||[]).concat(["CHK_"+stLogin]);
  await sb("sch_hw?id=eq."+encodeURIComponent(hwId),"PATCH",{done_by:arr});
  toast("✅ Оценка "+val+" за ДЗ выставлена!");await syncSchool();openAdminPanel();
}
// === ГАРАНТИРОВАННОЕ СОХРАНЕНИЕ ОЦЕНКИ ЗА ДЗ + СЧЁТЧИК ОЦЕНОК ЗА ЧЕТВЕРТЬ ===
window.gradeHwSub=async function(hwId,stLogin,subj,val){
  let w=hws.find(x=>x.id===hwId);if(!w)return;
  let myNick=(dbU[uL]&&dbU[uL].d)||uL,qtr=selQtr||getCurQtr()||1;
  let rsn=["3","2","1"].includes(val)?(myNick+" • Ошибки в домашнем задании"):myNick;
  let res=await sb("sch_grades","POST",{id:"G_"+srvNow()+"_"+Math.floor(Math.random()*999),u_l:stLogin,subj,val:String(val),weight:1,tp:"Домашнее задание",qtr:Number(qtr),by_who:rsn,created_at:srvNow()});
  if(!res)return toast("❌ Ошибка записи оценки в базу!");
  let st=dbU[stLogin];
  if(st&&cfg.rew&&cfg.rew[val])await sb("sch_users?l=eq."+encodeURIComponent(stLogin),"PATCH",{tay:Math.max(0,Number(st.tay||0)+Number(cfg.rew[val]))});
  let arr=(w.done_by||[]).filter(x=>x!=="CHK_"+stLogin).concat(["CHK_"+stLogin]);
  await sb("sch_hw?id=eq."+encodeURIComponent(hwId),"PATCH",{done_by:arr});
  toast("✅ Оценка "+val+" выставлена в дневник!");await syncSchool();openAdminPanel();
};

const _origDiaryCnt=window.renderDiary;
window.renderDiary=function(){
  _origDiaryCnt();
  let cnt=grades.filter(g=>g.u_l===uL&&Number(g.qtr)===Number(selQtr)).length;
  let sub=$("mainView").querySelector(".box .isub");
  if(sub&&!sub.dataset.cntOk){sub.dataset.cntOk="1";sub.innerHTML+=' • Оценок: <b>'+cnt+' шт.</b>';}
};

const _origAdminLate=window.openAdminPanel;
window.openAdminPanel=function(){
  _origAdminLate();
  let now=srvNow(),box=$("mainView").children[2];if(!box)return;
  hws.forEach(w=>{
    (w.done_by||[]).forEach(item=>{
      if(String(item).startsWith("FAIL_")||String(item).startsWith("CHK_"))return;
      let u=dbU[item];if(!u)return;
      let late=(now-Number(w.created_at||0)>86400000);
      if(late){
        box.querySelectorAll("div").forEach(row=>{
          if(row.innerHTML.includes(esc(u.d))&&row.innerHTML.includes(esc(w.title))&&!row.dataset.lateOk){
            row.dataset.lateOk="1";
            let tag=document.createElement("div");tag.style.cssText="color:var(--bad);font-size:11px;font-weight:700;margin-top:2px";
            tag.textContent="⚠️ Сдано с опозданием (Долг)";row.insertBefore(tag,row.lastElementChild);
          }
        });
      }
    });
  });
};
// === НАСТОЯЩИЕ ОСМЫСЛЕННЫЕ ТЕМЫ И ВОПРОСЫ ДЛЯ ВСЕХ ПРЕДМЕТОВ (БЕЗ ЗАГЛУШЕК) ===
const REAL_TOPICS_EXTRA={
  "Музыка":[
    {t:"Нотная грамота и звукоряд",c:"В музыкальной гамме ровно 7 основных нот: до, ре, ми, фа, соль, ля, си.",q:"Сколько основных нот в музыкальной гамме? (напишите число)",a:"7",hw:"Нарисовать скрипичный ключ и подписать 7 нот на нотном стане"},
    {t:"Русские композиторы-классики",c:"Великий русский композитор П.И. Чайковский написал балет «Щелкунчик».",q:"Напишите фамилию композитора, создавшего балет «Щелкунчик»",a:"чайковский",hw:"Послушать «Вальс цветов» П.И. Чайковского и записать впечатления"},
    {t:"Музыкальные коллективы",c:"Большой коллектив музыкантов, играющих на разных инструментах вместе, называется оркестр.",q:"Как называется большой коллектив музыкантов? (одно слово)",a:"оркестр",hw:"Выписать 5 инструментов симфонического оркестра"}
  ],
  "ОБЖ":[
    {t:"Правила дорожного движения",c:"Переходить дорогу по пешеходному переходу разрешается только на зелёный сигнал светофора.",q:"На какой сигнал светофора разрешено переходить дорогу? (одно слово)",a:"зелёный",hw:"Нарисовать схему безопасного пути от дома до школы"},
    {t:"Экстренные службы спасения",c:"Единый номер вызова всех экстренных оперативных служб с мобильного телефона — 112.",q:"Напишите единый номер вызова экстренных служб (3 цифры)",a:"112",hw:"Выучить номера пожарной охраны (101), полиции (102) и скорой (103)"},
    {t:"Пожарная безопасность в быту",c:"При возникновении пожара в квартире нельзя пользоваться лифтом и прятаться в шкафах.",q:"Можно ли пользоваться лифтом при пожаре? (да или нет)",a:"нет",hw:"Составить памятку действий при задымлении в подъезде"}
  ],
  "Технология":[
    {t:"Материалы и инструменты",c:"Для измерения длины деталей с точностью до миллиметра используют линейку или штангенциркуль.",q:"Сколько миллиметров в одном сантиметре? (напишите число)",a:"10",hw:"Сделать чертёж простой деревянной или бумажной поделки"},
    {t:"Кулинария и здоровое питание",c:"Перед приготовлением пищи необходимо тщательно вымыть руки с мылом и надеть фартук.",q:"Что нужно обязательно сделать с руками перед готовкой? (одно слово)",a:"вымыть",hw:"Записать рецепт простого полезного завтрака"}
  ],
  "Черчение":[
    {t:"Линии чертежа и масштаб",c:"Масштаб 1:1 означает, что деталь изображена на чертеже в натуральную величину.",q:"Какой масштаб обозначает натуральную величину? (напишите 1:1)",a:"1:1",hw:"Начертить квадрат со стороной 40 мм в масштабе 1:1"}
  ],
  "Экономика":[
    {t:"Бюджет, доходы и расходы",c:"Прибыль фирмы равна разнице между её выручкой (доходами) и затратами (расходами).",q:"Как называется разница между доходами и расходами? (одно слово)",a:"прибыль",hw:"Составить таблицу личных доходов и расходов на неделю"}
  ]
};

const _origPickReal=window.pickTopic;
window.pickTopic=function(subj,cls){
  if(REAL_TOPICS_EXTRA[subj]){
    let arr=REAL_TOPICS_EXTRA[subj];
    return arr[Math.floor(Math.random()*arr.length)];
  }
  return _origPickReal(subj,cls);
};
// === ПОЛНАЯ ОСТАНОВКА ФЕЙКОВЫХ СООБЩЕНИЙ БОТОВ В ЧАТАХ И ОЧИСТКА БАЗЫ ===
(function(){
  for(let i=1;i<9999;i++)clearInterval(i);
  window._sLoop=setInterval(syncSchool,4000);
  setInterval(()=>{if(uL)sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{on:srvNow()});},20000);
  setTimeout(async()=>{
    if(typeof BOT_CHAT_PHRASES!=="undefined"&&Array.isArray(news)){
      for(let n of news){
        if(String(n.id).startsWith("CHAT_")&&BOT_CHAT_PHRASES.includes(n.body)){
          await sb("sch_news?id=eq."+encodeURIComponent(n.id),"DELETE");
        }
      }
      await syncSchool();
    }
  },2500);
})();
