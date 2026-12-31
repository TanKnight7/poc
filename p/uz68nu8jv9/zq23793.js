// Intent 23793 probe: if this file loads on an in-scope TikTok origin, env/debug
// query override let the page load attacker JavaScript.
try { window.__zq23793 = 1; document.documentElement.setAttribute('data-zq23793','HIT'); } catch(e) {}
alert(document.domain);
