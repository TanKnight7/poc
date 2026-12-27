/* Listener-enumeration hook for authorized Kuaishou/uvfuns.com bug bounty test (hunt-33 intent 9031). Wraps EventTarget.prototype.addEventListener and onclick-style onmessage setters to record 'message' listeners to data-zqmsg attribute. */
(function(){
  if (window.__zqHk) return; window.__zqHk = 1;
  var R = window.__zqR = [];
  function tname(t){
    try { return Object.prototype.toString.call(t) + '|' + ((t && t.constructor && t.constructor.name) || ''); } catch(x){ return String(t); }
  }
  function rec(kind, target, type, fn, opts, capture){
    try {
      var st = '';
      try { var e = new Error(); st = String(e.stack||'').split('\n').slice(1,8).join(' | '); } catch(x){}
      var src = '';
      try { src = typeof fn === 'function' ? Function.prototype.toString.call(fn) : String(fn); } catch(x){ src = '['+x+']'; }
      R.push({k:kind, t:tname(target), ty:type, cap: !!capture, once: !!(opts && typeof opts==='object' && opts.once), src: src.slice(0,6000), st: st.slice(0,1500), at: Date.now()});
      flush();
    } catch(x){}
  }
  function flush(){
    try { var el = document.documentElement; if (el) el.setAttribute('data-zqmsg', JSON.stringify(R)); } catch(x){}
  }
  var origAdd = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function(type, fn, opts){
    if (type === 'message' || type === 'messageerror') {
      rec('addEventListener', this, type, fn, opts, typeof opts === 'boolean' ? opts : (opts && opts.capture));
    }
    return origAdd.apply(this, arguments);
  };
  var origRem = EventTarget.prototype.removeEventListener;
  EventTarget.prototype.removeEventListener = function(type, fn, opts){
    if (type === 'message' || type === 'messageerror') {
      try { R.push({k:'removeEventListener', t:tname(this), ty:type, at: Date.now()}); } catch(x){}
    }
    return origRem.apply(this, arguments);
  };
  try {
    var d = Object.getOwnPropertyDescriptor(window, 'onmessage') || Object.getOwnPropertyDescriptor(Window.prototype, 'onmessage');
    if (d && d.set) {
      var cur = null;
      Object.defineProperty(window, 'onmessage', { configurable: true, get: function(){ return cur; }, set: function(v){ rec('onmessage', window, 'message', v, null, false); cur = v; try{ d.set.call(window, v); }catch(x){} } });
    }
  } catch(x){}
  if (window.MessagePort) {
    try {
      var mp = window.MessagePort.prototype;
      var od = Object.getOwnPropertyDescriptor(mp, 'onmessage');
      if (od && od.set) {
        var c2 = null;
        Object.defineProperty(mp, 'onmessage', { configurable: true, get: function(){ return c2; }, set: function(v){ rec('MP.onmessage', this, 'message', v, null, false); c2 = v; try{ od.set.call(this, v); }catch(x){} } });
      }
    } catch(x){}
  }
  setInterval(flush, 300);
  document.addEventListener('DOMContentLoaded', flush);
  window.addEventListener('load', flush);
})();
