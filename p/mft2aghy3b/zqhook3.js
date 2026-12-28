(function(){
 if(window.__zq3)return 'already';
 window.__zq3=1; var L=[]; window.__zqlog=L;
 function log(s){ if(L.length<300) L.push(String(s).slice(0,400)); try{ document.documentElement.setAttribute('data-zqout', JSON.stringify(L)); }catch(e){} }
 function isH(s){ s=String(s); return s.charAt(0)==='<' && s.charAt(s.length-1)==='>'; }
 function mk(s){ return /zq|onerror|javascript:|%3C|</i.test(String(s)); }
 var d=document.createElement('div'); d.innerHTML='<b>zqcontrol</b>'; log('CTRL innerHTML '+d.innerHTML);
 var ip=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
 Object.defineProperty(Element.prototype,'innerHTML',{configurable:true,enumerable:true,get:ip.get,
   set:function(v){ if(mk(v)) log('SINK innerHTML '+v+' @ '+(new Error().stack||'').split('\n').slice(2,4).join('|')); return ip.set.call(this,v); }});
 var J=window.jQuery;
 if(J){
   log('JQVER '+J.fn.jquery);
   var orig=J;
   var w=function(s,c){ if(typeof s==='string'&&(isH(s)||mk(s))) log('JQ$ '+(isH(s)?'HTML':'SEL')+' '+s+' @ '+(new Error().stack||'').split('\n').slice(2,3).join('|')); return orig.apply(this,arguments); };
   for(var k in orig){ try{ w[k]=orig[k]; }catch(e){} }
   w.fn=orig.fn; w.prototype=orig.prototype;
   ['parseHTML','globalEval','getScript'].forEach(function(n){ var o=orig[n]; if(o) w[n]=function(){ log('JQ.'+n+' '+String(arguments[0]).slice(0,300)); return o.apply(this,arguments); }; });
   ['html','append','prepend','after','before','replaceWith','wrapInner'].forEach(function(n){ var o=orig.fn[n]; if(o) orig.fn[n]=function(){ var a=arguments[0]; if(typeof a==='string'&&a) log('FN.'+n+' '+a.slice(0,250)); return o.apply(this,arguments); }; });
   window.jQuery=w; window.$=w;
 } else log('NOJQ');
 var sa=Element.prototype.setAttribute;
 Element.prototype.setAttribute=function(n,v){ if(/^(src|href|srcdoc|action|formaction|on)/i.test(n)&&mk(v)) log('ATTR '+n+'='+v); return sa.apply(this,arguments); };
 window.zqerr1=function(){ log('XSSFIRED'); document.title='ZQXSS'; };
 log('HASH '+location.hash); log('SEARCH '+location.search);
 log('ANCHORS '+document.querySelectorAll('a[href*="#"]:not([href="#"])').length);
 log('TABS '+document.querySelectorAll('ul.tabs li, .tab-accordion-heading').length);
 log('DATAMETHOD '+document.querySelectorAll('[data-method]').length);
 log('DATATABLE '+document.querySelectorAll('.datatable,#app-list,#user-list').length);
 log('NEWAPP '+document.querySelectorAll('#new_app').length);
 log('INSTALLED');
})();
