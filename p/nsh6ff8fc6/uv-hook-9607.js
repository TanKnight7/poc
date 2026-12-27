(function(){
  if (window.__zqHk) return; window.__zqHk = 1;
  var R = window.__zqR = [];
  var MAXSRC = 4000;
  function tname(t){ try { return Object.prototype.toString.call(t) + '|' + ((t && t.constructor && t.constructor.name) || ''); } catch(x){ return String(t); } }
  function stk(){ try { return String(new Error().stack || '').split('\n').slice(2,8).join(' | '); } catch(x){ return ''; } }
  function push(o){ try { R.push(o); flush(); } catch(x){} }
  function flush(){ try { var el = document.documentElement; if (el) el.setAttribute('data-zqmsg', JSON.stringify(R.slice(-250))); } catch(x){} }
  function cap(s, n){ try { return String(s).slice(0, n || MAXSRC); } catch(x){ return '[' + x + ']'; } }
  function rec(kind, o){ o = o || {}; o.k = kind; o.at = Date.now(); push(o); }
  var origAdd = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function(type, fn, opts){
    if (type === 'message' || type === 'messageerror') {
      try { rec('addEventListener', {t: tname(this), ty: type, cap: !!(typeof opts === 'boolean' ? opts : (opts && opts.capture)), once: !!(opts && typeof opts === 'object' && opts.once), src: cap(typeof fn === 'function' ? Function.prototype.toString.call(fn) : String(fn)), st: cap(stk(), 1200)}); } catch(x){}
    }
    return origAdd.apply(this, arguments);
  };
  var origRem = EventTarget.prototype.removeEventListener;
  EventTarget.prototype.removeEventListener = function(type, fn, opts){
    if (type === 'message' || type === 'messageerror') { try { rec('removeEventListener', {t: tname(this), ty: type}); } catch(x){} }
    return origRem.apply(this, arguments);
  };
  function patchOn(proto, label){
    try {
      var d = Object.getOwnPropertyDescriptor(proto, 'onmessage');
      if (!d || !d.set) return;
      var cur = null;
      Object.defineProperty(proto, 'onmessage', { configurable: true, get: function(){ return cur; }, set: function(v){
        try { if (v) rec('onmessage.set', {t: label, src: cap(typeof v === 'function' ? Function.prototype.toString.call(v) : String(v)), st: cap(stk(), 1200)}); } catch(x){}
        cur = v; try { d.set.call(this, v); } catch(x){}
      }});
    } catch(x){}
  }
  patchOn(window, 'window');
  try { patchOn(Window.prototype, 'Window.prototype'); } catch(x){}
  if (window.MessagePort) patchOn(MessagePort.prototype, 'MessagePort');
  if (window.Worker) patchOn(Worker.prototype, 'Worker');
  if (window.BroadcastChannel) patchOn(BroadcastChannel.prototype, 'BroadcastChannel');
  if (window.ServiceWorker) patchOn(ServiceWorker.prototype, 'ServiceWorker');
  if (window.ServiceWorkerContainer) patchOn(ServiceWorkerContainer.prototype, 'ServiceWorkerContainer');
  try {
    var opm = window.postMessage;
    window.postMessage = function(msg, targetOrigin, transfer){
      try { rec('postMessage.out', {data: cap(typeof msg === 'string' ? msg : (function(){ try { return JSON.stringify(msg); } catch(x){ return String(msg); } })()), origin: cap(targetOrigin, 200), st: cap(stk(), 800)}); } catch(x){}
      try { return opm.apply(window, arguments); } catch(x){ return opm.call(window, msg, targetOrigin); }
    };
  } catch(x){}
  function patchSetter(proto, prop, kind){
    try {
      var d = Object.getOwnPropertyDescriptor(proto, prop);
      if (!d || !d.set) return;
      Object.defineProperty(proto, prop, { configurable: true, get: d.get, set: function(v){
        try { rec('sink.' + kind, {v: cap(typeof v === 'string' ? v : String(v), 1500), st: cap(stk(), 1000)}); } catch(x){}
        return d.set.call(this, v);
      }});
    } catch(x){}
  }
  patchSetter(Element.prototype, 'innerHTML', 'innerHTML');
  patchSetter(Element.prototype, 'outerHTML', 'outerHTML');
  if (window.ShadowRoot) patchSetter(ShadowRoot.prototype, 'innerHTML', 'shadow.innerHTML');
  try {
    var oiah = Element.prototype.insertAdjacentHTML;
    Element.prototype.insertAdjacentHTML = function(pos, v){ try { rec('sink.insertAdjacentHTML', {v: cap(String(v), 1500), st: cap(stk(), 1000)}); } catch(x){} return oiah.apply(this, arguments); };
  } catch(x){}
  try {
    var odw = Document.prototype.write;
    Document.prototype.write = function(){ try { rec('sink.docwrite', {v: cap(Array.prototype.join.call(arguments, ' '), 1200), st: cap(stk(), 1000)}); } catch(x){} return odw.apply(this, arguments); };
  } catch(x){}
  try {
    var oeval = window.eval;
    window.eval = function(s){ try { rec('sink.eval', {v: cap(String(s), 1500), st: cap(stk(), 1000)}); } catch(x){} return oeval.apply(window, arguments); };
  } catch(x){}
  try {
    var OFn = window.Function;
    var WFn = function(){ var args = Array.prototype.slice.call(arguments); try { rec('sink.Function', {v: cap(args.join(','), 1500), st: cap(stk(), 1000)}); } catch(x){} return OFn.apply(this, args); };
    WFn.prototype = OFn.prototype; window.Function = WFn;
  } catch(x){}
  try {
    var oopen = window.open;
    window.open = function(u){ try { rec('sink.window.open', {v: cap(String(u), 800), st: cap(stk(), 800)}); } catch(x){} return oopen.apply(window, arguments); };
  } catch(x){}
  try {
    var osa = Element.prototype.setAttribute;
    Element.prototype.setAttribute = function(n, v){
      try { var s = String(v); if (/^(href|src|srcdoc|action|formaction)$/i.test(n) && (/javascript:/i.test(s) || /^data:text\/html/i.test(s) || /zq9607/i.test(s))) rec('sink.setAttribute', {n: String(n), v: cap(s, 800), st: cap(stk(), 800)}); } catch(x){}
      return osa.apply(this, arguments);
    };
  } catch(x){}
  try {
    var oce = Document.prototype.createElement;
    Document.prototype.createElement = function(tag){
      var el = oce.apply(this, arguments);
      try { if (/^(script|iframe)$/i.test(String(tag))) rec('createElement', {tag: String(tag), st: cap(stk(), 500)}); } catch(x){}
      return el;
    };
  } catch(x){}
  try {
    var oac = Node.prototype.appendChild;
    Node.prototype.appendChild = function(c){
      try { if (c && c.tagName === 'SCRIPT') rec('append.script', {src: cap(c.src || '', 500), text: cap(c.text || c.textContent || '', 600), st: cap(stk(), 600)}); } catch(x){}
      return oac.apply(this, arguments);
    };
  } catch(x){}
  try {
    var mo = new MutationObserver(function(muts){
      for (var i = 0; i < muts.length && i < 20; i++) {
        var m = muts[i];
        if (m.type === 'childList') {
          for (var j = 0; j < m.addedNodes.length; j++) {
            var n = m.addedNodes[j];
            try { var h = n.outerHTML || n.textContent || ''; if (/onerror|onload|javascript:|zq9607/i.test(String(h)) && !/data-zqmsg/.test(String(h))) rec('mut.added', {h: cap(String(h), 800), st: cap(stk(), 600)}); } catch(x){}
          }
        }
      }
    });
    if (document.documentElement) mo.observe(document.documentElement, {childList: true, subtree: true});
  } catch(x){}
  setInterval(flush, 400);
  document.addEventListener('DOMContentLoaded', flush);
  window.addEventListener('load', flush);
})();
