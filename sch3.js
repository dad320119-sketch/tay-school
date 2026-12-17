// === SCH3.JS (ЧИСТАЯ СБОРКА ТАУ ШКОЛЫ) ===
const TEACHERS_NAMES=["Мария Сергеевна","Братков Иван","Елена Викторовна","Соколов Алексей","Ольга Николаевна","Волкова Анна","Дмитрий Андреевич","Морозова Светлана","Кирилл Павлович","Лебедева Татьяна"];
const rndTeacher=()=>TEACHERS_NAMES[Math.floor(Math.random()*TEACHERS_NAMES.length)];

const _origGetSubjs=window.getSubjs;
window.getSubjs=function(clsNum){
  let base=_origGetSubjs(clsNum),n=Number(clsNum||1);
  if(n<=4)return base.concat(["Английский язык","Музыка","Технология"]);
  if(n<=8)return base.concat(["Английский язык","ОБЖ","Технология","Музыка"]);
  return base.concat(["Английский язык","ОБЖ","Астрономия","Экономика","Черчение"]);
};

const REAL_BANK={
  "История":[{t:"Крещение Руси (988 год)",c:"В 988 году князь Владимир крестил Русь в Киеве.",q:"В каком году произошло Крещение Руси?",a:"988",hw:"Прочитать параграф о князе Владимире"},{t:"Отечественная война 1812 года",c:"Бородинское сражение произошло в 1812 году.",q:"В каком году была Отечественная война 1812 года?",a:"1812",hw:"Выписать полководцев 1812 года"},{t:"День Победы (1945)",c:"Великая Отечественная война завершилась 9 мая 1945 года.",q:"В каком году закончилась ВОВ?",a:"1945",hw:"Подготовить сообщение о героях 1941–1945 гг."}],
  "Биология":[{t:"Фотосинтез растений",c:"Фотосинтез — образование питательных веществ на свету в хлоропластах.",q:"Как называется питание растений на свету?",a:"фотосинтез",hw:"Зарисовать строение листа"},{t:"Строение сердца человека",c:"Сердце человека состоит из 4 камер.",q:"Сколько камер в сердце человека?",a:"4",hw:"Изучить круги кровообращения"}],
  "География":[{t:"Самое глубокое озеро",c:"Озеро Байкал в России — самое глубокое озеро мира (1642 м).",q:"Как называется самое глубокое озеро мира?",a:"байкал",hw:"Отметить Байкал на контурной карте"},{t:"Высочайшая вершина Земли",c:"Гора Эверест (Джомолунгма) имеет высоту 8848 м.",q:"Как называется самая высокая гора мира?",a:"эверест",hw:"Выписать 5 горных систем мира"}],
  "Литература":[{t:"Сказки А.С. Пушкина",c:"А.С. Пушкин написал «Сказку о рыбаке и рыбке».",q:"Кто написал «Сказку о рыбаке и рыбке»?",a:"пушкин",hw:"Выучить отрывок из сказки Пушкина"},{t:"Повести Н.В. Гоголя",c:"Н.В. Гоголь написал историческую повесть «Тарас Бульба».",q:"Кто автор повести «Тарас Бульба»?",a:"гоголь",hw:"Прочитать 1 главу «Тараса Бульбы»"}],
  "Химия":[{t:"Формула воды и соли",c:"Химическая формула воды — H2O, поваренной соли — NaCl.",q:"Напишите формулу воды (латиницей)",a:"h2o",hw:"Выучить символы первых 10 элементов"}],
  "Информатика":[{t:"Двоичная система",c:"В двоичной системе число 5 записывается как 101.",q:"Переведите число 5 в двоичную систему",a:"101",hw:"Перевести числа 8 и 12 в двоичную систему"}],
  "Английский язык":[{t:"Школьная лексика",c:"Слово «Школа» по-английски — school, «Книга» — book.",q:"Переведите слово «Школа» на английский",a:"school",hw:"Выучить 10 английских слов на тему Школа"}],
  "Музыка":[{t:"Нотный звукоряд",c:"В музыкальной гамме 7 нот: до, ре, ми, фа, соль, ля, си.",q:"Сколько основных нот в гамме? (число)",a:"7",hw:"Написать 7 нот на нотном стане"},{t:"Русские композиторы",c:"П.И. Чайковский написал балет «Щелкунчик».",q:"Фамилия автора балета «Щелкунчик»?",a:"чайковский",hw:"Послушать «Вальс цветов» Чайковского"}],
  "ОБЖ":[{t:"Экстренные службы",c:"Единый номер вызова экстренных служб с мобильного — emergency services.",q:"Единый номер вызова экстренных служб?",a:"emergency services",hw:"Повторить правила пожарной безопасности"}],
  "Технология":[{t:"Точность измерений",c:"В одном сантиметре ровно 10 миллиметров.",q:"Сколько миллиметров в 1 сантиметре?",a:"10",hw:"Начертить развёртку коробки"}],
  "Черчение":[{t:"Масштаб чертежа",c:"Масштаб 1:1 означает изображение в натуральную величину.",q:"Напишите масштаб натуральной величины (1:1)",a:"1:1",hw:"Начертить квадрат 40×40 мм в масштабе 1:1"}],
  "Астрономия":[{t:"Планеты Солнечной системы",c:"Юпитер — самая большая планета Солнечной системы.",q:"Как называется самая большая планета нашей системы?",a:"юпитер",hw:"Выписать все 8 планет по порядку от Солнца"}],
  "Экономика":[{t:"Доходы, расходы и прибыль",c:"Прибыль равна разнице между выручкой и расходами.",q:"Как называется разница между доходами и расходами?",a:"прибыль",hw:"Составить личный бюджет на неделю"}],
  "ИЗО":[{t:"Основные цвета спектра",c:"Три основных цвета: красный, жёлтый и синий.",q:"Сколько основных цветов в живописи? (число)",a:"3",hw:"Нарисовать пейзаж в тёплых тонах"}],
  "Физкультура":[{t:"Олимпийские игры",c:"Олимпийские игры проводятся раз в 4 года.",q:"Раз в сколько лет проводятся Олимпийские игры?",a:"4",hw:"Выполнить утреннюю зарядку 10 минут"}]
};
Object.assign(LESSONS_BANK,REAL_BANK);
LESSONS_BANK["Окружающий мир"]=REAL_BANK["Биология"];
LESSONS_BANK["Литературное чтение"]=REAL_BANK["Литература"];
LESSONS_BANK["Обществознание"]=REAL_BANK["История"];
LESSONS_BANK["Геометрия"]=LESSONS_BANK["Алгебра"];

