(function(){
 var RX=/zq[a-z]+1/; var P=window.__zq={runs:{}};
 function pub(){document.documentElement.setAttribute('data-zqout',JSON.stringify(P.runs))}
 window.addEventListener('zqgo',function(e){var a=JSON.parse(document.documentElement.getAttribute('data-zqin'));run(a.name,a.url,a.ms)});
 function run(name,url,ms){
  var old=document.getElementById('zframe'); if(old) old.remove();
  var f=document.createElement('iframe'); f.id='zframe'; f.style.cssText='width:1280px;height:800px';
  var R=P.runs[name]={url:url,hits:[],nwrites:0,xhr:[],listeners:[],nav:[],opens:[],start:null};
  var W=null;
  function rec(p,t,v){v=String(v);R.nwrites++;if(RX.test(v)||v==='control')R.hits.push([p,t,v.slice(0,220)])}
  function hook(w){
   try{ if(w.__zqh||w.location.href==='about:blank')return; }catch(e){return}
   w.__zqh=1; W=w; R.start=R.start||w.document.readyState+' scripts='+w.document.scripts.length; R.nav.push(w.location.href);
   var A=w.EventTarget.prototype.addEventListener;
   w.EventTarget.prototype.addEventListener=function(t){ if(t==='message'||t==='hashchange') R.listeners.push(t+' '+(this===w||this==null?'window':String(this))+' '+String(arguments[1]).slice(0,160)+' @ '+(new Error().stack||'').split('\n')[2]); return A.apply(this,arguments)};
   function acc(o,p){var d=Object.getOwnPropertyDescriptor(o,p); if(!d||!d.set)return; Object.defineProperty(o,p,{configurable:true,get:d.get,set:function(v){rec(p,this.tagName||'',v);return d.set.call(this,v)}})}
   acc(w.Element.prototype,'innerHTML');acc(w.Element.prototype,'outerHTML');acc(w.HTMLScriptElement.prototype,'src');acc(w.HTMLIFrameElement.prototype,'src');acc(w.HTMLIFrameElement.prototype,'srcdoc');acc(w.HTMLAnchorElement.prototype,'href');acc(w.HTMLImageElement.prototype,'src');
   var I=w.Element.prototype.insertAdjacentHTML; w.Element.prototype.insertAdjacentHTML=function(a,h){rec('insertAdjacentHTML',this.tagName,h);return I.apply(this,arguments)};
   var D=w.document.write; w.document.write=function(h){rec('document.write','',h);return D.apply(w.document,arguments)};
   var S=w.Element.prototype.setAttribute; w.Element.prototype.setAttribute=function(n,v){ if(/^(on|src|href|action|formaction|xlink)/i.test(n)) rec('setAttribute '+n,this.tagName,v);return S.apply(this,arguments)};
   w.open=function(u){R.opens.push(String(u));return null};
   var O=w.XMLHttpRequest.prototype.open; w.XMLHttpRequest.prototype.open=function(m,u){R.xhr.push(m+' '+u);return O.apply(this,arguments)};
   var F=w.fetch; w.fetch=function(u){R.xhr.push('fetch '+(u&&u.url||u));return F.apply(this,arguments)};
  }
  document.body.prepend(f); f.src=url;
  var t0=performance.now();
  var iv=setInterval(function(){hook(f.contentWindow); if(performance.now()-t0>ms){clearInterval(iv);
    try{var w=f.contentWindow,d=w.document;
     var c=d.createElement('div'); c.innerHTML='control'; R.control=R.hits.some(function(x){return x[2]==='control'});
     R.end=w.location.href; R.title=d.title; R.onmessage=String(w.onmessage);
     var A=[]; d.querySelectorAll('*').forEach(function(el){for(var i=0;i<el.attributes.length;i++){var a=el.attributes[i];if(RX.test(a.value))A.push(el.tagName+' '+a.name+'='+a.value.slice(0,160))} if(el.value&&typeof el.value==='string'&&RX.test(el.value))A.push(el.tagName+' .value='+el.value)});
     R.attrs=A.slice(0,25);
     var tw=d.createTreeWalker(d.body,4),n,T=[];while(n=tw.nextNode()){if(RX.test(n.data)&&!/SCRIPT|STYLE/.test(n.parentNode.tagName))T.push(n.parentNode.tagName+': '+n.data.trim().slice(0,120))} R.text=T.slice(0,10);
     R.body=d.body.innerText.length;
     R.frames=[].map.call(d.querySelectorAll('iframe'),function(x){return x.src.slice(0,140)});
     R.ext=[].map.call(d.scripts,function(x){return x.src}).filter(function(x){return x&&x.indexOf(location.host+'/')<0}).map(function(x){return x.slice(0,110)});
     R.reads={}; R.err2=[];
     w.addEventListener('error',function(e){R.err2.push(String(e.message).slice(0,140))});
     for(var k=0;k<2;k++)['https://evil.example','null',location.origin,location.origin+'.evil.example'].forEach(function(o){['zqmsg1',{type:'zqmsg1',html:'<b>zqmsg1</b>'},JSON.stringify({event:'zqmsg1'})].forEach(function(v){
       var ev=new w.MessageEvent('message',{data:v,origin:o}); ['origin','data','source','ports'].forEach(function(kk){Object.defineProperty(ev,kk,{get:function(){var s=(new w.Error().stack||'').split('\n')[1]||'';var key=kk+' '+s.trim().slice(0,150);R.reads[key]=(R.reads[key]||0)+1;return kk==='data'?v:kk==='origin'?o:kk==='ports'?[]:null}})}); w.dispatchEvent(ev)})});
     setTimeout(function(){R.msghits=R.hits.filter(function(x){return /zqmsg1/.test(x[2])}).length;R.done=true;pub()},800);
    }catch(e){R.err=String(e);R.done=true;pub()}}},1);
 }
 document.documentElement.setAttribute('data-zqready','1');
})();