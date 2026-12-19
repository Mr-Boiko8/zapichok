// Запічок — запуск (завантажується останнім)
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
addEventListener('scroll',()=>{const h=$('#hd');h&&h.classList.toggle('sc',scrollY>36)},{passive:true});
addEventListener('keydown',e=>{if(e.key==='Escape')modal()});
draw();
