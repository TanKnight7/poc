// Test instrumentation: lists message listeners of a same-origin page. Stores results in the page only.
window.__hkRun=function(P,O){var S=window.__hk={P:P,O:O,L:{},PM:[],api:{},hits:{},nm:0,nav:[],done:false,bl:[]};
if(O.pin){var m=document.createElement('meta');m.httpEquiv='Content-Security-Policy';m.content='frame-src '+location.origin+P.split('?')[0];document.head.appendChild(m)}
var KW=/self\.parent|window\.parent\b|parent\s*!==?\s*(?:window|self)|window\.opener|\.opener\b|window\.name\b|parent\.postMessage|isInIframe|inIframe|isIframe|addEventListener\(["']message["']|onmessage\s*=|\.expose\(|windowEndpoint/g;
var BAD=/(Create|Delete|Update|Modify|Attach|Detach|Set|Put|Add|Remove|Enable|Disable|Open|Activate|Subscribe|Start|Stop|Submit|Register|Agree|Accept|Bind|Unbind|Send)[A-Z]/;
window.addEventListener('message',function(e){try{S.PM.push(['toParent',JSON.stringify(e.data).slice(0,400),e.origin])}catch(x){S.PM.push(['toParent','?'+e.data])}});
function scan(w){Object.getOwnPropertyNames(w).forEach(function(k){var a;try{a=w[k]}catch(e){return}if(!a||!w.Array.isArray(a)||!Object.prototype.hasOwnProperty.call(a,'push')||!/chunk|jsonp/i.test(k))return;var q=null;try{a.push([['zq'+Math.random()],{},function(x,y,z){q=z||x}])}catch(e){}var M={};for(var i=0;i<a.length;i++)if(a[i]&&a[i][1]&&typeof a[i][1]==='object')Object.assign(M,a[i][1]);if(q&&q.m)Object.assign(M,q.m);S.nm+=Object.keys(M).length;
Object.keys(M).forEach(function(id){if(typeof M[id]!=='function')return;var s=Function.prototype.toString.call(M[id]),x,c=0;KW.lastIndex=0;while((x=KW.exec(s))&&c<6){c++;(S.hits[k.slice(0,30)+'#'+id]=S.hits[k.slice(0,30)+'#'+id]||[]).push(x[0]+'@'+x.index+'/'+s.length+': '+s.slice(Math.max(0,x.index-160),x.index+320).replace(/\s+/g,' '))}})})}
function hook(w){S.nav.push(w.location.href+' ['+w.document.scripts.length+'/'+w.document.readyState+']');
if(O.top){try{w.parent=w}catch(e){S.nomask=''+e}}
function st(){return (new w.Error().stack||'').split('\n').slice(2,6).map(function(x){return x.replace(/https?:\/\/[^\s]*\//,'').slice(-140)}).join(' < ')}
var a=w.EventTarget.prototype.addEventListener;w.EventTarget.prototype.addEventListener=function(t,f){if(t==='message'){var k=(this===w||this==null?'W':Object.prototype.toString.call(this).slice(8,-1))+'|'+String(f&&f.handleEvent||f).slice(0,1500);S.L[k]=S.L[k]||st()}return w.Reflect.apply(a,this,arguments)};
var od=Object.getOwnPropertyDescriptor(w,'onmessage');if(od&&od.set)Object.defineProperty(w,'onmessage',{configurable:true,get:od.get,set:function(v){S.L['W.onmessage|'+String(v).slice(0,1500)]=st();od.set.call(this,v)}});
var xo=w.XMLHttpRequest.prototype.open;w.XMLHttpRequest.prototype.open=function(m,u){u=String(u);S.api[m+' '+u.slice(0,200)]=1;var act=(u.match(/\/api\/top\/[^?]*\/([A-Z]\w+)(\?|$)/)||[])[1]||(u.match(/Action=(\w+)/)||[])[1]||'';if(BAD.test(act)){S.bl.push(u.slice(0,120));arguments[1]='/%'}return xo.apply(this,arguments)};
var fo=w.fetch;w.fetch=function(u,n){var s=String(u&&u.url||u);S.api[((n&&n.method)||'GET')+' '+s.slice(0,200)]=1;return fo.apply(w,arguments)};
w.open=function(u){S.bl.push('open:'+u);return null}}
var f=document.createElement('iframe');f.style.cssText='position:fixed;left:0;top:0;width:1200px;height:800px;background:#fff;z-index:9999';document.body.appendChild(f);S.f=f;
var last=f.contentDocument,on=true,n=0;
(function arm(){var ch=new MessageChannel(),t0=Date.now();ch.port1.onmessage=function(){if(!on)return;var d;try{d=f.contentDocument}catch(e){}if(d&&d!==last&&d.URL.indexOf('about:')!==0){last=d;hook(f.contentWindow);f.contentWindow.addEventListener('pagehide',function(){if(n++<5)setTimeout(arm,0)});return}if(Date.now()-t0<8000)ch.port2.postMessage(0)};ch.port2.postMessage(0)})();
f.contentWindow.location.href=P;
setTimeout(function(){on=false;try{var w=f.contentWindow;S.u=w.location.href;S.tx=(w.document.body.innerText||'').replace(/\s+/g,' ').slice(0,300);if(O.scan)scan(w);S.scripts=[].map.call(w.document.scripts,function(s){return s.src}).filter(Boolean)}catch(e){S.err=''+e}S.f=null;if(!O.keep)f.remove();f=last=null;S.done=true;
document.documentElement.setAttribute('data-hk',JSON.stringify(S))},O.wait||14000)};
if(window.__hkArgs)window.__hkRun(window.__hkArgs[0],window.__hkArgs[1]);
