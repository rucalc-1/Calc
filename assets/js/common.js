window.onerror=function(msg,src,line,col){var d=document.getElementById('jsDiag');if(d){d.style.display='block';d.textContent='Ошибка скрипта: '+msg+' (строка '+line+', символ '+col+')';}return false;};

var helpData={
area:{title:'Площадь',html:'<p>Можно вводить целое или дробное число: <strong>69</strong> или <strong>69.3</strong>.</p><p>Разделитель — точка или запятая: <strong>69.3</strong> и <strong>69,3</strong> принимаются одинаково.</p><p>Площадь используется для налогового вычета (20 м² квартира, 50 м² дом) и для расчёта содержания/капремонта по ставке за м². Если площадь меньше вычета, налоговая база нулевая.</p>'},
maint:{title:'Содержание жилья',html:'<p>Плата управляющей компании за общее имущество дома.</p><p>В квитанции бывает указана либо <strong>общая сумма за месяц</strong>, либо <strong>ставка за 1 м²</strong>. Заполните только одно поле: сумма — если есть итоговая цифра; ставка — если есть тариф, калькулятор умножит на площадь.</p><p>При заполнении обоих полей появится выбор, какое оставить.</p><p><strong>Где уточнить:</strong> квитанция ЖКХ, <a href="https://dom.gosuslugi.ru/" target="_blank">ГИС ЖКХ</a>, управляющая компания или ТСЖ.</p>'},
cap:{title:'Капремонт',html:'<p>Отдельный обязательный взнос на капитальный ремонт дома (обычно 15–20 ₽/м²).</p><p>Заполните только одно поле: <strong>сумму за месяц</strong> или <strong>ставку за м²</strong>. При заполнении обоих появится выбор.</p><p><strong>Где уточнить:</strong> квитанция ЖКХ, <a href="https://dom.gosuslugi.ru/" target="_blank">ГИС ЖКХ</a>, региональный оператор капремонта.</p>'},
cad:{title:'Кадастровая стоимость',html:'<p>Стоимость объекта по государственной кадастровой оценке, внесённая в ЕГРН. Именно от неё считается налог на имущество, а не от рыночной цены.</p><p><strong>Где посмотреть:</strong></p><ul><li><a href="https://rosreestr.gov.ru/wps/portal/online_request" target="_blank">Сервис Росреестра «Справочная информация online»</a></li><li><a href="https://nspd.gov.ru/map" target="_blank">Публичная кадастровая карта (НСПД)</a></li><li><a href="https://www.gosuslugi.ru/" target="_blank">Госуслуги — выписка из ЕГРН</a></li></ul><p>Официальный документ — выписка из ЕГРН. Завышенную стоимость можно оспорить через комиссию или суд с отчётом оценщика.</p>'},
rate:{title:'Ставка налога на имущество',html:'<p>Базовая федеральная ставка для жилья — <strong>0,1%</strong> (ст. 406 НК РФ). Муниципалитеты могут устанавливать ставку в пределах <strong>0–0,3%</strong>.</p><p>Для дорогой недвижимости (свыше 300 млн ₽) ставки выше — до 2–2,5%.</p><p><strong>Где уточнить:</strong></p><ul><li><a href="https://www.nalog.gov.ru/rn77/service/tax/" target="_blank">Сервис ФНС по ставкам и льготам</a></li><li><a href="https://www.consultant.ru/document/cons_doc_LAW_28165/" target="_blank">НК РФ, ст. 406</a></li></ul><p>В Самаре для квартир ставка <strong>0,3%</strong>.</p>'},
ben:{title:'Льгота по налогу',html:'<p>Льгота уменьшает рассчитанный налог: <strong>0%</strong> — нет льготы, <strong>100%</strong> — полное освобождение.</p><p>Федеральные льготы (ст. 407 НК РФ): пенсионеры, инвалиды I и II групп, инвалиды с детства, участники боевых действий и др. Местные льготы могут быть для многодетных семей.</p><p><strong>Где проверить:</strong></p><ul><li><a href="https://www.nalog.gov.ru/rn77/taxation/taxes/imuch/" target="_blank">Раздел ФНС о налоге на имущество</a></li><li><a href="https://www.gosuslugi.ru/" target="_blank">Личный кабинет налогоплательщика</a></li></ul><p>Если льгота уже учтена ФНС, в калькуляторе её указывать не нужно.</p>'},
prev:{title:'Налог за прошлый год и лимит роста',html:'<p>По ст. 408 НК РФ рост налога ограничен коэффициентом <strong>1,1</strong> — не более <strong>+10%</strong> к прошлому году.</p><p>Если указать налог за прошлый год, калькулятор ограничит сумму значением «прошлый × 1,1». Пустое поле — лимит не применяется.</p><p><strong>Где посмотреть:</strong></p><ul><li>В налоговом уведомлении или квитанции за прошлый год.</li><li><a href="https://www.gosuslugi.ru/" target="_blank">Личный кабинет налогоплательщика</a></li><li><a href="https://www.consultant.ru/document/cons_doc_LAW_28165/" target="_blank">НК РФ, ст. 408</a></li></ul>'},
news2027:{title:'Нововведения ЖКХ 2027',html:
'<p><strong>1. Электронные квитанции через «Госуслуги» (с 1 сентября 2027 г.)</strong></p>'+
'<p>По закону № 271-ФЗ от 26.07.2026 основным способом доставки платёжек станет личный кабинет на портале «Госуслуги». Переход добровольный: бумажная квитанция сохранится, в том числе для тех, кто не пользуется интернетом. Электронная квитанция будет считаться доставленной надлежащим образом.</p>'+
'<p><strong>2. «Платные квитанции» — плата за бумажную доставку</strong></p>'+
'<p>Речь не о самой квитанции, а о её бумажной доставке: управляющие компании и ресурсоснабжающие организации будут платить «Почте России» от 7 до 30 ₽ за отправление (зависит от региона). На жителей напрямую это не ложится, но рост издержек УК может косвенно отразиться на платежах или содержании домов. Электронная доставка через «Госуслуги» для УК бесплатна.</p>'+
'<p><strong>3. Рост тарифов с 1 июля 2027 года</strong></p>'+
'<p>Повышение тарифов на коммунальные услуги: в среднем по России около <strong>11%</strong>. Разброс по регионам — от 7,9% (Ивановская область) до 20,5% (Северная Осетия); Москва — около 13%, Санкт-Петербург — около 15%.</p>'+
'<p><strong>Полезные ссылки:</strong></p>'+
'<ul>'+
'<li><a href="https://www.gosuslugi.ru/" target="_blank" rel="noopener">Госуслуги</a> — личный кабинет и электронные квитанции.</li>'+
'<li><a href="https://dom.gosuslugi.ru/" target="_blank" rel="noopener">ГИС ЖКХ</a> — информация о тарифах и начислениях.</li>'+
'<li><a href="https://www.consultant.ru/document/cons_doc_LAW_28165/" target="_blank" rel="noopener">Налоговый кодекс РФ</a> — общие нормы по имущественным налогам.</li>'+
'</ul>'},
cost2027:{title:'Удорожание жилья и земли 2027',html:
'<p><strong>1. Усиление контроля за недвижимостью и землёй</strong></p>'+
'<p>С 2027 года Роскадастр получает финансовый стимул (до 50% от дополнительных поступлений в бюджет) выявлять неточности в ЕГРН. Собственники незарегистрированных пристроек (бани, гаражи, мансарды), участков с неточными границами или самовольной перепланировкой могут получить налоговые уведомления на суммы, в разы превышающие привычные.</p>'+
'<p><strong>2. Налог на землю и коммерческое использование</strong></p>'+
'<p>Для участков, используемых в коммерческих целях (гостевые дома, автосервисы и т.п.), ставка может составлять до <strong>1,5%</strong>. С учётом повышающих коэффициентов платёж может вырасти в десятки раз. При изменении вида разрешённого использования или росте кадастровой стоимости налог пересчитывается по новой стоимости.</p>'+
'<p><strong>3. Ограничение роста +10% (коэффициент 1,1)</strong></p>'+
'<p>С 2027 года ограничение роста налога не более чем на 10% в год <strong>не применяется</strong>, если в ЕГРН изменились характеристики объекта (категория земли, площадь, разрешённое использование, назначение), повлёкшие рост кадастровой стоимости.</p>'+
'<p><strong>4. Сельхозземли: повышенная ставка до 1,5%</strong></p>'+
'<p>С 1 января 2027 года расширяется перечень оснований для повышенной ставки по земельному налогу для участков сельхозназначения. Нарушения, выявленные дистанционным контролем (например, зарастание), могут стать основанием для начисления по повышенной ставке.</p>'+
'<p><strong>5. Коммунальные платежи и капремонт</strong></p>'+
'<p>С 1 июля 2027 года средний рост тарифов ЖКХ по России — около <strong>11%</strong> (разброс от 7,9% до 20,5% по регионам). Взносы на капремонт не ограничены предельными индексами ЖКХ и могут вырасти в другие сроки; в отдельных регионах уже запланирован рост (например, в Нижегородской области с 1 января 2027 года — более чем на 29%).</p>'+
'<p><strong>6. Поверка счётчиков и реестр «Аршин»</strong></p>'+
'<p>С 1 сентября 2027 года планируется ввести плату за передачу сведений о поверке приборов учёта в государственный реестр «Аршин». Формально плата ляжет на организации, проводящие поверку, но эти расходы могут быть включены в стоимость услуги, и процедура поверки может заметно подорожать.</p>'+
'<p><strong>Полезные ссылки:</strong></p>'+
'<ul>'+
'<li><a href="https://rosreestr.gov.ru/" target="_blank" rel="noopener">Росреестр</a> — проверка данных ЕГРН и кадастровой стоимости.</li>'+
'<li><a href="https://www.nalog.gov.ru/" target="_blank" rel="noopener">ФНС России</a> — налоги, ставки, льготы и личный кабинет.</li>'+
'<li><a href="https://dom.gosuslugi.ru/" target="_blank" rel="noopener">ГИС ЖКХ</a> — тарифы, начисления и капремонт.</li>'+
'<li><a href="https://www.gosuslugi.ru/" target="_blank" rel="noopener">Госуслуги</a> — уведомления и выписки.</li>'+
'</ul>'}
};

