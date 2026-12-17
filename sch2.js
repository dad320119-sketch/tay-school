const LESSONS_BANK={
  "Математика":{
    low:[{t:"Сложение и вычитание в пределах 100",c:"25 + 37 = 62; 80 - 24 = 56",q:"Сколько будет 48 + 19?",a:"67",hw:"Решить примеры: 34+28, 91-45, 17+66"},
         {t:"Таблица умножения на 3 и 4",c:"3 × 4 = 12; 4 × 5 = 20; 3 × 7 = 21",q:"Чему равно 4 × 6?",a:"24",hw:"Выучить таблицу умножения на 3 и 4, решить 3×8 и 4×9"}],
    mid:[{t:"Обыкновенные и десятичные дроби",c:"1/2 = 0.5; 3/4 = 0.75; 0.25 + 0.5 = 0.75",q:"Переведите 3/4 в десятичную дробь",a:"0.75",hw:"Перевести в десятичные дроби: 1/4, 2/5, 7/10"}],
    high:[{t:"Линейные и квадратные уравнения",c:"2x + 6 = 14 => 2x = 8 => x = 4",q:"Решите уравнение: 3x - 5 = 10",a:"5",hw:"Решить уравнения: 5x+2=17 и x²-9=0"}]
  },
  "Алгебра":{
    low:[{t:"Формулы сокращённого умножения",c:"(a+b)² = a² + 2ab + b²",q:"Раскройте (x+1)² (напишите x^2+2x+1)",a:"x^2+2x+1",hw:"Упростить: (a+3)² и (b-2)²"}],
    mid:[{t:"Квадратные уравнения и дискриминант",c:"D = b² - 4ac; x² - 5x + 6 = 0 => x1=2, x2=3",q:"Чему равен дискриминант x² - 4x + 3 = 0?",a:"4",hw:"Найти корни: x² - 7x + 12 = 0"}],
    high:[{t:"Квадратные уравнения и дискриминант",c:"D = b² - 4ac",q:"Решите: 2x² - 8 = 0 (укажите положительный корень)",a:"2",hw:"Решить 3 уравнения через дискриминант"}]
  },
  "Русский язык":{
    low:[{t:"Жи-Ши, Ча-Ща, Чу-Щу",c:"Жи-Ши пиши с буквой И: машина, шишка, жизнь",q:"Какая буква пишется после Ш в слове 'маш_на'?",a:"и",hw:"Написать 10 слов с сочетаниями жи-ши, ча-ща"}],
    mid:[{t:"Безударные гласные в корне слова",c:"Л_са -> лес (проверочное слово), значит 'леса'",q:"Проверочное слово для 'в_да'?",a:"воды",hw:"Подобрать проверочные слова: тр_ва, г_ра, зв_зда"}],
    high:[{t:"Причастный и деепричастный обороты",c:"Причастие отвечает на вопрос 'какой?' и обозначает признак по действию",q:"На какой вопрос отвечает причастие? (напишите: какой)",a:"какой",hw:"Выписать из текста 5 предложений с причастным оборотом"}]
  },
  "Физика":{
    low:[{t:"Скорость, время и путь",c:"S = v × t; если v = 60 км/ч, t = 2 ч, то S = 120 км",q:"Найдите путь S, если v = 50 км/ч, t = 3 ч",a:"150",hw:"Решить задачу: велосипедист ехал 4 ч со скоростью 15 км/ч. Найти путь."}],
    mid:[{t:"Плотность вещества и сила тяжести",c:"Fтяж = m × g (g ≈ 10 Н/кг)",q:"Чему равна сила тяжести для тела массой 5 кг (g=10)?",a:"50",hw:"Рассчитать силу тяжести для тел 2 кг, 12 кг и 45 кг"}],
    high:[{t:"Закон Ома для участка цепи",c:"I = U / R (сила тока = напряжение / сопротивление)",q:"Найдите силу тока I, если U = 12 В, R = 4 Ом",a:"3",hw:"Решить 3 задачи на закон Ома"}]
  }
};
function pickTopic(subj,cls){
  let b=LESSONS_BANK[subj]||LESSONS_BANK["Математика"];
  let tier=cls<=4?"low":cls<=7?"mid":"high";
  let arr=b[tier]||b.low;return arr[Math.floor(Math.random()*arr.length)];
}