window.pickTopic=function(subj,cls){
  let b=LESSONS_BANK[subj];
  if(Array.isArray(b))return b[Math.floor(Math.random()*b.length)];
  if(b){let tier=cls<=4?"low":cls<=7?"mid":"high",arr=b[tier]||b.low;return arr[Math.floor(Math.random()*arr.length)];}
  let a=10+Math.floor(Math.random()*30),k=2+Math.floor(Math.random()*9);
  return {t:subj+": Вычисления",c:a+" × "+k+" = "+(a*k),q:"Сколько будет "+a+" × "+k+"?",a:String(a*k),hw:"Решить 5 примеров на умножение"};
};

function getStreakInfo(u){
  let stk=Number(localStorage.getItem("ts_stk_val_"+u)||0);
  let disc=Math.min(30,stk*2);
  return {stk,disc};
}
function addLessonToStreak(u){
  let day=new Date(srvNow()).toISOString().slice(0,10);
  let savedDay=localStorage.getItem("ts_stk_day_"+u)||"";
  let cnt=savedDay===day?Number(localStorage.getItem("ts_stk_cnt_"+u)||0):0;
  cnt++;localStorage.setItem("ts_stk_day_"+u,day);localStorage.setItem("ts_stk_cnt_"+u,String(cnt));
  if(cnt===2){
    let stk=Number(localStorage.getItem("ts_stk_val_"+u)||0)+1;
    localStorage.setItem("ts_stk_val_"+u,String(stk));
    return stk;
  }
  return Number(localStorage.getItem("ts_stk_val_"+u)||0);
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
      if(item.u_l===uL)toast("📚 Новое ДЗ по предмету «"+item.subj+"»!");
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
  let myCls=String(me.cls_num)+String(me.cls_let),now=srvNow(),qtr=getCurQtr();
  let overdue=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&!(w.done_by||[]).includes(uL)&&!(w.done_by||[]).includes("FAIL_"+uL)&&(now-Number(w.created_at||0)>5*86400000));
  for(let w of overdue){
    let marker="OVERDUE_"+w.id;
    if(grades.some(g=>g.u_l===uL&&g.tp===marker))continue;
    await sb("sch_grades","POST",{id:"G_"+now+"_"+Math.floor(Math.random()*999),u_l:uL,subj:w.subj,val:"2",weight:1,tp:marker,qtr,by_who:"Система • Не сдано ДЗ (просрочка > 5 дней)",created_at:now});
    let arr=(w.done_by||[]).concat(["FAIL_"+uL]);
    await sb("sch_hw?id=eq."+encodeURIComponent(w.id),"PATCH",{done_by:arr});
  }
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
  let needLessons=2+Math.floor(Math.random()*3);
  let mode="Урок",w=1.0,roll=Math.random();
  if(subjCount>=needLessons){
    if(roll<0.18){mode="Контрольная работа";w=2.0;}
    else if(roll<0.68){mode="Самостоятельная работа";w=1.5;}
  }
  let canPeek=(mode==="Урок")||(Math.random()<0.4);
  let waitSec=40+Math.floor(Math.random()*20),durSec=(7+Math.floor(Math.random()*5))*60;
  let mates=Object.values(dbU).filter(u=>u&&u.role==="student"&&u.l!==uL&&(u.cls_num+u.cls_let)===myCls);

  botSess={subj,tName,top,mode,w,canPeek,subjCount,endAt:now+durSec*1000,waitEnd:mates.length?now+waitSec*1000:0,checkedMates:!mates.length,copied:false,answered:false,warns:0,lastAct:now,hwGiven:false,
    log:["👨‍🏫 Вёл урок: "+tName+" • Предмет: "+subj+" ("+mode+", вес ×"+w+")","📖 Тема: «"+top.t+"». "+(!canPeek?"🚫 Смотреть в тетрадь запрещено!":"✅ Можно заглянуть в тетрадь."),"✍️ Запишите в тетрадь: "+top.c]};
  if(mates.length)botSess.log.push("⏳ Ждём одноклассников ("+waitSec+" сек.), иначе им поставят Н!");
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
    mates.forEach(m=>sb("sch_grades","POST",{id:"G_"+now+"_"+m.l,u_l:m.l,subj:botSess.subj,val:"Н",weight:1,tp:"Урок",qtr,by_who:botSess.tName+" • Отсутствовал на уроке",created_at:now}));
    if(mates.length){botSess.log.push("📋 Перекличка окончена: отсутствующим поставлено Н.");paintBotLesson();}
  }

  if(left<=59&&!botSess.hwGiven){
    botSess.hwGiven=true;
    if(botSess.subjCount>=1){
      let me=dbU[uL]||{},cls=String(me.cls_num)+String(me.cls_let);
      botSess.log.push("📚 Домашнее задание задано — появится в электронном дневнике через 2 минуты!");
      let q=Array.isArray(cfg.pendingQueue)?cfg.pendingQueue:[];
      q.push({kind:"hw",id:"HW_"+now,u_l:uL,cls,subj:botSess.subj,title:botSess.tName+": "+botSess.top.t,descr:botSess.top.hw,readyAt:now+120000});
      cfg.pendingQueue=q;sb("sch_cfg?id=eq.main","PATCH",{data:cfg});
      paintBotLesson();
    }
  }
  if(!botSess.copied&&now-botSess.lastAct>45000){
    botSess.lastAct=now;botSess.warns++;
    if(botSess.warns<=3){botSess.log.push("⚠️ Предупреждение "+botSess.warns+"/3: @"+uL+", почему не пишем в тетрадь?!");paintBotLesson();}
    else{finishBotLesson("2","Бездействие на уроке");return;}
  }
  if(left<=0)finishBotLesson(botSess.answered?"5":null,"Не выполнен опрос на уроке");
};