function openHelp(key){
  var item=helpData[key];if(!item)return;
  document.getElementById('helpTitle').textContent=item.title;
  document.getElementById('helpBody').innerHTML=item.html;
  var hm=document.getElementById('helpModal');
  hm.classList.remove('hidden');hm.style.display='flex';
  var pw=document.getElementById('pageWrap');if(pw)pw.classList.add('blur');
  var hc=document.querySelector('.help-content');if(hc)hc.classList.remove('big');
  var bz=document.getElementById('btnZoom');if(bz)bz.textContent='Увеличить текст';
}
function closeHelp(){
  var hm=document.getElementById('helpModal');
  if(hm){hm.classList.add('hidden');hm.style.display='none';}
  var pw=document.getElementById('pageWrap');if(pw)pw.classList.remove('blur');
}
function toggleZoom(){
  var hc=document.querySelector('.help-content');if(!hc)return;
  hc.classList.toggle('big');
  var bz=document.getElementById('btnZoom');
  if(bz)bz.textContent=hc.classList.contains('big')?'Обычный текст':'Увеличить текст';
}

/* === Поиск по сайту и справкам === */
function getSearchItems(){
  var inSub=location.pathname.indexOf('/calculator')!==-1;
  var calcHref=inSub?'./':'calculator/';
  var homeHref=inSub?'../index.html':'index.html';
  return [
    {title:'Калькулятор расходов',desc:'Налоги, содержание, капремонт, квартира и дом',href:calcHref,kw:'калькулятор расход налог квартира дом содержание капремонт расчёт'},
    {title:'Главная страница',desc:'Меню разделов и ссылки',href:homeHref,kw:'главная меню домсчёт'},
    {title:'Нововведения ЖКХ 2027',desc:'Квитанции, тарифы, капремонт',help:'news2027',kw:'жкх 2027 нововведения квитанции госуслуги тарифы рост почта бумажные'},
    {title:'Удорожание жилья и земли 2027',desc:'ЕГРН, налог на землю, счётчики',help:'cost2027',kw:'удорожание 2027 земля налог егрн роскадастр сельхозземли капремонт аршин счётчики поверка 1.5'},
    {title:'Площадь и вычет',desc:'Дробные числа, 20 м² / 50 м²',help:'area',kw:'площадь вычет 20 50 дробная запятая точка квадратные метры'},
    {title:'Содержание жилья',desc:'Сумма за месяц или ставка за м²',help:'maint',kw:'содержание жилья ук управляющая компания ставка месяц квитанция'},
    {title:'Капремонт',desc:'Взнос за месяц или ставка за м²',help:'cap',kw:'капремонт взнос ставка месяц квитанция'},
    {title:'Кадастровая стоимость',desc:'Откуда взять и как проверить',help:'cad',kw:'кадастровая стоимость росреестр нспд егрн госуслуги'},
    {title:'Ставка налога',desc:'0,1% базовая, до 0,3% в городах',help:'rate',kw:'ставка налог 0.1 0.3 самара имущество'},
    {title:'Льгота по налогу',desc:'Пенсионеры, инвалиды, многодетные',help:'ben',kw:'льгота пенсионер инвалид многодетный вычет освобождение'},
    {title:'Налог за прошлый год',desc:'Лимит роста +10% (ст. 408 НК РФ)',help:'prev',kw:'прошлый год лимит 10 процент 1.1 коэффициент'},
    {title:'ГИС ЖКХ',desc:'Тарифы и начисления',href:'https://dom.gosuslugi.ru/',kw:'гис жкх тарифы начисления'},
    {title:'Росреестр',desc:'ЕГРН и кадастровая стоимость',href:'https://rosreestr.gov.ru/',kw:'росреестр егрн кадастр'},
    {title:'ФНС России',desc:'Налоги, ставки, льготы',href:'https://www.nalog.gov.ru/',kw:'фнс налог ставки льготы'}
  ];
}
function normSearch(s){return String(s||'').toLowerCase().replace(/ё/g,'е').trim();}