let botSess=null;
function renderLessons(){
  let me=dbU[uL]||{};
  $("hdrTitle").textContent="🎓 Уроки и Классы";
  $("hdrRight").innerHTML='<span class="pill">'+esc(me.cls_num+me.cls_let)+'</span>';
  if(botSess){paintBotLesson();return;}

  let now=srvNow(),uses=(me.bot_uses||[]).filter(t=>now-Number(t)<25*3600000);
  let left=Math.max(0,2-uses.length);
  let h='<div class="box"><h3>🤖 Урок с ИИ-учителем</h3><p class="isub" style="margin:4px 0 8px">Длительность: <b>7–11 мин</b> • Доступно уроков за 25 ч: <b>'+left+' из 2</b></p><button class="btn" onclick="startBotLesson()">🚀 Начать урок с ботом</button></div>';

  let live=cfg.liveLesson;
  if(live&&live.cls===(me.cls_num+me.cls_let)){
    h+='<div class="box" style="border-color:var(--ok)"><h3>🔴 Идёт живой урок: '+esc(live.subj)+'</h3><p class="isub" style="margin:4px 0 8px">Учитель: <b>'+esc(live.by)+'</b></p><button class="btn" style="background:var(--ok)" onclick="openLiveStudent()">Войти в класс на урок</button></div>';
  }
  if(["director","vice","teacher"].includes(me.role)||isDir(uL)){
    h+='<div class="box" style="border-color:var(--acc)"><h3>👨‍🏫 Пульт Учителя / Директора</h3><p class="isub" style="margin:4px 0 8px">Безлимитные уроки, генератор примеров, контроль тетрадей и выставление оценок</p><button class="btn" onclick="openTeacherDesk()">Открыть пульт учителя</button></div>';
  }
  $("mainView").innerHTML=h;
}

async function startBotLesson(){
  let me=dbU[uL]||{},now=srvNow();
  let uses=(me.bot_uses||[]).filter(t=>now-Number(t)<25*3600000);
  if(uses.length>=2&&!isDir(uL))return toast("⏳ Лимит: 2 урока у бота в 25 часов исчерпан!");
  uses.push(now);
  await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{bot_uses:uses});
  let subjs=getSubjs(me.cls_num),subj=subjs[Math.floor(Math.random()*subjs.length)];
  let top=pickTopic(subj,me.cls_num);
  let myGradesCount=grades.filter(g=>g.u_l===uL&&g.subj===subj).length;
  let roll=Math.random(),mode="Урок",w=1.0;
  if(myGradesCount>=2){
    if(roll<0.22){mode="Контрольная работа";w=2.0;}
    else if(roll<0.48){mode="Самостоятельная работа";w=1.5;}
  }
  let durSec=(7+Math.floor(Math.random()*5))*60;
  botSess={subj,top,mode,w,endAt:srvNow()+durSec*1000,copied:false,answered:false,warns:0,lastAct:srvNow(),hwGiven:false,log:["🤖 Здравствуйте! Тема урока: «"+top.t+"». Формат: "+mode+" (вес ×"+w+").","✍️ Запишите в тетрадь конспект: "+top.c]};
  if(mode!=="Урок")postAutoNews("📝 "+mode,"В "+(me.cls_num+me.cls_let)+" классе началась "+mode.toLowerCase()+" по предмету «"+subj+"»!");
  clearInterval(window._botTick);
  window._botTick=setInterval(tickBotLesson,1000);
  paintBotLesson();
}

