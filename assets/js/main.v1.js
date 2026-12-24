(function(){
  'use strict';
  var dr=document.querySelector('[data-drawer]'),op=document.querySelector('[data-open-drawer]'),
      cl=document.querySelector('[data-close-drawer]'),last=null;
  function open(){
    if(!dr)return; last=document.activeElement; dr.hidden=false; document.body.style.overflow='hidden';
    var f=dr.querySelector('a,button'); if(f)f.focus();
  }
  function close(){
    if(!dr)return; dr.hidden=true; document.body.style.overflow=''; if(last)last.focus();
  }
  if(op)op.addEventListener('click',open);
  if(cl)cl.addEventListener('click',close);
  if(dr)dr.addEventListener('click',function(e){if(e.target===dr)close();});
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&dr&&!dr.hidden)close();
    if(e.key==='Tab'&&dr&&!dr.hidden){
      var f=dr.querySelectorAll('a,button'),first=f[0],lastEl=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();lastEl.focus();}
      else if(!e.shiftKey&&document.activeElement===lastEl){e.preventDefault();first.focus();}
    }
  });

  /* конструктор модуля */
  var box=document.querySelector('[data-cfg]');
  if(box){
    var DIMS={c20:{l:6.06,w:2.44,t:'20 футов'},c40:{l:12.19,w:2.44,t:'40 футов'}};
    var AREA={c20:14.8,c40:29.7};
    var out=box.querySelector('[data-out]'),big=box.querySelector('[data-big]'),
        desc=box.querySelector('[data-desc]'),list=box.querySelector('[data-list]'),
        art=box.querySelector('[data-art]');
    function state(){
      var cont=box.querySelector('input[name="cont"]:checked').value;
      var opts=[];
      box.querySelectorAll('input[name="opt"]:checked').forEach(function(i){opts.push(i.value);});
      return {cont:cont,opts:opts};
    }
    function draw(s){
      var has=function(k){return s.opts.indexOf(k)>-1;};
      var W=420,H=190,x=30,y=52,w=360,h=100;
      if(s.cont==='c40'){w=372;}
      var ribs='',i=0;
      for(i=8;i<w-6;i+=11){ribs+='<line x1="'+(x+i)+'" y1="'+(y+4)+'" x2="'+(x+i)+'" y2="'+(y+h-4)+'" stroke="#E1E3DF" stroke-width="3"/>';}
      var win='';
      if(has('okna')){
        win+='<rect x="'+(x+26)+'" y="'+(y+22)+'" width="64" height="42" fill="#BEE3F5" stroke="#141414" stroke-width="2"/>';
        win+='<rect x="'+(x+108)+'" y="'+(y+22)+'" width="64" height="42" fill="#BEE3F5" stroke="#141414" stroke-width="2"/>';
      }
      if(has('vitrazh')){
        win+='<rect x="'+(x+w-118)+'" y="'+(y+12)+'" width="96" height="'+(h-24)+'" fill="#BEE3F5" stroke="#141414" stroke-width="2"/>';
        win+='<line x1="'+(x+w-70)+'" y1="'+(y+12)+'" x2="'+(x+w-70)+'" y2="'+(y+h-12)+'" stroke="#141414" stroke-width="2"/>';
      }
      var door='';
      if(has('dver')){door='<rect x="'+(x+w/2-22)+'" y="'+(y+h-58)+'" width="44" height="58" fill="#3A3C38" stroke="#141414" stroke-width="2"/>';}
      var terr='';
      if(has('terrasa')){
        terr='<rect x="'+(x+14)+'" y="'+(y+h)+'" width="'+(w-28)+'" height="10" fill="#C9A87C"/>';
        var k=0; for(k=0;k<w-28;k+=16){terr+='<line x1="'+(x+14+k)+'" y1="'+(y+h)+'" x2="'+(x+14+k)+'" y2="'+(y+h+10)+'" stroke="#B08F62" stroke-width="1.5"/>';}
      }
      var chim='';
      if(has('otoplenie')){chim='<rect x="'+(x+w-70)+'" y="'+(y-20)+'" width="16" height="22" fill="#3A3C38"/>';}
      var santeh='';
      if(has('santeh')){santeh='<circle cx="'+(x+w-40)+'" cy="'+(y+30)+'" r="9" fill="#fff" stroke="#141414" stroke-width="2"/>';}
      art.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Схема модуля">'+
        '<line x1="10" y1="'+(y+h+22)+'" x2="'+(W-10)+'" y2="'+(y+h+22)+'" stroke="#141414" stroke-width="2"/>'+
        '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#F2F3F1" stroke="#141414" stroke-width="2.5"/>'+
        ribs+win+door+santeh+chim+terr+
        '<text x="'+x+'" y="'+(y-10)+'" font-family="Golos Text,sans-serif" font-size="12" font-weight="700" fill="#5C5F5B">'+
        (s.cont==='c40'?'40 ФУТОВ · 12,19 М':'20 ФУТОВ · 6,06 М')+'</text></svg>';
    }
    function calc(){
      var s=state(),d=DIMS[s.cont],has=function(k){return s.opts.indexOf(k)>-1;};
      big.textContent=AREA[s.cont].toFixed(1).replace('.',',')+' м²';
      desc.textContent='Габариты '+d.l.toFixed(2).replace('.',',')+' × '+d.w.toFixed(2).replace('.',',')+' м, контейнер '+d.t+'.';
      var items=['Металлический каркас и утепление','Внутренняя обшивка','Электрика: разводка и щит'];
      if(has('okna'))items.push('Окна: 2 шт.');
      if(has('vitrazh'))items.push('Панорамный витраж');
      if(has('dver'))items.push('Входная дверь');
      if(has('santeh'))items.push('Санузел: подводка воды и канализации');
      if(has('kuhnya'))items.push('Зона кухни: мойка и розетки');
      if(has('otoplenie'))items.push('Отопление');
      if(has('terrasa'))items.push('Терраса');
      if(has('otdelka'))items.push('Наружная отделка и покраска');
      list.innerHTML=items.map(function(t){return '<li>'+t+'</li>';}).join('');
      draw(s);
    }
    box.addEventListener('change',calc);
    box.addEventListener('input',calc);
    calc();
  }

  /* форма */
  var f=document.querySelector('[data-form]');
  if(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var g=function(n){var el=f.querySelector('[name="'+n+'"]');return el?el.value.trim():'';};
      var txt='Заявка с сайта. Имя: '+(g('name')||'—')+'. Телефон: '+(g('phone')||'—')+'. Задача: '+(g('msg')||'—');
      var done=function(){
        var ok=f.querySelector('[data-ok]');
        if(ok){ok.textContent='Текст заявки скопирован. Вставьте его в Viber или Telegram — откроем чат в один клик.';ok.classList.add('on');}
        window.open('viber://chat?number=%2B375296630350','_blank');
      };
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,function(){alert(txt);});}
      else{alert(txt);}
    });
  }
})();