function renderSearch(query){
  var box=document.getElementById('searchResults');if(!box)return;
  var items=getSearchItems();
  var q=normSearch(query);
  var list=items.filter(function(it){
    if(!q)return true;
    var hay=normSearch(it.title+' '+it.desc+' '+(it.kw||''));
    return hay.indexOf(q)!==-1;
  });
  if(!list.length){
    box.innerHTML='<div class="search-empty">Ничего не найдено. Попробуйте: налог, капремонт, тарифы, ЕГРН, счётчики.</div>';
    return;
  }
  box.innerHTML='';
  list.forEach(function(it){
    var el=document.createElement(it.href?'a':'button');
    el.className='search-item';
    if(it.href){
      el.href=it.href;
      if(it.href.indexOf('http')===0){el.target='_blank';el.rel='noopener';}
      el.addEventListener('click',closeSearch);
    }else{
      el.type='button';
      el.addEventListener('click',function(){closeSearch();openHelp(it.help);});
    }
    el.innerHTML='<strong>'+it.title+'</strong><span>'+it.desc+'</span>';
    box.appendChild(el);
  });
}
function openSearch(){
  var sm=document.getElementById('searchModal');if(!sm)return;
  sm.classList.remove('hidden');sm.style.display='flex';
  var pw=document.getElementById('pageWrap');if(pw)pw.classList.add('blur');
  var inp=document.getElementById('searchInput');
  if(inp){inp.value='';renderSearch('');setTimeout(function(){inp.focus();},60);}
}
function closeSearch(){
  var sm=document.getElementById('searchModal');
  if(sm){sm.classList.add('hidden');sm.style.display='none';}
  var pw=document.getElementById('pageWrap');if(pw)pw.classList.remove('blur');
}