function tickBotLesson(){
  if(!botSess){clearInterval(window._botTick);return;}
  let left=Math.max(0,Math.floor((botSess.endAt-srvNow())/1000));
  let el=$("botTimer");if(el)el.textContent=String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0");

  if(left===59&&!botSess.hwGiven){
    botSess.hwGiven=true;
    let me=dbU[uL]||{},cls=String(me.cls_num)+String(me.cls_let);
    botSess.log.push("🔔 До конца урока 59 секунд! Записываем домашнее задание в дневник: "+botSess.top.hw);
    sb("sch_hw","POST",{id:"HW_"+srvNow(),cls,subj:botSess.subj,title:"ДЗ от ИИ-учителя ("+botSess.top.t+")",descr:botSess.top.hw,done_by:[],created_at:srvNow()});
    paintBotLesson();
  }
  if(!botSess.copied&&srvNow()-botSess.lastAct>45000){
    botSess.lastAct=srvNow();botSess.warns++;
    if(botSess.warns<=3){
      botSess.log.push("⚠️ Предупреждение "+botSess.warns+"/3: @"+uL+", почему не пишем в тетрадь?!");
      paintBotLesson();
    }else{
      botSess.log.push("❌ Вы бездействовали весь урок! Ставлю 2 в электронный дневник.");
      finishBotLesson("2");return;
    }
  }
  if(left<=0)finishBotLesson(botSess.answered?"5":botSess.copied?"3":"2");
}

function paintBotLesson(){
  if(!botSess)return;
  let me=dbU[uL]||{},inv=me.inv||[];
  let h='<div class="box" style="border-color:var(--acc)"><div style="display:flex;justify-content:space-between"><b>🤖 '+esc(botSess.subj)+' • '+esc(botSess.mode)+'</b><span class="pill" id="botTimer">--:--</span></div>';
  h+='<div style="max-height:170px;overflow-y:auto;margin:8px 0;font-size:13px;line-height:1.4">'+botSess.log.map(x=>'<div style="margin-bottom:5px">'+esc(x)+'</div>').join("")+'</div></div>';

  if(!botSess.copied){
    h+='<div class="box"><div class="lbl" style="margin-top:0">📓 Тетрадь (перепишите конспект выше)</div><textarea id="botNoteIn" rows="2" placeholder="Пишите сюда..." oninput="if(botSess)botSess.lastAct=srvNow()"></textarea><button class="btn" onclick="checkBotNote()">✍️ Сдать тетрадь на проверку</button></div>';
  }else if(!botSess.answered){
    h+='<div class="box"><div class="lbl" style="margin-top:0">❓ Задание на оценку: '+esc(botSess.top.q)+'</div><input id="botAnsIn" placeholder="Ваш ответ..."><div class="r"><button class="btn" onclick="checkBotAns()">Ответить</button>'+(inv.includes("cheat")?'<button class="t" style="flex:none" onclick="useCheat()">📄 Шпаргалка</button>':'')+'</div></div>';
  }
  h+='<div class="r">'+(inv.includes("paper")?'<button class="t" onclick="throwPaper()">🧻 Кинуть бумажку</button>':'')+'<button class="t" style="color:var(--bad)" onclick="finishBotLesson(\'2\')">Сбежать с урока (2)</button></div>';
  $("mainView").innerHTML=h;
}