window.finishBotLesson=async function(val,rsn=""){
  let s=botSess;botSess=null;clearInterval(window._botTick);if(!s)return;
  let me=dbU[uL]||{},qtr=getCurQtr(),myCls=String(me.cls_num)+String(me.cls_let),now=srvNow();
  let stk=addLessonToStreak(uL);
  if(s.mode==="Контрольная работа"){
    await postAutoNews("Контрольная "+myCls,"В "+myCls+" классе прошла контрольная работа по предмету «"+s.subj+"»! Результаты скоро появятся в электронном дневнике!");
  }
  if(!val){toast("🎓 Урок окончен! 🔥 Стрик: "+stk);await syncSchool();goTab(0);return;}
  let q=Array.isArray(cfg.pendingQueue)?cfg.pendingQueue:[];
  q.push({kind:"grade",id:"G_"+now+"_"+uL,u_l:uL,subj:s.subj,val,w:s.w,mode:s.mode,qtr,tName:s.tName,rsn,readyAt:now+120000});
  cfg.pendingQueue=q;await sb("sch_cfg?id=eq.main","PATCH",{data:cfg});
  toast("⏳ "+s.tName+" забрал(а) работу на проверку (оценка через 2 мин, даже если выйти) • 🔥 Стрик: "+stk);
  goTab(0);
};
function getBooksObj(u){try{return JSON.parse(u.note||"{}");}catch(e){return {};}}
function openNotebooks(targetLogin=null){
  let u=dbU[targetLogin||uL]||{},books=getBooksObj(u),subjs=getSubjs(u.cls_num);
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

function openInventory(){
  let me=dbU[uL]||{},inv=Array.isArray(me.inv)?me.inv:[];
  const names={santa:"🎅 Новогодняя шапка Санты",tree:"🎄 Ёлочный салют на уроке",snow:"❄️ Зимний иммунитет от Н-ки",gift:"🎁 Тайный новогодний подарок",coffee:"☕ Горячее какао бодрости",cheat:"📄 Шпаргалка на урок",paper:"🧻 Бумажка для броска",anti2:"🛡️ Анти-Двойка",vip:"👑 Статус Отличника"};
  let h='<h3>🎒 Мой инвентарь ('+inv.length+' шт.)</h3>';
  if(!inv.length)h+='<div class="box"><span class="isub">Инвентарь пуст — загляните в Новогодний магазин!</span></div>';
  inv.forEach((id,idx)=>{
    h+='<div class="item"><div class="imeta"><div class="iname">'+(names[id]||id)+'</div></div>';
    if(id==="gift"||id==="coffee")h+='<button class="btn" style="width:auto;padding:5px 10px;font-size:12px" onclick="useInvItem('+idx+',\''+id+'\')">Открыть</button>';
    h+='</div>';
  });
  h+='<button class="t" style="width:100%" onclick="closeModal(\'mainMod\')">Закрыть</button>';
  $("modBody").innerHTML=h;openModal("mainMod");
}
async function useInvItem(idx,id){
  let me=dbU[uL]||{},inv=(me.inv||[]).slice();inv.splice(idx,1);
  let bonus=id==="gift"?(100+Math.floor(Math.random()*901)):100;
  await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{inv,tay:Number(me.tay||0)+bonus});
  toast("🎉 Вы получили +"+bonus+" Tay-баллов!");await syncSchool();openInventory();
}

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

  let avgAll=calcAvg(uL,selQtr),qGrades=grades.filter(g=>g.u_l===uL&&Number(g.qtr)===Number(selQtr));
  let debts=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&!(w.done_by||[]).includes(uL)&&!(w.done_by||[]).includes("FAIL_"+uL)&&(now-Number(w.created_at||0)>86400000)).length;
  let h=qTabs+'<div class="box" style="display:flex;justify-content:space-between;align-items:center"><div><div class="isub">Балл ('+selQtr+' четв.) • Оценок: <b>'+qGrades.length+' шт.</b> • Долгов ДЗ: <b style="color:'+(debts?'var(--bad)':'var(--ok)')+'">'+debts+'</b></div><b style="font-size:20px">'+(avgAll?avgAll.toFixed(2):"—")+'</b></div><div style="text-align:right"><div class="isub">Итог четверти</div><b style="font-size:18px;color:var(--acc)">'+(avgAll?Math.round(avgAll):"—")+'</b></div></div>';

  let remarks=news.filter(n=>String(n.id).startsWith("REM_"+uL+"_"));
  if(remarks.length){
    h+='<div class="lbl">📋 Замечания и похвала от учителей</div>';
    remarks.slice(0,5).forEach(r=>h+='<div class="box" style="padding:8px;border-color:'+(r.auto_tp?'var(--ok)':'var(--bad)')+'"><b>'+esc(r.title)+'</b><div class="isub" style="color:var(--txt);margin-top:2px">'+esc(r.body)+'</div></div>');
  }

  let subjs=getSubjs(me.cls_num);
  h+='<div class="lbl">Предметы (нажмите для подробностей)</div>';
  subjs.forEach(s=>{
    let sg=qGrades.filter(g=>g.subj===s),savg=calcAvg(uL,selQtr,s);
    let sDebt=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&w.subj===s&&!(w.done_by||[]).includes(uL)&&!(w.done_by||[]).includes("FAIL_"+uL)&&(now-Number(w.created_at||0)>86400000)).length;
    let sAct=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&w.subj===s&&!(w.done_by||[]).includes(uL)&&!(w.done_by||[]).includes("FAIL_"+uL)&&(now-Number(w.created_at||0)<=86400000)).length;
    let badges=sg.map(g=>gBadge(g)).join(" ")||'<span class="isub">Нет оценок</span>';
    let tag=sDebt?' <span style="color:var(--bad);font-size:11px">⚠️ Долг ДЗ ('+sDebt+')</span>':sAct?' <span style="color:var(--acc);font-size:11px">📚 ДЗ ('+sAct+')</span>':'';
    h+='<div class="box" style="padding:10px;cursor:pointer" onclick="openSubjCard(\''+esc(s)+'\')"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><b>'+esc(s)+tag+'</b><span class="pill">'+(savg?savg.toFixed(2):"—")+'</span></div><div style="display:flex;gap:5px;flex-wrap:wrap">'+badges+'</div></div>';
  });
  $("mainView").innerHTML=h;
};

