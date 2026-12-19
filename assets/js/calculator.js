var SAVE_KEY='housingCalc_v1';
var FIELD_IDS=['type','area','cadastral','propertyRate','benefitPercent','prevTax','maintenanceMonthly','maintenanceRate','capitalMonthly','capitalRate','landTax'];

function num(id){var el=document.getElementById(id);if(!el)return 0;var v=String(el.value).trim().replace(/\s+/g,'').replace(',','.');var n=parseFloat(v);return isNaN(n)?0:n;}
function hasValue(id){return num(id)>0;}
function fmtArea(n){var s=n.toFixed(1);if(s.slice(-2)==='.0')s=s.slice(0,-2);return s.replace('.',',');}
function fmtMoney(n){return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ');}
function setStatus(m,err){var el=document.getElementById('saveStatus');if(!el)return;el.textContent=m;el.style.color=err?'#b91c1c':'#16a34a';clearTimeout(el._t);el._t=setTimeout(function(){el.textContent='';},2500);}
function saveData(){try{var o={};FIELD_IDS.forEach(function(id){var el=document.getElementById(id);if(el)o[id]=el.value;});localStorage.setItem(SAVE_KEY,JSON.stringify(o));setStatus('Данные сохранены');}catch(e){setStatus('Ошибка сохранения: '+e.message,true);}}
function loadData(){try{var raw=localStorage.getItem(SAVE_KEY);if(!raw)return;var o=JSON.parse(raw);FIELD_IDS.forEach(function(id){var el=document.getElementById(id);if(el&&o[id]!==undefined)el.value=o[id];});}catch(e){}}
function clearSaved(){try{localStorage.removeItem(SAVE_KEY);setStatus('Сохранённые данные удалены');}catch(e){}}

function showChoiceModal(label,mVal,rVal,onM,onR){
  document.getElementById('modalText').textContent='Для «'+label+'» заполнены оба поля. Оставьте только один параметр — второе поле будет очищено.';
  var bM=document.getElementById('btnKeepMonthly'),bR=document.getElementById('btnKeepRate');
  bM.textContent='Оставить сумму за месяц: '+mVal+' ₽';
  bR.textContent='Оставить ставку: '+rVal+' ₽/м²';
  bM.onclick=function(){document.getElementById('modal').classList.add('hidden');onM();};
  bR.onclick=function(){document.getElementById('modal').classList.add('hidden');onR();};
  var m=document.getElementById('modal');m.classList.remove('hidden');m.style.display='flex';
}
function resolvePair(monthlyId,rateId,label,next){
  if(hasValue(monthlyId)&&hasValue(rateId)){
    var mVal=document.getElementById(monthlyId).value.trim();
    var rVal=document.getElementById(rateId).value.trim();
    showChoiceModal(label,mVal,rVal,function(){document.getElementById(rateId).value='';if(next)next();},function(){document.getElementById(monthlyId).value='';if(next)next();});
    return false;
  }
  return true;
}
function attachPair(monthlyId,rateId,label){
  var h=function(){resolvePair(monthlyId,rateId,label,null);};
  document.getElementById(monthlyId).addEventListener('change',h);
  document.getElementById(rateId).addEventListener('change',h);
}
function toggleBlocks(){
  var t=document.getElementById('type').value;
  document.getElementById('flatBlock').className=t==='flat'?'':'hidden';
  document.getElementById('houseBlock').className=t==='house'?'':'hidden';
}
function calculate(){
  var t=document.getElementById('type').value;
  if(t!=='flat'){doCalculate();return;}
  var mC=hasValue('maintenanceMonthly')&&hasValue('maintenanceRate');
  var cC=hasValue('capitalMonthly')&&hasValue('capitalRate');
  if(mC){
    resolvePair('maintenanceMonthly','maintenanceRate','Содержание жилья',function(){
      if(hasValue('capitalMonthly')&&hasValue('capitalRate')){resolvePair('capitalMonthly','capitalRate','Капремонт',doCalculate);}
      else{doCalculate();}
    });
    return;
  }
  if(cC){resolvePair('capitalMonthly','capitalRate','Капремонт',doCalculate);return;}
  doCalculate();
}
function doCalculate(){
  var type=document.getElementById('type').value;
  var area=num('area'),cad=num('cadastral'),rate=num('propertyRate'),ben=num('benefitPercent'),prev=num('prevTax'),land=num('landTax');
  var ded=type==='flat'?20:50;
  var taxArea=Math.max(0,area-ded);
  var taxVal=area>0?cad*(taxArea/area):0;
  var raw=taxVal*(rate/100);
  var afterBen=raw*(1-Math.min(100,Math.max(0,ben))/100);
  var finalTax=afterBen,capped=false;
  if(prev>0&&afterBen>prev*1.1){finalTax=prev*1.1;capped=true;}
  var monthly=0,yearly=finalTax,details='';
  if(type==='flat'){
    var mm=num('maintenanceMonthly'),mr=num('maintenanceRate');
    var maint=mm>0?mm:(mr>0&&area>0?mr*area:0);
    var cm=num('capitalMonthly'),cr=num('capitalRate');
    var cap=cm>0?cm:(cr>0&&area>0?cr*area:0);
    monthly=maint+cap;yearly+=monthly*12;
    details='<p>Облагаемая площадь: '+fmtArea(taxArea)+' м² (вычет '+ded+' м²)</p>'+
      '<p>Облагаемая стоимость: '+fmtMoney(taxVal)+' ₽</p>'+
      '<p>Налог расчётный: '+fmtMoney(raw)+' ₽/год'+(ben>0?' (после льготы '+ben+'%: '+fmtMoney(afterBen)+' ₽)':'')+'</p>'+
      (capped?'<p><em>Применён лимит роста +10%</em></p>':'')+
      '<p>Налог к уплате: <strong>'+fmtMoney(finalTax)+' ₽/год</strong></p>'+
      '<p>Содержание жилья: <strong>'+fmtMoney(maint)+' ₽/мес</strong> / '+fmtMoney(maint*12)+' ₽/год</p>'+
      '<p>Капремонт: <strong>'+fmtMoney(cap)+' ₽/мес</strong> / '+fmtMoney(cap*12)+' ₽/год</p>';
  }else{
    yearly+=land;
    details='<p>Облагаемая площадь: '+fmtArea(taxArea)+' м² (вычет '+ded+' м²)</p>'+
      '<p>Облагаемая стоимость: '+fmtMoney(taxVal)+' ₽</p>'+
      '<p>Налог расчётный: '+fmtMoney(raw)+' ₽/год'+(ben>0?' (после льготы '+ben+'%: '+fmtMoney(afterBen)+' ₽)':'')+'</p>'+
      (capped?'<p><em>Применён лимит роста +10%</em></p>':'')+
      '<p>Налог к уплате: <strong>'+fmtMoney(finalTax)+' ₽/год</strong></p>'+
      '<p>Земельный налог: <strong>'+fmtMoney(land)+' ₽/год</strong></p>';
  }
  var totalMonth=monthly+finalTax/12;
  document.getElementById('result').innerHTML=details+'<hr style="border:none;border-top:1px solid #e5e7eb;margin:12px 0">'+
    '<p>Итого в месяц: <strong>'+fmtMoney(totalMonth)+' ₽</strong></p>'+
    '<p>Итого в год: <strong>'+fmtMoney(yearly)+' ₽</strong></p>';
  var st=document.getElementById('jsStatus');if(st)st.textContent=' · скрипт активен';
}

document.addEventListener('DOMContentLoaded',function(){
  document.getElementById('type').addEventListener('change',toggleBlocks);
  attachPair('maintenanceMonthly','maintenanceRate','Содержание жилья');
  attachPair('capitalMonthly','capitalRate','Капремонт');
  document.getElementById('btnCalc').addEventListener('click',calculate);
  document.getElementById('btnPrint').addEventListener('click',function(){window.print();});
  document.getElementById('btnSave').addEventListener('click',saveData);
  document.getElementById('btnClear').addEventListener('click',clearSaved);
  loadData();toggleBlocks();
  var st=document.getElementById('jsStatus');if(st)st.textContent=' · скрипт активен';
});
window.calculate=calculate;window.saveData=saveData;window.clearSaved=clearSaved;