function checkBotNote(){
  let txt=($("botNoteIn")?.value||"").trim();if(txt.length<5)return toast("Слишком мало написано в тетради!");
  botSess.copied=true;botSess.lastAct=srvNow();
  botSess.log.push("✅ Тетрадь проверена! Отлично записано. Теперь ответьте на вопрос по теме.");
  paintBotLesson();
}
function useCheat(){toast("📄 Подсказка со шпаргалки: "+botSess.top.a);}
async function throwPaper(){
  let me=dbU[uL]||{},inv=(me.inv||[]).filter(x=>x!=="paper");
  await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{inv});
  if(Math.random()<0.5){botSess.log.push("🧻 Вы кинули бумажку! Весь класс рассмеялся, учитель не заметил (+50 Tay)!");await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{tay:Number(me.tay||0)+50});}
  else{botSess.log.push("💢 Учитель поймал вас с бумажкой! Минус балл к оценке!");botSess.w=1.0;}
  paintBotLesson();
}
function checkBotAns(){
  let ans=($("botAnsIn")?.value||"").trim().toLowerCase();if(!ans)return;
  let ok=ans===String(botSess.top.a).toLowerCase();
  botSess.answered=true;
  finishBotLesson(ok?"5":"3");
}
async function finishBotLesson(val){
  let s=botSess;botSess=null;clearInterval(window._botTick);if(!s)return;
  let me=dbU[uL]||{},qtr=getCurQtr();
  if((val==="2"||val==="1")&&Array.isArray(me.inv)&&me.inv.includes("anti2")){
    val="3";let inv=me.inv.filter(x=>x!=="anti2");
    await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{inv});toast("🛡️ Сработала Анти-Двойка! Оценка исправлена на 3!");
  }
  await sb("sch_grades","POST",{id:"G_"+srvNow(),u_l:uL,subj:s.subj,val,weight:s.w,tp:s.mode,qtr,by_who:"ИИ-учитель",created_at:srvNow()});
  let delta=Number((cfg.rew&&cfg.rew[val])||0);
  await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{tay:Math.max(0,Number(me.tay||0)+delta)});
  toast("🎓 Урок окончен! Оценка: "+val+" ("+(delta>=0?"+"+delta:delta)+" Tay)");
  await syncSchool();goTab(0);
}
function openTeacherDesk(){
  let clsOpts="";
  for(let c=1;c<=11;c++)["А","Б","В","Г"].forEach(l=>clsOpts+='<option value="'+c+l+'">'+c+l+' класс</option>');
  let h='<h3>👨‍🏫 Пульт Учителя / Директора</h3>';
  h+='<div class="box"><div class="lbl" style="margin-top:0">1. Выберите класс и предмет</div><div class="r"><select id="tdCls" style="margin:0" onchange="updTdSubjs()">'+clsOpts+'</select><select id="tdSubj" style="margin:0"></select></div>';
  h+='<div class="lbl">2. Подсказки (генератор от класса)</div><div class="r"><button class="t" onclick="genTdHint(\'c\')">💡 Тема</button><button class="t" onclick="genTdHint(\'q\')">🧮 Пример</button><button class="t" onclick="genTdHint(\'hw\')">📚 ДЗ</button></div>';
  h+='<textarea id="tdText" rows="3" placeholder="Текст объяснения, пример или задание для тетради..."></textarea>';
  h+='<div class="r"><button class="btn" onclick="startLiveLesson()">🔴 Начать урок / Отправить</button><button class="t" onclick="forceWriteAll()">✍️ Заставить писать</button></div></div>';
  h+='<div class="box"><div class="lbl" style="margin-top:0">3. Журнал класса: оценки и «Энки» (Н / П)</div><div class="r"><select id="tdVal" style="margin:0"><option value="5">5 (Отлично)</option><option value="4">4 (Хорошо)</option><option value="3">3 (Удовл.)</option><option value="2">2 (Неуд.)</option><option value="1">1 (Кол)</option><option value="Н">Н (Не был)</option><option value="П">П (Прогул)</option></select><select id="tdW" style="margin:0"><option value="1.0">Урок (×1.0)</option><option value="1.5">Самост. (×1.5)</option><option value="2.0">Контр. (×2.0)</option></select></div><div id="tdStuds"></div></div>';
  h+='<button class="t" style="width:100%" onclick="endLiveLesson()">⏹ Завершить живой урок</button>';
  $("mainView").innerHTML=h;updTdSubjs();
}
function updTdSubjs(){
  let cls=$("tdCls")?.value||"1А",num=parseInt(cls);
  $("tdSubj").innerHTML=getSubjs(num).map(s=>'<option value="'+s+'">'+s+'</option>').join("");
  paintTdStuds();
}
function genTdHint(kind){
  let cls=$("tdCls").value,num=parseInt(cls),subj=$("tdSubj").value;
  let top=pickTopic(subj,num);
  $("tdText").value=kind==="c"?("Тема: "+top.t+"\nКонспект: "+top.c):kind==="q"?("Задание классу: "+top.q):("ДЗ: "+top.hw);
}
async function startLiveLesson(){
  let cls=$("tdCls").value,subj=$("tdSubj").value,txt=$("tdText").value.trim();
  cfg.liveLesson={cls,subj,by:(dbU[uL]&&dbU[uL].d)||uL,task:txt||"Слушаем объяснение учителя",force:false,ts:srvNow()};
  await sb("sch_cfg?id=eq.main","PATCH",{data:cfg});
  if(txt.toLowerCase().includes("контрольн"))await postAutoNews("📝 Контрольная работа","В "+cls+" классе идёт контрольная по предмету «"+subj+"»!");
  toast("🔴 Урок запущен для "+cls);paintTdStuds();
}
async function forceWriteAll(){
  let cls=$("tdCls").value,subj=$("tdSubj").value,txt=$("tdText").value.trim()||"Перепишите тему урока в тетрадь!";
  cfg.liveLesson={cls,subj,by:(dbU[uL]&&dbU[uL].d)||uL,task:txt,force:true,ts:srvNow()};
  await sb("sch_cfg?id=eq.main","PATCH",{data:cfg});
  toast("✍️ Всем ученикам "+cls+" отправлено задание в тетрадь!");
}
async function endLiveLesson(){
  cfg.liveLesson=null;await sb("sch_cfg?id=eq.main","PATCH",{data:cfg});
  toast("🔔 Урок завершён");goTab(1);
}
function paintTdStuds(){
  let cls=$("tdCls")?.value||"1А",box=$("tdStuds");if(!box)return;
  let list=Object.values(dbU).filter(u=>u&&u.role==="student"&&(u.cls_num+u.cls_let)===cls);
  box.innerHTML=list.map(u=>{
    let st=u.writing?"✍️ пишет...":u.note?"✅ сдал тетрадь":"💤 бездействует";
    return '<div class="item" style="flex-direction:column;align-items:stretch"><div style="display:flex;justify-content:space-between"><b>'+esc(u.d)+' <span class="isub" style="display:inline">('+st+')</span></b><button class="btn" style="width:auto;padding:4px 10px;font-size:12px" onclick="putGrade(\''+u.l+'\')">Поставить</button></div>'+(u.note?'<div class="isub" style="margin-top:4px;color:var(--txt)">📓 Тетрадь: '+esc(u.note)+'</div>':'')+'</div>';
  }).join("")||'<div class="isub">В этом классе пока нет учеников</div>';
}
async function putGrade(stLogin){
  let subj=$("tdSubj").value,val=$("tdVal").value,w=Number($("tdW").value||1),qtr=getCurQtr();
  let tp=w===2?"Контрольная":w===1.5?"Самостоятельная":"Урок";
  await sb("sch_grades","POST",{id:"G_"+srvNow()+"_"+Math.floor(Math.random()*99),u_l:stLogin,subj,val,weight:w,tp,qtr,by_who:(dbU[uL]?.d)||uL,created_at:srvNow()});
  let st=dbU[stLogin];
  if(st&&cfg.rew&&cfg.rew[val])await sb("sch_users?l=eq."+encodeURIComponent(stLogin),"PATCH",{tay:Math.max(0,Number(st.tay||0)+Number(cfg.rew[val]))});
  toast("✅ Выставлено: "+val+" ("+subj+")");await syncSchool();paintTdStuds();
}