function openSubjCard(subj){
  let me=dbU[uL]||{},myCls=String(me.cls_num)+String(me.cls_let),now=srvNow();
  let sg=grades.filter(g=>g.u_l===uL&&Number(g.qtr)===Number(selQtr)&&g.subj===subj);
  let savg=calcAvg(uL,selQtr,subj),shw=hws.filter(w=>(w.cls===myCls||w.cls==="ALL")&&w.subj===subj).slice(0,10);
  let h='<h3>📘 '+esc(subj)+'</h3><p class="isub" style="margin:4px 0 8px">Средний балл по предмету: <b>'+(savg?savg.toFixed(2):"—")+'</b></p><div class="lbl">📚 Домашние задания (до 10 последних)</div>';
  if(!shw.length)h+='<div class="box"><span class="isub">ДЗ нет</span></div>';
  shw.forEach(w=>{
    let done=(w.done_by||[]).includes(uL),failed=(w.done_by||[]).includes("FAIL_"+uL),age=now-Number(w.created_at||0);
    let dt=new Date(Number(w.created_at||now)).toLocaleDateString("ru-RU",{day:"numeric",month:"short"});
    let isDebt=!done&&!failed&&(age>86400000);
    h+='<div class="box" style="border-color:'+(done?'var(--ok)':failed||isDebt?'var(--bad)':'var(--acc)')+'"><div style="display:flex;justify-content:space-between;align-items:center"><b>'+esc(w.title)+' <span class="isub" style="display:inline">('+dt+')</span></b>';
    if(failed)h+='<span style="color:var(--bad);font-size:11px;font-weight:700">❌ Просрочено (2)</span>';
    else h+='<button class="t" style="flex:none;padding:4px 8px;font-size:11px;'+(done?'color:var(--ok);border-color:var(--ok)':'')+'" onclick="openSubmitHw(\''+w.id+'\',\''+esc(subj)+'\')">'+(done?'✅ Сдано':isDebt?'⚠️ Долг ДЗ':'Сдать ДЗ')+'</button>';
    h+='</div>'+(w.descr?'<p class="isub" style="margin-top:4px;color:var(--txt)">'+esc(w.descr)+'</p>':'')+'</div>';
  });
  h+='<div class="lbl">📊 Оценки, вес заданий и причины</div>';
  if(!sg.length)h+='<div class="box"><span class="isub">Оценок пока нет</span></div>';
  sg.forEach(g=>{
    let v=String(g.val),raw=String(g.by_who||"Учитель"),parts=raw.split("•");
    let teacher=parts[0].trim()==="ИИ-учитель"?rndTeacher():parts[0].trim();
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
}
function openSubmitHw(hwId,subj){
  let w=hws.find(x=>x.id===hwId);if(!w)return;
  let h='<h3>📝 Сдача ДЗ: '+esc(subj)+'</h3><div class="box"><b>'+esc(w.title)+'</b><p class="isub" style="margin-top:5px;color:var(--txt)">'+esc(w.descr)+'</p></div>';
  h+='<textarea id="hwAnsTxt" rows="3" placeholder="Напишите решение или ответ..."></textarea><button class="btn" style="margin-bottom:6px" onclick="confirmSubmitHw(\''+hwId+'\',\''+esc(subj)+'\')">✅ Отправить на проверку</button><button class="t" style="width:100%" onclick="openSubjCard(\''+esc(subj)+'\')">Назад</button>';
  $("modBody").innerHTML=h;
}
async function confirmSubmitHw(hwId,subj){
  let ans=($("hwAnsTxt")?.value||"").trim();if(ans.length<2)return toast("Напишите ответ на ДЗ!");
  let w=hws.find(x=>x.id===hwId);if(!w)return;
  let arr=(w.done_by||[]).filter(x=>x!==uL&&x!=="CHK_"+uL).concat([uL]);
  await sb("sch_hw?id=eq."+encodeURIComponent(hwId),"PATCH",{done_by:arr});
  let me=dbU[uL]||{},books=getBooksObj(me);
  if(!books[subj])books[subj]=[];
  books[subj].push({dt:"ДЗ ("+new Date(srvNow()).toLocaleDateString("ru-RU")+")",t:w.title+" → Ответ: "+ans});
  await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{note:JSON.stringify(books)});
  toast("✅ ДЗ сдано учителю!");await syncSchool();openSubjCard(subj);
}

window.openTeacherDesk=function(){
  let clsOpts="",todayStr=new Date(srvNow()).toISOString().slice(0,10);
  for(let c=1;c<=11;c++)["А","Б","В","Г"].forEach(l=>clsOpts+='<option value="'+c+l+'">'+c+l+' класс</option>');
  let h='<h3>👨‍🏫 Пульт Учителя / Директора</h3><div class="box"><div class="lbl" style="margin-top:0">1. Класс и предмет</div><div class="r"><select id="tdCls" style="margin:0" onchange="updTdSubjs()">'+clsOpts+'</select><select id="tdSubj" style="margin:0"></select></div>';
  h+='<div class="lbl">2. Подсказки</div><div class="r"><button class="t" onclick="genTdHint(\'c\')">💡 Тема</button><button class="t" onclick="genTdHint(\'q\')">🧮 Пример</button><button class="t" onclick="genTdHint(\'hw\')">📚 ДЗ</button></div><textarea id="tdText" rows="3" placeholder="Текст урока..."></textarea><div class="r"><button class="btn" onclick="startLiveLesson()">🔴 Начать урок</button><button class="t" onclick="forceWriteAll()">✍️ Заставить писать</button></div></div>';
  h+='<div class="box"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><div class="lbl" style="margin:0">3. Журнал, даты и замечания</div><button class="t" style="flex:none;padding:4px 9px;font-size:11px" onclick="syncSchool().then(paintTdStuds)">🔄 Обновить</button></div>';
  h+='<div class="r"><select id="tdVal" style="margin:0"><option value="5">5</option><option value="4">4</option><option value="3">3</option><option value="2">2</option><option value="1">1</option><option value="Н">Н</option><option value="П">П</option></select><select id="tdW" style="margin:0"><option value="1">Урок (×1)</option><option value="1.5">Самост. (×1.5)</option><option value="2">Контр. (×2)</option></select></div><input id="tdDate" type="date" value="'+todayStr+'"><div id="tdStuds"></div></div>';
  h+='<button class="t" style="width:100%" onclick="endLiveLesson()">⏹ Завершить живой урок</button>';
  $("mainView").innerHTML=h;updTdSubjs();
};
window.paintTdStuds=function(){
  let cls=$("tdCls")?.value||"1А",subj=$("tdSubj")?.value||"",box=$("tdStuds");if(!box)return;
  let list=Object.values(dbU).filter(u=>u&&u.role==="student"&&(u.cls_num+u.cls_let)===cls);
  box.innerHTML=list.map(u=>{
    let books=getBooksObj(u),arr=books[subj]||[],lastRec=arr.length?arr[arr.length-1].t:"";
    let st=u.writing?"✍️ пишет...":lastRec?"✅ сдал тетрадь":"💤 бездействует";
    return '<div class="item" style="flex-direction:column;align-items:stretch"><div style="display:flex;justify-content:space-between"><b>'+esc(u.d)+' <span class="isub" style="display:inline">('+st+')</span></b><div style="display:flex;gap:4px"><button class="t" style="padding:4px 7px;font-size:11px" onclick="giveRemark(\''+u.l+'\',0)">⚠️</button><button class="t" style="padding:4px 7px;font-size:11px" onclick="giveRemark(\''+u.l+'\',1)">🌟</button><button class="btn" style="width:auto;padding:4px 10px;font-size:12px" onclick="putGrade(\''+u.l+'\')">Оценка</button></div></div>'+(lastRec?'<div class="isub" style="margin-top:4px;color:var(--txt)">📓 '+esc(lastRec)+'</div>':'')+'</div>';
  }).join("")||'<div class="isub">В этом классе нет учеников</div>';
};
async function giveRemark(stLogin,isPraise){
  let txt=prompt(isPraise?"Текст похвалы ученику:":"Текст замечания в дневник:");if(!txt)return;
  let myNick=(dbU[uL]&&dbU[uL].d)||uL,now=srvNow();
  await sb("sch_news","POST",{id:"REM_"+stLogin+"_"+now,title:(isPraise?"🌟 Похвала от ":"⚠️ Замечание от ")+myNick,body:txt,auto_tp:Boolean(isPraise),created_at:now});
  toast(isPraise?"🌟 Похвала записана в дневник!":"⚠️ Замечание записано в дневник!");await syncSchool();
}
window.putGrade=async function(stLogin){
  let subj=$("tdSubj").value,val=$("tdVal").value,w=Number($("tdW").value||1),qtr=selQtr||getCurQtr()||1;
  let tp=w===2?"Контрольная":w===1.5?"Самостоятельная":"Урок";
  let dtVal=$("tdDate")?.value,ts=dtVal?Date.parse(dtVal+"T12:00:00"):srvNow();
  let myNick=(dbU[uL]&&dbU[uL].d)||uL;
  let rsn=["3","2","1","Н","П"].includes(val)?(myNick+" • Выставлено учителем на уроке"):myNick;
  await sb("sch_grades","POST",{id:"G_"+srvNow()+"_"+Math.floor(Math.random()*99),u_l:stLogin,subj,val:String(val),weight:w,tp,qtr:Number(qtr),by_who:rsn,created_at:ts||srvNow()});
  let st=dbU[stLogin];
  if(st&&cfg.rew&&cfg.rew[val])await sb("sch_users?l=eq."+encodeURIComponent(stLogin),"PATCH",{tay:Math.max(0,Number(st.tay||0)+Number(cfg.rew[val]))});
  toast("✅ Выставлено: "+val);await syncSchool();paintTdStuds();
};

let _chatRoom="class",_readChatCnt=Number(localStorage.getItem("ts_rcnt")||0);
window.renderSchool=function(){
  let me=dbU[uL]||{},isStaff=["director","vice","teacher"].includes(me.role)||isDir(uL);
  let allChat=news.filter(n=>String(n.id).startsWith("CHAT_"));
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
    if(!msgs.length)h+='<div class="isub" style="text-align:center">Сообщений пока нет</div>';
    h+='</div><div class="r"><input id="schChatIn" placeholder="Написать в чат..." style="margin:0"><button class="btn" style="width:auto" onclick="sendSchChat()">➤</button></div>';
    $("mainView").innerHTML=h;return;
  }
  if(_schSubTab===0){
    let feed=news.filter(n=>!String(n.id).startsWith("CHAT_")&&!String(n.id).startsWith("REM_"));
    h+=feed.map(n=>{
      let dt=new Date(Number(n.created_at||srvNow())).toLocaleString("ru-RU",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});
      return '<div class="box"><div style="display:flex;justify-content:space-between;align-items:center"><b>'+esc(n.title)+'</b><div style="display:flex;align-items:center;gap:6px"><span class="isub">'+dt+'</span>'+(isStaff?'<span style="cursor:pointer;color:var(--bad)" onclick="sb(\'sch_news?id=eq.'+n.id+'\',\'DELETE\').then(()=>syncSchool())">🗑</span>':'')+'</div></div><p class="isub" style="margin-top:5px;color:var(--txt)">'+esc(n.body)+'</p></div>';
    }).join("")||'<div class="isub" style="text-align:center;padding:20px">Новостей пока нет</div>';
  }else if(_schSubTab===1)h+='<div class="box"><h3>🍽 Расписание обедов</h3><p style="margin-top:8px;font-size:14px">'+esc(cfg.lunch)+'</p></div>';
  else{
    let studs=Object.values(dbU).filter(u=>u&&u.role==="student").map(u=>({u,avg:calcAvg(u.l)})).sort((a,b)=>b.avg-a.avg);
    h+=studs.map((x,i)=>'<div class="item"><b>#'+(i+1)+'</b><div class="imeta"><div class="iname">'+esc(x.u.d)+' <span class="pill" style="font-size:10px">'+x.u.cls_num+x.u.cls_let+'</span></div><div class="isub">💰 '+Number(x.u.tay||0)+' Tay</div></div><span class="pill">'+(x.avg?x.avg.toFixed(2):"—")+'</span></div>').join("");
  }
  $("mainView").innerHTML=h;
};

