// Запічок — ядро: стан, API, підбір, шапка, нижня панель, вхід

const COURSES={breakfast:'Сніданки',soup:'Перші',main:'Другі',side:'Гарніри',salad:'Салати',snack:'Закуски',bake:'Випічка',dessert:'Десерти',drink:'Напої й компоти',sauce:'Соуси й заготовки'};
const CATS=['Спеції','Крупи й макарони','Консерви','Овочі свіжі','Овочі морожені','Овочі квашені','М\'ясо й риба','Молочне й яйця','Соуси й олії','Заготовки','Інше'];
const BASIC=/^(сіль|перець|вода|олія)/;
const FL='<svg viewBox="0 0 24 24"><path d="M12 2c1 3.5 5.5 6 5.5 11a5.5 5.5 0 01-11 0c0-2 1-3.5 2-4.5.2 1.6 1 2.5 2 2.5C10.5 8 11 5 12 2z"/></svg>';
const IC={today:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 17v4M17 19h4"/>',fridge:'<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M6 10h12M9.5 6v1.5M9.5 13v3"/>',dishes:'<path d="M5 4h13a1 1 0 011 1v15H6.5A1.5 1.5 0 015 18.5z"/><path d="M5 18.5V4M9 8h6"/>',shop:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 016 0V8"/>',journal:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'};
const TT={today:'Сьогодні',fridge:'Холодильник',dishes:'Рецепти',shop:'Покупки',journal:'Журнал',banned:'Не їмо'};
let S={tab:'today',course:'',u:null,d:null,q:''};
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36);
const store=()=>JSON.parse(localStorage.getItem('zp')||'null');
async function api(o){
 const t=store();let r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({...o,token:t&&t.token})});
 r=await r.json();if(r.error){if(r.error==='AUTH'){localStorage.removeItem('zp');S.u=null;draw()}throw new Error(r.error)}return r}
async function load(){S.d=await api({a:'all'});S.d.rlists=S.d.rlists||[];S.d.recipes=mergeCat(S.d.recipes);draw()}
async function put(c,item){const l=S.d[c],i=l.findIndex(x=>x.id===item.id);i<0?l.push(item):l[i]=item;draw();try{await api({a:'put',c,item})}catch(e){alert(e.message)}}
async function del(c,id){S.d[c]=S.d[c].filter(x=>x.id!==id);draw();try{await api({a:'del',c,id})}catch(e){alert(e.message)}}
/* ---- підбір ---- */
const stem=w=>w.toLowerCase().replace(/[’'ʼ]/g,'').slice(0,5);
const stems=n=>n.split(/[^а-яіїєґa-z]+/i).filter(w=>w.length>2&&!/^(свіж|морож|квашен)/i.test(w)).map(stem);
const has=n=>{if(BASIC.test(n))return 1;const s=stems(n);return S.d.pantry.some(p=>!p.low0&&stems(p.name).some(x=>s.includes(x)))};
const banned=n=>S.d.banned.some(b=>stems(b.name).some(x=>stems(n).includes(x)));
const price=n=>{const s=stems(n);const p=S.d.prices.find(p=>stems(p.name).some(x=>s.includes(x)));return p?+p.price:null};
const cost=r=>{let t=0,k=0;r.ing.forEach(i=>{const p=price(ingN(i));if(p!=null){t+=p;k++}});return k?'≈'+t.toFixed(0)+' ₴'+(k<r.ing.length?'+':''):'—'};
const UNITS=['шт','г','кг','л','мл','банка','пачка','пучок','порція','склянка','ст. л.','ч. л.','зубчик'];
const ingN=i=>typeof i==='string'?i:i.n,qt=o=>o&&o.q?(o.q+' '+(o.u||'')).trim():'';
const unitSel=(id,u,cl)=>`<select id="${id}" class="${cl||''}">${UNITS.map(x=>`<option ${x===(u||'шт')?'selected':''}>${x}</option>`).join('')}</select>`;
const miss=r=>r.ing.filter(i=>!has(ingN(i)));
/* ---- UI ---- */
function stars(n,on){return `<span class="st">${[1,2,3,4,5].map(i=>`<button type="button" class="${i<=n?'f':''}" aria-label="${i}" onclick="${on}${i})">★</button>`).join('')}</span>`}
function modal(h){$('#m').innerHTML=h?`<div class="back" onclick="if(event.target===this)modal()"><div class="sheet"><button class="x" aria-label="Закрити" onclick="modal()"><svg viewBox="0 0 14 14"><path d="M2 2l10 10M12 2L2 12"/></svg></button>${h}</div></div>`:'';document.body.style.overflow=h?'hidden':''}
function draw(){
 const a=$('#app');if(!S.u||!S.d)$('#hd').innerHTML='';
 if(!S.u){const t=store();if(t){S.u=t;load();return a.innerHTML='<p class="mu">Завантаження…</p>'}
  return a.innerHTML=`<div class="brand" style="margin-top:40px">${FL} Запічок</div><h1>Вітаємо вдома</h1><div class="card"><input id="l" placeholder="Логін"><input id="p" type="password" placeholder="Пароль"><input id="n" placeholder="Імʼя (для реєстрації)"><input id="c" placeholder="Код сімʼї (якщо приєднуєтесь)"><div class="row"><button onclick="auth('login')">Увійти</button><button class="g" onclick="auth('register')">Зареєструватись</button></div><p class="mu">Перша людина реєструється без коду і отримує код сімʼї для другої.</p></div>`}
 if(!S.d)return a.innerHTML='<p class="mu">Завантаження…</p>';
 const T={today,fridge,dishes,shop,journal,banned:bannedV}[S.tab]();
 $('#hd').innerHTML=`<div class="hin"><span class="brand">${FL} Запічок</span><span class="ttl">${TT[S.tab]}</span><span class="fam">${esc(S.u.family)} · код ${esc(S.u.code)} · <a href="#" onclick="logout();return false">вийти</a></span></div>`;
 a.innerHTML=`<h1>${TT[S.tab]}</h1>${T}`;
 $('nav')&&$('nav').remove();
 document.body.insertAdjacentHTML('beforeend',`<nav>${[['today','Сьогодні'],['fridge','Холодильник'],['dishes','Рецепти'],['shop','Покупки'],['journal','Журнал']].map(([k,v])=>`<button class="${(S.tab===k||(S.tab==='banned'&&k==='fridge'))?'on':''}" aria-label="${v}" onclick="S.tab='${k}';draw();scrollTo(0,0)"><svg viewBox="0 0 24 24">${IC[k]}</svg><span>${v}</span></button>`).join('')}</nav>`)}
async function auth(a){try{const r=await api({a,login:$('#l').value,password:$('#p').value,name:$('#n').value,code:$('#c').value,family:'Сімʼя '+($('#n').value||'')});localStorage.setItem('zp',JSON.stringify(r));S.u=r;load()}catch(e){alert(e.message)}}
function logout(){localStorage.removeItem('zp');S.u=S.d=null;$('nav')&&$('nav').remove();draw()}

// Каталог «Інші» підмішується до ваших рецептів без запису в Таблицю.
// Старі стартові рецепти без кількостей автоматично отримують кількості.
function mergeCat(st){
 const names=new Set(st.map(r=>r.name)),ids=new Set(st.map(r=>r.id));
 const out=st.map(r=>{const k=CAT_BY_NAME[r.name];return(k&&(r.ing||[]).some(i=>typeof i==='string'))?{...r,srv:k.srv,ing:k.ing,src:r.src||'other'}:r});
 CAT_R.forEach(k=>{if(!ids.has(k.id)&&!names.has(k.name))out.push(k)});
 return out}