function openLiveStudent(){
  let live=cfg.liveLesson;if(!live)return renderLessons();
  let me=dbU[uL]||{};
  let h='<div class="box" style="border-color:var(--ok)"><h3>🔴 Урок: '+esc(live.subj)+'</h3><p class="isub">Учитель: '+esc(live.by)+'</p><div class="box" style="margin-top:8px;background:var(--card)">'+esc(live.task)+'</div></div>';
  h+='<div class="box"><div class="lbl" style="margin-top:0">📓 Ваша тетрадь '+(live.force?'(Учитель заставил всех писать!)':'')+'</div><textarea id="stLiveNote" rows="3" placeholder="Пишите сюда..." oninput="sb(\'sch_users?l=eq.\'+encodeURIComponent(uL),\'PATCH\',{writing:true})">'+esc(me.note||"")+'</textarea><button class="btn" onclick="saveLiveNote()">✍️ Отправить тетрадь учителю</button></div>';
  h+='<button class="t" style="width:100%" onclick="renderLessons()">Назад</button>';
  $("mainView").innerHTML=h;
}
async function saveLiveNote(){
  let txt=$("stLiveNote").value.trim();
  await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{note:txt,writing:false});
  toast("✅ Тетрадь отправлена учителю!");
}
let _schSubTab=0;
function renderSchool(){
  $("hdrTitle").textContent="🏫 Школа";$("hdrRight").innerHTML='<span class="pill">'+getCurQtr()+' четв.</span>';
  let h='<div class="r"><button class="t'+(_schSubTab===0?' a':'')+'" onclick="_schSubTab=0;renderSchool()">📰 Новости</button><button class="t'+(_schSubTab===1?' a':'')+'" onclick="_schSubTab=1;renderSchool()">🍽 Столовая</button><button class="t'+(_schSubTab===2?' a':'')+'" onclick="_schSubTab=2;renderSchool()">🏆 Топ</button></div>';
  if(_schSubTab===0){
    h+=news.map(n=>'<div class="box"><div style="display:flex;justify-content:space-between"><b>'+esc(n.title)+'</b>'+(n.auto_tp?'<span class="pill" style="font-size:10px">Авто</span>':'')+'</div><p class="isub" style="margin-top:5px;color:var(--txt)">'+esc(n.body)+'</p></div>').join("")||'<div class="isub" style="text-align:center;padding:20px">Новостей пока нет</div>';
  }else if(_schSubTab===1){
    h+='<div class="box"><h3>🍽 Расписание обедов и меню</h3><p style="margin-top:8px;line-height:1.5;font-size:14px">'+esc(cfg.lunch||"12:30–13:10 • Обед в школьной столовой")+'</p></div>';
  }else{
    let studs=Object.values(dbU).filter(u=>u&&u.role==="student").map(u=>({u,avg:calcAvg(u.l)})).sort((a,b)=>b.avg-a.avg);
    h+='<div class="lbl">Топ учеников по среднему баллу</div>';
    h+=studs.map((x,i)=>'<div class="item"><b>#'+(i+1)+'</b><div class="imeta"><div class="iname">'+esc(x.u.d)+' <span class="pill" style="font-size:10px">'+x.u.cls_num+x.u.cls_let+'</span></div><div class="isub">💰 '+Number(x.u.tay||0)+' Tay</div></div><span class="pill">'+(x.avg?x.avg.toFixed(2):"—")+'</span></div>').join("")||'<div class="isub">Учеников пока нет</div>';
  }
  $("mainView").innerHTML=h;
}