window.renderShop=function(){
  let me=dbU[uL]||{},avg=calcAvg(uL),hr=new Date(srvNow()).getHours();
window.renderShop=function(){
  let me=dbU[uL]||{},avg=calcAvg(uL),hr=new Date(srvNow()).getHours();
  let isOpen=cfg.shopOpen&&(hr>=Number(cfg.shopFrom||10)&&hr<Number(cfg.shopTo||20))||isDir(uL);
  let minA=Number(cfg.minAvg||3.8),goodAvg=(avg>=minA)||isDir(uL),si=getStreakInfo(uL);
  $("hdrTitle").textContent="🛒 Новогодний магазин";$("hdrRight").innerHTML='<span class="pill">💰 '+Number(me.tay||0)+'</span>';
  let h='<div class="box"><div>Часы: <b>'+Number(cfg.shopFrom||10)+':00–'+Number(cfg.shopTo||20)+':00</b> • '+(isOpen?'<span style="color:var(--ok)">Открыт</span>':'<span style="color:var(--bad)">Закрыт</span>')+'</div><div class="isub" style="margin-top:4px">Мин. балл: <b>'+minA.toFixed(1)+'</b> • 🔥 Стрик: <b>'+si.stk+'</b> (Скидка: <b>'+si.disc+'%</b>)</div></div>';
  const items=[{id:"santa",n:"🎅 Шапка Санты",d:"Праздничный аксессуар",p:400},{id:"tree",n:"🎄 Ёлочный салют",d:"Новогодний эффект",p:350},{id:"snow",n:"❄️ Иммунитет от Н-ки",d:"Защита от пропуска",p:550},{id:"gift",n:"🎁 Тайный подарок",d:"Откройте в Инвентаре (100–1000 Tay)",p:500},{id:"coffee",n:"☕ Какао бодрости",d:"+100 Tay при использовании",p:300},{id:"cheat",n:"📄 Шпаргалка",d:"Подсказка ответа на уроке",p:250},{id:"paper",n:"🧻 Бумажка",d:"Кинуть в учителя на уроке",p:150},{id:"anti2",n:"🛡️ Анти-Двойка",d:"Превращает 2 или 1 в 3",p:600},{id:"vip",n:"👑 Статус Отличника",d:"Золотой бейдж",p:1200}];
  items.forEach(it=>{
    let fp=Math.max(50,Math.round(it.p*(100-si.disc)/100));
    h+='<div class="item"><div class="imeta"><div class="iname">'+it.n+'</div><div class="isub">'+it.d+'</div></div><button class="btn" style="width:auto;padding:7px 11px;font-size:12px" onclick="buySchItem(\''+it.id+'\','+fp+','+(isOpen?1:0)+','+(goodAvg?1:0)+')">'+fp+' Tay</button></div>';
  });
  $("mainView").innerHTML=h;
};

window.renderProfile=function(){
  let me=dbU[uL]||{},rNames={director:"👑 Директор",vice:"🎖 Помощник директора",teacher:"👨‍🏫 Учитель",student:"🎒 Ученик"},si=getStreakInfo(uL),inv=Array.isArray(me.inv)?me.inv:[];
  $("hdrTitle").textContent="👤 Профиль";$("hdrRight").innerHTML='<span class="pill">🔥 '+si.stk+'</span>';
  let h='<div class="box"><h3>'+esc(me.d)+'</h3><div class="isub" style="margin:4px 0">@'+esc(uL)+' • '+(rNames[me.role]||"Ученик")+' • Класс: <b>'+me.cls_num+me.cls_let+'</b></div><div>Баланс: <b>'+Number(me.tay||0)+' Tay</b> • 🔥 Стрик: <b>'+si.stk+'</b> (скидка '+si.disc+'%)</div></div>';
  h+='<div class="r"><button class="t" onclick="openInventory()">🎒 Инвентарь ('+inv.length+')</button><button class="t" onclick="openNotebooks()">📓 Тетради</button><button class="t" onclick="checkSchPing()">📶 Пинг</button></div><div id="schPingRes" class="isub" style="text-align:center;margin-bottom:8px"></div>';
  if(["director","vice","teacher"].includes(me.role)||isDir(uL))h+='<button class="btn" style="margin-bottom:8px" onclick="openAdminPanel()">⚙️ Панель управления школой</button>';
  h+='<button class="t" style="width:100%;color:var(--bad)" onclick="localStorage.clear();location.reload()">🚪 Выйти из аккаунта</button>';
  $("mainView").innerHTML=h;
};

async function checkSchPing(){
  let t0=Date.now();$("schPingRes").textContent="Проверка связи...";
  let r=await sb("sch_users?limit=1");
  $("schPingRes").innerHTML=r?'✅ Сервер школы онлайн • Пинг: <b>'+(Date.now()-t0)+' мс</b>':'❌ Нет связи с сервером';
}

const _origSyncClean=window.syncSchool;
window.syncSchool=async function(){
  await _origSyncClean();
  await processPendingQueue();
  await checkOverdueHw();
};
