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