function renderShop(){
  let me=dbU[uL]||{},avg=calcAvg(uL),hr=new Date(srvNow()).getHours();
  let isOpen=cfg.shopOpen&&(hr>=Number(cfg.shopFrom||10)&&hr<Number(cfg.shopTo||20))||isDir(uL);
  let minA=Number(cfg.minAvg||3.8),goodAvg=(avg>=minA)||isDir(uL);
  $("hdrTitle").textContent="🛒 Школьный магазин";$("hdrRight").innerHTML='<span class="pill">💰 '+Number(me.tay||0)+' Tay</span>';
  let h='<div class="box"><div>Часы работы магазина: <b>'+Number(cfg.shopFrom||10)+':00 – '+Number(cfg.shopTo||20)+':00</b> • '+(isOpen?'<span style="color:var(--ok)">Открыт</span>':'<span style="color:var(--bad)">Закрыт по расписанию</span>')+'</div><div class="isub" style="margin-top:4px">Требуемый средний балл: <b>'+minA.toFixed(1)+'</b> (Ваш: <b>'+(avg?avg.toFixed(2):"—")+'</b>)</div></div>';
  const items=[
    {id:"cheat",n:"📄 Шпаргалка на урок",d:"Подсказывает точный ответ на вопросе бота",p:250},
    {id:"paper",n:"🧻 Кинуть бумажку в учителя",d:"Шанс рассмешить класс (+50 Tay) или получить замечание",p:150},
    {id:"anti2",n:"🛡️ Анти-Двойка",d:"Автоматически превращает полученную 2 или 1 в 3",p:600},
    {id:"vip",n:"👑 Статус Отличника",d:"Золотой бейдж в профиле и рейтинге",p:1200}
  ];
  items.forEach(it=>{
    h+='<div class="item"><div class="imeta"><div class="iname">'+it.n+'</div><div class="isub">'+it.d+'</div></div><button class="btn" style="width:auto;padding:7px 11px;font-size:12px" onclick="buySchItem(\''+it.id+'\','+it.p+','+(isOpen?1:0)+','+(goodAvg?1:0)+')">'+it.p+' Tay</button></div>';
  });
  $("mainView").innerHTML=h;
}
async function buySchItem(id,p,open,good){
  if(!open)return toast("⏰ Магазин закрыт! Приходите в часы работы.");
  if(!good)return toast("📉 Сначала исправьте оценки! Нужен средний балл от "+Number(cfg.minAvg||3.8));
  let me=dbU[uL]||{};if(Number(me.tay||0)<p)return toast("Недостаточно Tay-баллов");
  let inv=(me.inv||[]).concat([id]);
  await sb("sch_users?l=eq."+encodeURIComponent(uL),"PATCH",{tay:Number(me.tay)-p,inv});
  toast("✅ Куплено!");await syncSchool();renderShop();
}