window.openHelp=openHelp;window.closeHelp=closeHelp;window.openSearch=openSearch;window.closeSearch=closeSearch;

document.addEventListener('DOMContentLoaded',function(){
  var bz=document.getElementById('btnZoom');if(bz)bz.addEventListener('click',toggleZoom);
  var hc=document.getElementById('helpClose');if(hc)hc.addEventListener('click',closeHelp);
  var hm=document.getElementById('helpModal');
  if(hm)hm.addEventListener('click',function(e){if(e.target===this)closeHelp();});

  var inp=document.getElementById('searchInput');
  if(inp)inp.addEventListener('input',function(){renderSearch(inp.value);});
  var scl=document.getElementById('searchCloseBtn');if(scl)scl.addEventListener('click',closeSearch);
  var sm=document.getElementById('searchModal');
  if(sm)sm.addEventListener('click',function(e){if(e.target===this)closeSearch();});

  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'){closeHelp();closeSearch();var m=document.getElementById('modal');if(m)m.classList.add('hidden');}
  });

  document.querySelectorAll('.help-btn').forEach(function(b){
    b.addEventListener('click',function(){openHelp(b.getAttribute('data-help'));});
  });
  document.querySelectorAll('[data-open-help]').forEach(function(el){
    el.addEventListener('click',function(){openHelp(el.getAttribute('data-open-help'));});
    el.addEventListener('keydown',function(e){
      if(e.key==='Enter'||e.key===' '){e.preventDefault();openHelp(el.getAttribute('data-open-help'));}
    });
  });

  var hSearch=document.getElementById('btnHexSearch');if(hSearch)hSearch.addEventListener('click',openSearch);
  var hNews=document.getElementById('btnHexNews');if(hNews)hNews.addEventListener('click',function(){openHelp('news2027');});
  var hCost=document.getElementById('btnHexCost');if(hCost)hCost.addEventListener('click',function(){openHelp('cost2027');});

  var bn=document.getElementById('btnNews');if(bn)bn.addEventListener('click',function(){openHelp('news2027');});
  var bc=document.getElementById('btnCost');if(bc)bc.addEventListener('click',function(){openHelp('cost2027');});
});
