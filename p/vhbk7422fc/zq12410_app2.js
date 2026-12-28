window.__zqdrv={
HOOK: function(){

if(window.__zq){return;}
var NL=String.fromCharCode(10);
var MK=new RegExp('zq[a-z0-9_]+','i');
var Z={lst:[],calls:[],sinks:[],reads:{},ctl:false,stubs:[],t0:Date.now(),rs:document.readyState,ns:document.scripts.length};
window.__zq=Z;
function st(){try{return (new Error()).stack.split(NL).slice(2,6).join(' | ').slice(0,300);}catch(e){return 'nostack';}}
function tname(t){try{ if(t===window){return 'window';} if(t===document){return 'document';} if(t===document.documentElement){return 'html';} if(t&&t.nodeName){return 'el:'+t.nodeName;} if(t&&t.constructor){return 'obj:'+t.constructor.name;} }catch(e){} return 'unknown';}
function rec(sink,val,extra){ try{ var s=String(val); Z.sinks.push({sink:sink,val:s.slice(0,300),extra:extra?String(extra).slice(0,120):'',stack:st(),t:Date.now()-Z.t0}); }catch(e){} }
function mkfn(label){ return function(){ var a=[]; try{ for(var i=0;i<arguments.length;i++){ a.push(String(arguments[i]).slice(0,200)); } }catch(e){a.push('unserializable');}
  Z.calls.push({bridge:label,args:a,stack:st(),t:Date.now()-Z.t0});return undefined;};}
try{ window.ReactNativeWebView={postMessage:mkfn('ReactNativeWebView.postMessage')}; Z.stubs.push('ReactNativeWebView'); }catch(e){Z.stubs.push('RNW-fail:'+e);}
try{ window.webkit={messageHandlers:new Proxy({},{get:function(o,k){ if(typeof k!=='string'){return undefined;} Z.calls.push({bridge:'webkit.messageHandlers.'+String(k),args:['<probed>'],stack:st(),t:Date.now()-Z.t0}); return {postMessage:mkfn('webkit.messageHandlers.'+String(k)+'.postMessage')}; },has:function(){return true;}})}; Z.stubs.push('webkit'); }catch(e){Z.stubs.push('webkit-fail:'+e);}
try{ window.Android=new Proxy({},{get:function(o,k){ if(typeof k!=='string'){return undefined;} Z.calls.push({bridge:'Android.'+String(k),args:['<probed>'],stack:st(),t:Date.now()-Z.t0}); return mkfn('Android.'+String(k)); },has:function(){return true;}}); Z.stubs.push('Android'); }catch(e){Z.stubs.push('Android-fail:'+e);}
try{ window.local_obj={ getHeyboxEnv:function(){ Z.calls.push({bridge:'local_obj.getHeyboxEnv()',args:[],stack:st(),t:Date.now()-Z.t0}); return {version:'1.0',zq:'zqheyboxenv'}; } }; Z.stubs.push('local_obj-plain'); }catch(e){ Z.stubs.push('lo-fail:'+e); }
try{ window.ThinkingData_APP_JS_Bridge={thinkingdata_call:mkfn('ThinkingData_APP_JS_Bridge.thinkingdata_call')}; Z.stubs.push('TD-bridges'); }catch(e){}
var APPUA='Mozilla/5.0 (Linux; Android 13; SM-G991B Build/TP1A.220624.014; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/120.0.6099.230 Mobile Safari/537.36 com.pubg.imobile/3.5.0';
try{ Object.defineProperty(navigator,'userAgent',{configurable:true,get:function(){return APPUA;}}); Z.stubs.push('ua-ok'); }catch(e){ Z.stubs.push('ua-fail:'+e); }
try{ Object.defineProperty(navigator,'maxTouchPoints',{configurable:true,get:function(){return 5;}}); }catch(e){}

/* ---- addEventListener census ---- */
var oAEL=EventTarget.prototype.addEventListener;
EventTarget.prototype.addEventListener=function(ty,fn,op){
  try{ if(String(ty)==='message'||String(ty)==='messageerror'){ Z.lst.push({target:tname(this),type:String(ty),stack:st(),t:Date.now()-Z.t0}); } }catch(e){}
  return oAEL.apply(this,arguments);
};
function trapOnmsg(obj,label){ try{ Object.defineProperty(obj,'onmessage',{configurable:true,set:function(v){ Z.lst.push({target:label,type:'onmessage-setter',stack:st(),t:Date.now()-Z.t0}); },get:function(){return null;}}); }catch(e){} }
trapOnmsg(window,'window'); trapOnmsg(document,'document');

/* ---- sinks ---- */
try{ var ihd=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
  Object.defineProperty(Element.prototype,'innerHTML',{configurable:true,get:ihd.get,set:function(v){ try{ if(MK.test(String(v))){ rec('innerHTML',v,this.nodeName); } }catch(e){} return ihd.set.call(this,v); }});
}catch(e){}
try{ var ohd=Object.getOwnPropertyDescriptor(Element.prototype,'outerHTML');
  Object.defineProperty(Element.prototype,'outerHTML',{configurable:true,get:ohd.get,set:function(v){ try{ if(MK.test(String(v))){ rec('outerHTML',v,this.nodeName); } }catch(e){} return ohd.set.call(this,v); }});
}catch(e){}
try{ var ahd=Object.getOwnPropertyDescriptor(HTMLAnchorElement.prototype,'href');
  Object.defineProperty(HTMLAnchorElement.prototype,'href',{configurable:true,get:ahd.get,set:function(v){ try{ rec('a.href',v); }catch(e){} return ahd.set.call(this,v); }});
}catch(e){}
try{ var oSA=Element.prototype.setAttribute;
  Element.prototype.setAttribute=function(n,v){ try{ var ln=String(n).toLowerCase(); if((ln==='href'||ln==='src'||ln==='srcdoc'||ln.indexOf('on')===0)&&MK.test(String(v))){ rec('setAttribute:'+ln,v,this.nodeName); } }catch(e){} return oSA.apply(this,arguments); };
}catch(e){}
try{ var oW=window.open; window.open=function(u){ rec('window.open',u); return null; }; }catch(e){}
try{ var oAs=window.location.assign, oRe=window.location.replace; }catch(e){}
try{ var oEval=window.eval; window.eval=function(c){ try{ if(MK.test(String(c))){ rec('eval',c); } }catch(e){} return oEval.apply(this,arguments); }; }catch(e){}
try{ var oF=window.Function; }catch(e){}
try{ var oST=window.setTimeout; window.setTimeout=function(f){ try{ if(typeof f==='string'&&MK.test(f)){ rec('setTimeout-string',f); } }catch(e){} return oST.apply(this,arguments); }; }catch(e){}
try{ var dwr=document.write; document.write=function(s){ try{ if(MK.test(String(s))){ rec('document.write',s); } }catch(e){} return dwr.apply(this,arguments); }; }catch(e){}
try{ var jpd=Object.getOwnPropertyDescriptor(Window.prototype,'name'); }catch(e){}
try{ var mdd=Object.getOwnPropertyDescriptor(MessageEvent.prototype,'data');
  Object.defineProperty(MessageEvent.prototype,'data',{configurable:true,get:function(){ try{ var k='data @ '+st().split(' | ')[0]; Z.reads[k]=(Z.reads[k]||0)+1; }catch(e){} return mdd.get.call(this); }});
}catch(e){}
try{ var mod=Object.getOwnPropertyDescriptor(MessageEvent.prototype,'origin');
  Object.defineProperty(MessageEvent.prototype,'origin',{configurable:true,get:function(){ try{ var k='origin @ '+st().split(' | ')[0]; Z.reads[k]=(Z.reads[k]||0)+1; }catch(e){} return mod.get.call(this); }});
}catch(e){}

/* control write proves the hook is live */
try{ var ctl=document.createElement('div'); ctl.innerHTML='<i>zqctl1</i>'; Z.ctl=(Z.sinks.length>0); }catch(e){ Z.ctl='ctlfail'; }

Z.fire=function(stage){
  var origins=['*','https://creators.krafton.com','https://evil.example','null'];
  var shapes=[
    'zqstr1',
    {type:'zqobj1',data:'zqobj1v'},
    {action:'navigate',url:'https://evil.example/zqnav1'},
    {cmd:'setHtml',html:'<img src=x onerror=zqhtml1>'},
    JSON.stringify({type:'zqjson1',payload:'zqjson1v'}),
    {source:'zqsrc1',payload:{html:'<b>zqpay1</b>',url:'javascript:zqjs1'}}
  ];
  var cnt=0;
  var srcs=[null];
  try{ var ifr=document.createElement('iframe'); ifr.src='about:blank'; ifr.style.display='none'; document.body.appendChild(ifr); srcs.push(ifr.contentWindow); }catch(e){}
  for(var oi=0;oi<origins.length;oi++){
    for(var si=0;si<shapes.length;si++){
      for(var ti=0;ti<2;ti++){
        for(var ri=0;ri<srcs.length;ri++){
          try{
            var ev=new MessageEvent('message',{data:shapes[si],origin:origins[oi],source:srcs[ri]});
            (ti===0?window:document).dispatchEvent(ev);
            cnt++;
          }catch(e){}
        }
      }
    }
  }
  Z.fired=cnt;
  return cnt;
};

Z.anchorTest=function(){
  var out={};
  try{
    var blocker=function(ev){ try{ out.defaultPrevented=ev.defaultPrevented; ev.preventDefault(); }catch(e){} };
    window.addEventListener('click',blocker,false);
    var a=document.createElement('a'); a.href='https://evil.example/zqlink1'; a.textContent='zqlinktext1';
    a.setAttribute('data-zqanchor','1'); document.body.appendChild(a);
    a.click();
    out.clicked=true;
    out.urlAfter=location.href;
    out.bodyHasWarn=(document.body.innerText||'').indexOf('zqlink1')>-1;
    a.remove();
    var a2=document.createElement('a'); a2.href='/en-US/w8ben?zqw=zqlink2'; a2.textContent='zqw8ben';
    document.body.appendChild(a2); a2.click(); out.w8benClicked=true;
    out.bodyHasW8ben=(document.body.innerText||'').indexOf('zqlink2')>-1;
    a2.remove();
    var a3=document.createElement('a'); a3.href='javascript:window.__zq.sinks.push({sink:"anchor-js",val:"zqjsanchor1",stack:"n/a",t:0})'; a3.setAttribute('data-returnable-internal-link','true'); a3.textContent='zqjsanchor';
    document.body.appendChild(a3); a3.click(); out.jsAnchorClicked=true; a3.remove();
    window.removeEventListener('click',blocker,false);
  }catch(e){ out.err=String(e); }
  try{ out.openResult=String(window.open('https://evil.example/zqopen1')); }catch(e){ out.openResult='err:'+e; }
  return out;
};

Z.dump=function(){
  try{
    Z.anchor=Z.anchorTest();
    Z.openSrc=String(window.open).slice(0,200);
    Z.ua=navigator.userAgent;
    var sc=[]; for(var i=0;i<document.scripts.length;i++){ var s=document.scripts[i]; sc.push(s.src||('inline:'+(s.textContent||'').length)); }
    Z.scripts=sc;
    Z.url=location.href;
    Z.rsEnd=document.readyState;
    var o={rs:Z.rs,rsEnd:Z.rsEnd,ns:Z.ns,ctl:Z.ctl,stubs:Z.stubs,ua:Z.ua,openSrc:Z.openSrc,fired:Z.fired,lst:Z.lst,calls:Z.calls,sinks:Z.sinks,reads:Z.reads,anchor:Z.anchor,scripts:Z.scripts,url:Z.url};
    document.documentElement.setAttribute('data-zqout', JSON.stringify(o));
  }catch(e){ document.documentElement.setAttribute('data-zqout','dumpfail:'+e); }
  return 'ok';
};

},

RUN: function(url){
  try{ document.documentElement.removeAttribute('data-zqresult'); }catch(e){}
  try{ var old=document.getElementById('zqfr'); if(old){ old.remove(); } }catch(e){}
  var f=document.createElement('iframe');
  f.id='zqfr'; f.style.cssText='width:900px;height:500px;border:2px solid red';
  f.src=url;
  document.body.appendChild(f);
  var t0=Date.now(), tries=0, done=false;
  var H=window.__zqdrv.HOOK;
  var iv=setInterval(function(){
    tries++;
    try{
      var d=f.contentDocument;
      if(d && d.documentElement && d.readyState==='loading' && !d.defaultView.__zq){
        var s=d.createElement('script');
        s.textContent='('+H.toString()+')();';
        d.documentElement.appendChild(s);
        done=true;
        clearInterval(iv);
        document.documentElement.setAttribute('data-zqinj', JSON.stringify({t:Date.now()-t0,tries:tries,rs:d.readyState,scripts:d.scripts.length,href:d.location.href, hooked:!!d.defaultView.__zq}));
      }
    }catch(e){}
    if(Date.now()-t0>8000){ clearInterval(iv); if(!done){ document.documentElement.setAttribute('data-zqinj','timeout:'+tries); } }
  },5);
  window.__zqdrv.FINISH(f, 11000, t0);
  return 'running';
},

FINISH: function(f, bootMs, t0){
  setTimeout(function(){
    try{
      var w=f.contentWindow, d=f.contentDocument;
      if(w && w.__zq){
        w.__zq.fire(1);
        setTimeout(function(){
          try{ w.__zq.fire(2); }catch(e){}
          setTimeout(function(){
            try{
              w.__zq.dump();
              var out=d.documentElement.getAttribute('data-zqout');
              document.documentElement.setAttribute('data-zqresult', out||'noout');
            }catch(e){ document.documentElement.setAttribute('data-zqresult','dumpfail:'+e); }
          }, 1500);
        }, 1200);
      } else {
        var out={stage:'nohook'};
        try{ out.href=f.contentDocument.location.href; out.rs=f.contentDocument.readyState; }catch(e){ out.err=String(e); }
        document.documentElement.setAttribute('data-zqresult', JSON.stringify(out));
      }
    }catch(e){ document.documentElement.setAttribute('data-zqresult','finishfail:'+e); }
  }, bootMs);
}
};
'driver installed';