function renderProfile(){
  let me=dbU[uL]||{},rNames={director:"👑 Директор",vice:"🎖 Помощник директора",teacher:"👨‍🏫 Учитель",student:"🎒 Ученик"};
  $("hdrTitle").textContent="👤 Профиль";$("hdrRight").innerHTML='<span class="pill">'+esc(me.cls_num+me.cls_let)+'</span>';
  let h='<div class="box"><h3>'+esc(me.d)+'</h3><div class="isub" style="margin:4px 0">@'+esc(uL)+' • '+(rNames[me.role]||"Ученик")+' • Возраст: '+me.age+' лет</div><div>Баланс: <b>'+Number(me.tay||0)+' Tay</b> • Инвентарь: <b>'+(me.inv||[]).length+' шт.</b></div></div>';
  if(["director","vice","teacher"].includes(me.role)||isDir(uL)){
    h+='<button class="btn" style="margin-bottom:8px" onclick="openAdminPanel()">⚙️ Панель управления школой</button>';
  }
  h+='<button class="t" style="width:100%;color:var(--bad)" onclick="localStorage.clear();location.reload()">🚪 Выйти из аккаунта</button>';
  $("mainView").innerHTML=h;
}

function openAdminPanel(){
  let me=dbU[uL]||{},isBoss=me.role==="director"||isDir(uL),isVice=isBoss||me.role==="vice";
  let h='<h3>⚙️ Управление школой</h3>';
  h+='<div class="box"><div class="lbl" style="margin-top:0">📚 Задать домашнее задание (ДЗ)</div><div class="r"><input id="hwCls" placeholder="Класс (напр. 7А или ALL)" style="margin:0"><input id="hwSubj" placeholder="Предмет" style="margin:0"></div><input id="hwTitle" placeholder="Тема задания"><textarea id="hwDesc" rows="2" placeholder="Подробное описание задания..."></textarea><button class="btn" onclick="addAdminHw()">Опубликовать ДЗ</button></div>';
  if(isVice){
    h+='<div class="box"><div class="lbl" style="margin-top:0">📰 Новость и 🍽 Столовая</div><input id="nwTitle" placeholder="Заголовок новости"><textarea id="nwBody" rows="2" placeholder="Текст новости..."></textarea><button class="btn" style="margin-bottom:8px" onclick="addAdminNews()">Опубликовать новость</button><input id="lunchIn" value="'+esc(cfg.lunch||"")+'"><button class="t" style="width:100%" onclick="saveLunch()">Сохранить расписание обедов</button></div>';
  }
  if(isBoss){
    h+='<div class="box"><div class="lbl" style="margin-top:0">💰 Награды Tay за оценки и 🛒 Магазин</div><div class="r"><input id="rw5" type="number" value="'+Number(cfg.rew?.[5]||120)+'" placeholder="За 5" style="margin:0"><input id="rw4" type="number" value="'+Number(cfg.rew?.[4]||70)+'" placeholder="За 4" style="margin:0"><input id="rw2" type="number" value="'+Number(cfg.rew?.[2]||-50)+'" placeholder="За 2" style="margin:0"></div><div class="r"><input id="shFrom" type="number" value="'+Number(cfg.shopFrom||10)+'" placeholder="С (час)" style="margin:0"><input id="shTo" type="number" value="'+Number(cfg.shopTo||20)+'" placeholder="До (час)" style="margin:0"><input id="shAvg" type="number" step="0.1" value="'+Number(cfg.minAvg||3.8)+'" placeholder="Мин. балл" style="margin:0"></div><button class="btn" onclick="saveBossCfg()">Сохранить экономику</button></div>';
  }
  h+='<div class="lbl">👥 Люди: перевод в класс и назначение ролей</div>';
  Object.values(dbU).forEach(u=>{
    h+='<div class="box" style="padding:9px;font-size:12px"><b>'+esc(u.d)+'</b> (@'+esc(u.l)+') • Класс: <b>'+u.cls_num+u.cls_let+'</b> • Роль: <b>'+esc(u.role)+'</b>';
    if(isVice)h+='<div class="r" style="margin-top:6px"><input id="mvC_'+u.l+'" type="number" min="1" max="11" value="'+u.cls_num+'" style="margin:0"><select id="mvL_'+u.l+'" style="margin:0">'+["А","Б","В","Г"].map(x=>'<option'+(u.cls_let===x?' selected':'')+'>'+x+'</option>').join("")+'</select><button class="t" style="flex:none" onclick="moveStud(\''+u.l+'\')">Перевести</button></div>';
    if(isBoss&&!isDir(u.l))h+='<div class="r" style="margin:0"><button class="t" style="padding:5px" onclick="setRole(\''+u.l+'\',\'student\')">Ученик</button><button class="t" style="padding:5px" onclick="setRole(\''+u.l+'\',\'teacher\')">Учитель</button><button class="t" style="padding:5px" onclick="setRole(\''+u.l+'\',\'vice\')">Помощник</button></div>';
    h+='</div>';
  });
  h+='<button class="t" style="width:100%" onclick="renderProfile()">Назад в профиль</button>';
  $("mainView").innerHTML=h;
}
async function addAdminHw(){let cls=$("hwCls").value.trim().toUpperCase()||"ALL",subj=$("hwSubj").value.trim(),title=$("hwTitle").value.trim(),descr=$("hwDesc").value.trim();if(!subj||!title)return toast("Заполните предмет и тему");await sb("sch_hw","POST",{id:"HW_"+srvNow(),cls,subj,title,descr,done_by:[],created_at:srvNow()});toast("✅ ДЗ добавлено");await syncSchool();}
async function addAdminNews(){let title=$("nwTitle").value.trim(),body=$("nwBody").value.trim();if(!title||!body)return toast("Заполните новость");await sb("sch_news","POST",{id:"N_"+srvNow(),title,body,auto_tp:false,created_at:srvNow()});toast("✅ Новость опубликована");await syncSchool();}
async function saveLunch(){cfg.lunch=$("lunchIn").value.trim();await sb("sch_cfg?id=eq.main","PATCH",{data:cfg});toast("✅ Расписание обедов сохранено");}
async function saveBossCfg(){cfg.rew={5:Number($("rw5").value),4:Number($("rw4").value),3:20,2:Number($("rw2").value),1:-100};cfg.shopFrom=Number($("shFrom").value);cfg.shopTo=Number($("shTo").value);cfg.minAvg=Number($("shAvg").value);await sb("sch_cfg?id=eq.main","PATCH",{data:cfg});toast("✅ Экономика и магазин сохранены");}
async function moveStud(l){let c=Math.max(1,Math.min(11,Number($("mvC_"+l).value||1))),lt=$("mvL_"+l).value;await sb("sch_users?l=eq."+encodeURIComponent(l),"PATCH",{cls_num:c,cls_let:lt});toast("✅ Переведён в "+c+lt);await syncSchool();openAdminPanel();}
async function setRole(l,r){await sb("sch_users?l=eq."+encodeURIComponent(l),"PATCH",{role:r});toast("✅ Роль обновлена");await syncSchool();openAdminPanel();}
