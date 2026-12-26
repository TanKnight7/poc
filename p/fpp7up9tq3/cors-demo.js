(async () => {
  const line = (t) => {
    let pre = document.getElementById('cors-out');
    if (!pre) {
      pre = document.createElement('pre');
      pre.id = 'cors-out';
      pre.style.cssText = 'white-space:pre-wrap;word-break:break-all;font:14px monospace;padding:12px;margin:0;background:#fff;color:#000';
      (document.body || document.documentElement).appendChild(pre);
    }
    pre.textContent = t;
  };
  let out = 'script running on: ' + location.origin + '\n';
  try {
    const r = await fetch('https://store.epicgames.com/graphql', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: 'query{Account{myAccount{country displayName email id isLoggedIn preferredLanguage}}}' })
    });
    const body = await r.text();
    out += 'cross-origin fetch response.type: ' + r.type + '\n';
    out += 'HTTP status: ' + r.status + '\n';
    out += 'response body read by the script:\n' + body + '\n';
    out += 'document.domain: ' + document.domain;
  } catch (e) {
    out += 'FETCH ERROR: ' + e;
  }
  line(out);
})();
