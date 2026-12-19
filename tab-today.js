// Запічок — вкладка «Сьогодні»
function today(){
 const ok=[],near=[];S.d.recipes.filter(r=>!S.d.marks.some(m=>m.rid===r.id&&m.kind==='never')&&!r.ing.some(i=>banned(ingN(i)))).forEach(r=>{const m=miss(r).length;m===0?ok.push(r):m<=2&&near.push(r)});
 return `<h2>Можна готувати зараз</h2>${ok.map(r=>dishCard(r)).join('')||'<p class="mu">Додайте продукти у холодильник.</p>'}<h2>Не вистачає 1–2 продуктів</h2>${near.map(r=>dishCard(r,`<div class="no">докупити: ${esc(miss(r).map(i=>ingN(i)+(qt(i)?' '+qt(i):'')).join(', '))}</div>`)).join('')||'<p class="mu">Поки нічого.</p>'}`}
