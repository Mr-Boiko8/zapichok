// Запічок — вкладка «Страви» і рецепти
const SEED=[['Борщ','soup','просте',['буряк','капуста','картопля','морква','цибуля','м\'ясо','томатна паста'],'Зваріть бульйон, додайте овочі, у кінці засмажку з буряка й томатної пасти.'],
['Гречка з грибами','side','просте',['гречка','гриби','цибуля','масло вершкове'],'Відваріть гречку, обсмажте гриби з цибулею, змішайте.'],
['Сирники','breakfast','просте',['сир кисломолочний','яйця','борошно','цукор','сметана'],'Змішайте, сформуйте, смажте до золота.'],
['Шакшука','breakfast','швидке',['яйця','помідори','болгарський перець','цибуля','паприка'],'Тушкуйте овочі з паприкою, влийте яйця, накрийте на 5 хв.'],
['Оливʼє','salad','святкове',['картопля','морква','яйця','огірки солоні','горошок консервований','ковбаса','майонез'],'Наріжте кубиками, заправте майонезом.'],
['Паста карбонара','main','вишукане',['спагеті','бекон','яйця','сир твердий','чорний перець'],'Обсмажте бекон, змішайте з гарячою пастою й яйцями з сиром.'],
['Деруни','main','просте',['картопля','цибуля','яйця','борошно','сметана'],'Натріть картоплю, змішайте, смажте оладки.'],
['Компот із сухофруктів','drink','просте',['сухофрукти','цукор','вода'],'Варіть 15 хв, настоюйте.'],
['Качина грудка з вишневим соусом','main','вишукане',['качка','вишня','червоне вино','мед','тимʼян'],'Обсмажте шкірою донизу, запечіть; зваріть соус із вина, вишні й меду.'],
['Вареники з картоплею','main','просте',['борошно','картопля','цибуля','яйця','сметана'],'Замісіть тісто, начиніть, відваріть.']];
function dishCard(r,extra=''){const m=mark(r.id);return `<div class="card"><div class="row"><span class="dn" onclick="openR('${r.id}')" style="cursor:pointer">${esc(r.name)}</span><span class="mu">${cost(r)}</span></div><span class="tag">${esc(COURSES[r.course]||'')}</span><span class="tag">${esc(r.tag||'')}</span>${extra}<div class="mu">${m}</div></div>`}
function mark(id){return S.d.marks.filter(m=>m.rid===id).map(m=>{const n=(S.d.members.find(x=>x.id===m.u)||{}).name||m.u;return m.kind==='never'?`${esc(n)}: ніколи`:`${esc(n)}: ${m.kind==='want'?'хочу':'оцінка'} ${'★'.repeat(m.star)}`}).join(' · ')}
function dishes(){
 const l=S.d.recipes.filter(r=>(!S.course||r.course===S.course)&&r.name.toLowerCase().includes(S.q.toLowerCase()));
 return `<div class="bar"><button onclick="recForm()">+ Рецепт</button><button class="g" onclick="seed()">Стартові рецепти</button></div><input placeholder="Пошук" value="${esc(S.q)}" oninput="S.q=this.value;draw();this.focus()"><div class="chips">${Object.entries({'':'Усі',...COURSES}).map(([k,v])=>`<button class="chip ${S.course===k?'on':''}" onclick="S.course='${k}';draw()">${v}</button>`).join('')}</div>`+l.map(r=>dishCard(r)).join('')}
function seed(){SEED.forEach(([name,course,tag,ing,steps])=>{if(!S.d.recipes.some(r=>r.name===name))put('recipes',{id:uid(),name,course,tag,ing,steps})})}
function recForm(){modal(`<h3>Новий рецепт</h3><input id="r1" placeholder="Назва"><select id="r2">${Object.entries(COURSES).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select><select id="r3"><option>просте</option><option>вишукане</option><option>святкове</option><option>швидке</option></select><textarea id="r4" rows="4" placeholder="Інгредієнти, кожен з нового рядка"></textarea><textarea id="r5" rows="4" placeholder="Кроки"></textarea><button onclick="saveR()">Зберегти</button>`)}
function saveR(){put('recipes',{id:uid(),name:$('#r1').value,course:$('#r2').value,tag:$('#r3').value,ing:$('#r4').value.split('\n').map(s=>s.trim()).filter(Boolean),steps:$('#r5').value});modal()}
function openR(id){const r=S.d.recipes.find(x=>x.id===id),me=S.u&&S.d.me,mk=S.d.marks.find(m=>m.rid===id&&m.u===me),ms=miss(r);
 modal(`<h3>${esc(r.name)}</h3><p class="mu">${cost(r)}</p><ul>${r.ing.map(i=>`<li class="${has(i)?'ok':'no'}">${esc(i)}</li>`).join('')}</ul><p>${esc(r.steps)}</p>
 <p>Хочу спробувати: ${stars(mk&&mk.kind==='want'?mk.star:0,`setM('${id}','want',`)}</p><p>Оцінка: ${stars(mk&&mk.kind==='rate'?mk.star:0,`setM('${id}','rate',`)}</p>
 <div class="row"><button class="g" onclick="setM('${id}','never',1)">Ніколи не готуватимемо</button>${ms.length?`<button onclick="toList('${id}')">В список покупок (${ms.length})</button>`:''}</div>
 <h4>Приготували</h4><input id="ck" placeholder="Коментар"><div class="row">${stars(0,`cook('${id}',`)}<span class="mu">тапніть зірку — запишу в журнал</span></div><button class="g" onclick="del('recipes','${id}');modal()">Видалити рецепт</button>`)}
function setM(rid,kind,star){put('marks',{id:rid+'_'+S.d.me,rid,u:S.d.me,kind,star});openR(rid)}
function cook(rid,star){put('cooks',{id:uid(),rid,u:S.d.me,date:new Date().toISOString().slice(0,10),star,comment:$('#ck').value});setM(rid,'rate',star);modal()}
function toList(rid){const ms=miss(S.d.recipes.find(r=>r.id===rid));modal(`<h3>У який список?</h3>${S.d.lists.map(l=>`<button class="chip" onclick="addTo('${l.id}',${JSON.stringify(ms).replace(/"/g,'&quot;')})">${esc(l.name)}</button>`).join('')}<input id="nl" placeholder="або новий список"><button onclick="addTo(null,${JSON.stringify(ms).replace(/"/g,'&quot;')})">Створити</button>`)}
function addTo(id,items){let l=id?S.d.lists.find(x=>x.id===id):{id:uid(),name:$('#nl').value||'Покупки',items:[]};items.forEach(n=>{if(!l.items.some(i=>i.n===n))l.items.push({n,q:'',u:'шт',done:0})});put('lists',l);modal()}
