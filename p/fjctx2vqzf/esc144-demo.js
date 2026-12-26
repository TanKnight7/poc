(async () => {
  const out = [];
  const log = (t) => {
    out.push(t);
    let pre = document.getElementById('cors-out');
    if (!pre) {
      pre = document.createElement('pre');
      pre.id = 'cors-out';
      pre.style.cssText = 'white-space:pre-wrap;word-break:break-all;font:14px monospace;padding:12px;margin:0;background:#fff;color:#000';
      (document.body || document.documentElement).appendChild(pre);
    }
    pre.textContent = out.join('\n');
  };
  log('script running on: ' + location.origin);
  const gql = async (label, query, variables) => {
    try {
      const r = await fetch('https://store.epicgames.com/graphql', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: query, variables: variables || {} })
      });
      const body = await r.text();
      log('\n[' + label + '] response.type: ' + r.type + ', HTTP ' + r.status + '\n' + body);
      return body;
    } catch (e) {
      log('\n[' + label + '] FETCH ERROR: ' + e);
      return '';
    }
  };
  const me = await gql('myAccount', 'query{Account{myAccount{country displayName email emailVerified id isLoggedIn preferredLanguage tfaEnabled lastName name minorStatus cabinedMode externalAuths{type externalAuthId}}}}');
  await gql('library', 'query getUserLibrary($locale: String){Library{libraryItems(params:{includeMetadata:true}){records{catalogItemId namespace acquisitionDate catalogItem(locale:$locale){title}} responseMetadata{nextCursor}}}}', { locale: 'en' });
  let id = null;
  try { id = JSON.parse(me).data.Account.myAccount.id; } catch (e) {}
  if (id) {
    await gql('profilePrivacy', 'query playerProfilePrivacy($epicAccountId: String!){PlayerProfile{playerProfile(epicAccountId:$epicAccountId){privacy{accessLevel} relationship}}}', { epicAccountId: id });
  }
  log('\ndocument.domain: ' + document.domain);
})();
