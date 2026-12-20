/* =====================================================================
   ✨ PLUS — ce qui entoure les jeux
   1. Salon : jeu choisi en vitrine, rangées qui glissent, envies des invités (st.gwish), « Jouer » dans la barre du bas.
   2. 🌊 Marées surprises (W.GTide, appelé par gCheck) : dans les jeux à manches courtes, 2 manches par partie changent les
      points. Tout se calcule sur l'écart de score de la manche : les jeux n'ont rien à savoir.
        x2 : ce qu'on gagne compte double · up : qui ferme la marche gagne triple · ec : temps raccourci, +1 à qui marque.
   3. 🎪 La Croisière (W.GCru, st.cru) : 4 jeux courts d'affilée, un seul classement (5/3/2/1 ; à deux 3/1 ; coop : 3 chacun).
      Seules les parties allées au bout comptent, une fois par escale.
   4. Finitions : points qui montent, goutte d'eau au toucher.
   ===================================================================== */
(function(){
const W=window,GAMES=W.GAMES,GI18N=W.GI18N,GT=W.GT,X=W.GKit;if(!GAMES||!X)return;
const {gFit,gPl,meN,GV,gMedal}=X;
/* salon : jeux jouables à N / pas encore jouables */
Object.entries({fr:['Jouables à {n}',"Pas jouables pour l'instant"],en:['Playable with {n}','Not playable right now'],es:['Disponibles para {n}','No disponibles por ahora'],it:['Giocabili in {n}','Non giocabili per ora'],de:['Zu {n} spielbar','Gerade nicht spielbar'],ru:['Игры для {n} игроков','Пока недоступны'],zh:['{n} 人可玩','暂时不能玩'],he:['משחקים ל-{n} שחקנים','לא זמינים כרגע'],pt:['Para jogar em {n}','Indisponíveis por enquanto']}).forEach(([l,v])=>Object.assign(GI18N[l].ui,{canN:v[0],cantN:v[1]}));
const KS='goB setB wiD tdX2 tdX2d tdUp tdUpd tdEc tdEcd crT crD crGo crOff crRe crSt crN crW crE gcat_r'.split(' ');
const TX={
fr:`Jouer
Réglages
Touche un jeu pour dire qu'il te tente.
Grande marée
tout ce que tu gagnes compte double
Marée montante
qui ferme la marche gagne triple
Marée éclair
moins de temps, +1 à qui marque
La Croisière
4 jeux courts d'affilée, un seul classement pour la soirée
Embarquer
Annuler la croisière
D'autres jeux
Escale {a} / {b}
Escale suivante : {g}
{n} remporte la Croisière !
Égalité au sommet : {n} !
Fous rires`,
en:`Play
Settings
Tap a game to say you fancy it.
Spring tide
everything you score counts double
Rising tide
whoever is last scores triple
Flash tide
less time, +1 for anyone who scores
The Cruise
4 short games in a row, one ranking for the whole evening
All aboard
Cancel the cruise
Other games
Stop {a} / {b}
Next stop: {g}
{n} wins the Cruise!
Tied at the top: {n}!
Big laughs`,
es:`Jugar
Ajustes
Toca un juego para decir que te apetece.
Marea viva
todo lo que ganas cuenta doble
Marea creciente
quien va en último lugar gana el triple
Marea relámpago
menos tiempo, +1 para quien puntúe
El Crucero
4 juegos cortos seguidos, una sola clasificación para la noche
Embarcar
Cancelar el crucero
Otros juegos
Escala {a} / {b}
Próxima escala: {g}
¡{n} gana el Crucero!
Empate en la cima: ¡{n}!
Para reír`,
it:`Gioca
Impostazioni
Tocca un gioco per dire che ti va.
Alta marea
tutto ciò che guadagni vale doppio
Marea crescente
chi è in fondo guadagna il triplo
Marea lampo
meno tempo, +1 a chi segna
La Crociera
4 giochi brevi di fila, una sola classifica per la serata
Si parte
Annulla la crociera
Altri giochi
Scalo {a} / {b}
Prossimo scalo: {g}
{n} vince la Crociera!
Parità in vetta: {n}!
Da ridere`,
de:`Spielen
Einstellungen
Tippe auf ein Spiel, auf das du Lust hast.
Springflut
alles, was du holst, zählt doppelt
Steigende Flut
wer Letzter ist, punktet dreifach
Blitzflut
weniger Zeit, +1 für alle, die punkten
Die Kreuzfahrt
4 kurze Spiele am Stück, eine Rangliste für den Abend
Einsteigen
Kreuzfahrt abbrechen
Andere Spiele
Halt {a} / {b}
Nächster Halt: {g}
{n} gewinnt die Kreuzfahrt!
Gleichstand an der Spitze: {n}!
Zum Lachen`,
ru:`Играть
Настройки
Нажми на игру, в которую хочется сыграть.
Большой прилив
все очки за раунд удваиваются
Прилив на подъёме
последнее место получает втрое больше
Молниеносный прилив
меньше времени, +1 каждому, кто набрал очки
Круиз
4 коротких игры подряд и одна таблица на весь вечер
На борт
Отменить круиз
Другие игры
Остановка {a} / {b}
Следующая остановка: {g}
Победа в Круизе: {n}!
Ничья на вершине: {n}!
Посмеяться`,
zh:`开始
设置
点一个你想玩的游戏。
大潮
本轮得分翻倍
涨潮
最后一名得分变三倍
闪电潮
时间更短，得分者再 +1
巡游之旅
连玩 4 个短游戏，整晚一个总排名
上船
取消巡游
换几个游戏
第 {a} / {b} 站
下一站：{g}
{n} 赢得了巡游之旅！
并列第一：{n}！
欢乐爆笑`,
he:`מתחילים
הגדרות
נגיעה במשחק מראה שבא לך עליו.
גאות גדולה
כל הנקודות נספרות כפול
גאות עולה
המקום האחרון מקבל פי שלושה
גאות בזק
פחות זמן, ‎+1 למי שצובר נקודות
השיט
4 משחקים קצרים ברצף, דירוג אחד לכל הערב
עולים לסיפון
ביטול השיט
משחקים אחרים
תחנה {a} / {b}
התחנה הבאה: {g}
ניצחון בשיט: {n}!
תיקו בפסגה: {n}!
לצחוק ביחד`,
pt:`Jogar
Ajustes
Toque num jogo para dizer que deu vontade.
Maré cheia
tudo o que você ganha vale o dobro
Maré subindo
quem está em último ganha o triplo
Maré relâmpago
menos tempo, +1 para quem pontuar
O Cruzeiro
4 jogos curtos seguidos, uma só classificação para a noite
Embarcar
Cancelar o cruzeiro
Outros jogos
Escala {a} / {b}
Próxima escala: {g}
{n} vence o Cruzeiro!
Empate no topo: {n}!
Para rir`};
for(const l in TX)if(GI18N[l])TX[l].split('\n').forEach((v,i)=>GI18N[l].ui[KS[i]]=v);
const NMS=L=>L.map(n=>B(n)).join(', ');

/* ---------- 🌊 marées surprises ---------- */
const TIDE={pha:1,rad:1,apn:1,epi:1,bot:1,prl:1,fil:3,vag:3};/* valeur = nombre minimum de personnes (fil et vag sont coopératifs à deux) */
const TI={x2:['🌕','tdX2'],up:['🌊','tdUp'],ec:['⚡','tdEc']};
W.GTide=function(s,r0,b0){const g=s.game;if(!g||!(TIDE[g.id]<=s.order.length))return;
 if(!g.td&&!g.over&&g.n>=5&&g.r<2){const h=Math.floor(g.n/2),ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),T=['x2','up',g.dl>0?'ec':'x2'].sort(()=>Math.random()-.5);g.td={[ri(Math.min(2,h-1),h-1)]:T[0],[ri(h+1,g.n-1)]:T[1]}}
 const t=g.td&&g.td[r0];
 if(t&&g.tdd!==r0){const d={};let any=false;s.order.forEach(n=>{const v=(+g.sc[n]||0)-(+b0[n]||0);if(v>0){d[n]=v;any=true}});
  if(any){const mn=Math.min(...s.order.map(n=>+b0[n]||0)),last=s.order.filter(n=>(+b0[n]||0)==mn),all=last.length==s.order.length,add={};
   for(const n in d){const v=t=='ec'?1:t=='x2'||all?d[n]:last.includes(n)?2*d[n]:0;if(v){g.sc[n]=Math.round((g.sc[n]+v)*10)/10;add[n]=v}}g.tdd=r0;g.tda=add}}
 /* éclair : l'étape de jeu dure 60 % du temps prévu */
 if(g.td&&g.td[g.r]=='ec'&&!g.rv&&g.dl>0&&g.tdk!==g.k){g.tdk=g.k;g.sec=Math.max(10,Math.round(g.sec*.6));g.dl=Date.now()+g.sec*1000}};
W.GTideBar=function(s){const g=s.game,t=g.td&&!g.over&&g.td[g.r];if(!t)return'';const a=g.rv&&g.tdd===g.r&&g.tda&&g.tda[meN()];
 return `<div class="gtide t-${t}"><span class="gtdi" aria-hidden="true">${TI[t][0]}</span><p><b>${GT(TI[t][1])}</b><small>${GT(TI[t][1]+'d')}</small></p>${a?`<b class="gtda" dir="ltr">+${a}</b>`:''}</div>`};

/* ---------- 🎪 la Croisière ---------- */
const CN=4,cFit=s=>gFit(s).filter(k=>k!='exp'&&GAMES[k].dur<=12&&!GAMES[k].adult&&k!='dmr');
const C=W.GCru={
 draw(s){const pl=s.gplay||{},L=cFit(s).map(k=>[k,Math.random()**(1+(+pl[k]||0)*.35)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);/* les moins joués d'abord, avec du hasard */
  const out=[],cat=k=>(GAMES[k].tags||[])[0];while(out.length<CN&&L.length){const i=L.findIndex(k=>!out.length||cat(k)!=cat(out[out.length-1]));out.push(L.splice(i<0?0:i,1)[0])}return out},
 set(s,v){if(!v){s.cru=null;return}const L=C.draw(s);if(L.length<2)return;s.cru={L,i:0,p:{},d:-1};s.gsel=L[0]},
 score(s){const c=s.cru,g=s.game;if(!c||c.L[c.i]!=g.id||c.d===c.i)return;c.d=c.i;const R=s.gres||{},P=Object.entries(R.pts||{}),V=P.map(x=>x[1]);c.e={};
  P.forEach(([n,v])=>{const r=V.filter(x=>x>v).length,k=R.coop?3:P.length==2?(r?1:3):[5,3,2][r]||1;c.p[n]=(c.p[n]||0)+k;c.e[n]=k})},
 nxt(s){const c=s.cru;if(!c)return-1;const F=gFit(s);for(let j=c.i+1;j<c.L.length;j++)if(F.includes(c.L[j]))return j;return-1},
 more(s){const c=s.cru;return!!c&&c.d===c.i&&C.nxt(s)>=0},
 next(s){if(!C.more(s))return false;const c=s.cru;c.i=C.nxt(s);s.gsel=c.L[c.i];return true},
 lab:s=>{const k=s.cru.L[C.nxt(s)];return GT('crN',{g:GAMES[k].icon+' '+GT('n_'+k)})},
 rail:c=>`<div class="crr">${c.L.map((k,i)=>`<span class="crs ${i<c.i||c.d===i?'ok':''} ${i==c.i?'on':''}" data-tip="${esc(GT('n_'+k))}"><i>${GAMES[k].icon}</i><small>${esc(GT('n_'+k))}</small></span>`).join('')}</div>`,
 btn:s=>s.cru||cFit(s).length<2?'':`<button class="txg txh" data-gcru="1"><span class="txi"><img src="${WORLD.url('cru')}" alt="" decoding="sync"></span><b>${GT('crT')}</b><small>${GT('crD')}</small></button>`,
 card:(s,host)=>s.cru?`<div class="crc"><p class="crh">🎪 <b>${GT('crT')}</b> · ${GT('crSt',{a:s.cru.i+1,b:s.cru.L.length})}</p>${C.rail(s.cru)}${host?`<p class="crb"><button class="ghost" data-gcru="1">🎲 ${GT('crRe')}</button><button class="ghost" data-gcru="0">✕ ${GT('crOff')}</button></p>`:''}</div>`:'',
 end(s){const c=s.cru;if(!c||c.d!==c.i)return'';const L=Object.entries(c.p).filter(([n])=>P(n)).sort((a,b)=>b[1]-a[1]),more=C.nxt(s)>=0,top=L.filter(x=>x[1]==L[0][1]).map(x=>x[0]);let rk=0,pv=null;
  return `<div class="card crc2 ${more?'':'crw'}"><p class="crh">🎪 <b>${GT('crT')}</b> · ${GT('crSt',{a:c.i+1,b:c.L.length})}</p>${C.rail(c)}${more?'':`<h2 class="crwt">🏆 ${GT(top.length>1?'crE':'crW',{n:NMS(top)})}</h2>`}<div class="gsc">${L.map(([n,v],i)=>{if(v!==pv){rk=i;pv=v}return `<div class="grow ${n==meN()?'me':''}"><span class="gmd">${gMedal(rk)}</span>${X.DT(n)}<span class="gnm">${B(n)}</span>${c.e&&c.e[n]?`<small class="cre" dir="ltr">+${c.e[n]}</small>`:''}<b class="gpt">${v}</b></div>`}).join('')}</div></div>`}};

if(W.GI18N)Object.entries({fr:'Tous',en:'All',es:'Todos',it:'Tutti',de:'Alle',ru:'Все',zh:'全部',he:'הכול',pt:'Todos'}).forEach(([l,v])=>{if(GI18N[l])GI18N[l].ui.catAll=v});
/* ---------- salon ---------- */
W.GWish=function(id){const w=st.gwish||{},L=st.players.filter(p=>p.online&&w[p.name]==id);return L.length?`<span class="gwis">${L.slice(0,5).map(p=>X.DT(p.name)).join('')}💭</span>`:''};
W.GLobBind=function(){document.querySelectorAll('[data-gwish]').forEach(b=>{const f=()=>send({t:'gwish',v:b.dataset.gwish});b.onclick=f;b.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();f()}}});
 document.querySelectorAll('[data-gcru]').forEach(b=>b.onclick=()=>send({t:'gcru',v:b.dataset.gcru=='1'}));
 const d=document.querySelector('.gset');if(d)d.ontoggle=()=>GV.gso=d.open;
 const go=document.getElementById('gogo'),s=document.getElementById('start');if(go){go.disabled=!s||s.disabled;go.onclick=()=>{const q=document.getElementById('start');q&&q.click()}}
 /* nouveau jeu choisi : on remonte à sa vitrine */
 const k=st.gsel||'';if(GV.ls!=null&&GV.ls!==k){const v=document.querySelector('.txd');if(v&&v.getBoundingClientRect().top<0)setTimeout(()=>v.scrollIntoView({behavior:'smooth',block:'start'}),60)}GV.ls=k};

/* ---------- finitions ---------- */
const rm=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}};
W.GCount=function(){if(rm())return;document.querySelectorAll('[data-cnt]').forEach(el=>{const v=+el.dataset.cnt;if(!(v>0))return;const t0=performance.now()+250,D=Math.min(1300,500+v*35),f=n=>{if(!el.isConnected)return;const q=Math.max(0,Math.min(1,(n-t0)/D)),e=1-(1-q)**3;el.textContent=q<1?Math.round(v*e):v;if(q<1)requestAnimationFrame(f)};el.textContent='0';requestAnimationFrame(f)})};
/* goutte : un anneau d'eau sous le doigt, hors du flux (jamais recréé par un nouveau rendu) */
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button,[role=button]');if(!b||b.disabled||rm()||b.closest('.dvpad'))return;const i=document.createElement('i');i.className='gdrop'+(b.classList.contains('pri')?' big':'');i.style.left=e.clientX+'px';i.style.top=e.clientY+'px';document.body.appendChild(i);i.onanimationend=()=>i.remove();setTimeout(()=>i.remove(),900);
 if(b.classList.contains('pri'))try{ftone([[300,0,.07],[520,.045,.11]],.018)}catch(x){}},{passive:true});

const CSS=document.createElement('style');CSS.textContent=`
.gw .gtutg{display:flex;margin:0 auto 8px;padding:6px 16px;min-height:38px;font-size:13.5px;border-radius:99px}@media(max-height:740px){.gw>.gnod{display:none}}

.gdrop{position:fixed;z-index:9999;width:20px;height:20px;margin:-10px;border-radius:50%;pointer-events:none;border:2px solid #7fe3f5;box-shadow:0 0 12px #7fe3f580,inset 0 0 8px #7fe3f560;animation:gdrop .55s cubic-bezier(.1,.7,.3,1) forwards}.gdrop.big{border-color:#ffd9a8;box-shadow:0 0 16px #ffb15c90;--gs:5.4}
@keyframes gdrop{from{transform:scale(.2);opacity:.95}to{transform:scale(var(--gs,3.4));opacity:0}}
/* barre du haut : boutons toujours ronds, tout tient dès 320 px */
.top .icon.icon{flex:none;width:38px;height:38px;min-width:0}.top .code{flex:none;white-space:nowrap}.top .brand{min-width:0}
@media(max-width:480px){.top{gap:6px;padding:8px}.top .brand{flex:1 0 auto}.top .brand .logo{width:38px;height:38px}.top .icon.icon{width:clamp(27px,8.7vw,38px);height:clamp(27px,8.7vw,38px)}.top .code{letter-spacing:clamp(1px,.6vw,3px);padding:6px clamp(5px,2.2vw,11px)}}@media(max-width:350px){.top{gap:3px;padding:8px 5px}.top .brand{flex:1 0 auto}.top .brand .logo{width:32px;height:32px}.top .code{font-size:13px;letter-spacing:0;padding:6px 5px}}
/* sur téléphone, un choix court ne se coupe jamais au milieu d'un mot */
.hero .tagline,.gsub{text-wrap:balance}.grule{text-wrap:pretty}.gvm span,.gtile.grw .gmin{direction:ltr;unicode-bidi:isolate}.gseg>button,.card .gset button{overflow-wrap:normal;word-break:normal}.gseg>button{padding-inline:6px}@media(max-width:400px){.gseg>button{font-size:14px;min-width:min-content}}
/* code de l'île : une seule ligne */
.codec{display:grid;grid-template-columns:1fr auto;align-items:center;gap:0 14px;text-align:start;padding:14px 18px}.codec p{margin:0!important;text-align:start}.codec>p:first-child{grid-column:1;font-size:13px}.codec .bigcode{grid-column:1;text-align:start;margin:0;font-size:clamp(28px,9.6vw,36px);letter-spacing:clamp(2px,1.3vw,5px);line-height:1.15;white-space:nowrap}.codec>p:nth-of-type(2){grid-column:1/-1;font-size:13px;margin-top:4px!important}.codec #copy{grid-column:2;grid-row:1/3}
/* vitrine */
.gvit{position:relative;overflow:hidden;animation:gvin .45s cubic-bezier(.2,1.2,.4,1) both;scroll-margin-top:10px}.still .gvit{animation:none}
.gvit::before{content:"";position:absolute;inset:-60% -20% auto;height:150%;background:radial-gradient(closest-side,#35c3e830,transparent);pointer-events:none}.gvit>*{position:relative}
.gvh{display:flex;align-items:center;gap:16px;margin-bottom:10px}.gvh h2{margin:0;font-size:clamp(23px,6.4vw,30px);line-height:1.1}
.gvi{display:grid;place-items:center;flex:none;width:72px;height:72px;border-radius:24px;font-size:38px;background:linear-gradient(150deg,#39b6cf,#2f62d9);box-shadow:inset 0 2px 0 #ffffff55,0 8px 20px #0a3a5c55}.gvh .gvi{animation:gvf 4s ease-in-out infinite}
.gvm{display:flex;flex-wrap:wrap;gap:6px;margin:7px 0 0}.gvm span{font:700 12.5px Nunito,Rubik,sans-serif;padding:3px 10px;border-radius:99px;background:#1c93ad24}
.gvit .grule{margin:0}.gvit .err{margin:10px 0 0}body:has(#gogo) .gvit #start{display:none}
.hint>div:has(.ch-hb){flex-wrap:nowrap}.hint .pri{white-space:nowrap;flex:none}@media(max-width:380px){.hint>div>span:nth-child(2){font-size:13px!important;line-height:1.3}}@media(max-width:430px){.hint>div:has(.pri):has(.tmr){flex-wrap:wrap}.hint>div:has(.pri):has(.tmr)>span:nth-child(2){flex:1 1 calc(100% - 40px)!important}}.gvit .gtutb{display:block;margin:10px auto 0}
.gset>summary{cursor:pointer;font:600 17px Fredoka,Nunito,Rubik,sans-serif;list-style:none;display:flex;justify-content:space-between;align-items:center}.gset>summary::-webkit-details-marker{display:none}.gset>summary::after{content:"";width:9px;height:9px;border:solid var(--acc);border-width:0 2.5px 2.5px 0;transform:rotate(45deg) translate(-3px,-3px);transition:transform .25s}.gset[open]>summary::after{transform:rotate(225deg) translate(-3px,-3px)}
@keyframes gvin{from{opacity:0;transform:translateY(16px) scale(.97)}}@keyframes gvf{50%{transform:translateY(-5px) rotate(3deg)}}
/* rangées */
.gtile.grw.grw{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:13px;border-radius:20px;transition:transform .22s cubic-bezier(.3,1.5,.5,1),box-shadow .2s,border-color .2s}
.gtile.grw .gi{font-size:34px}.gtile.grw .gt b{font-size:16px;line-height:1.15}.gtile.grw .gt .mut{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;font-size:12.5px;line-height:1.3;margin-top:3px}.gtile.grw .gmeta,.gtile.grw .gmiss{margin-top:auto;font-size:11.5px}.gtile.grw{position:relative}.gtile.grw .gmin{white-space:nowrap;font-size:11.5px;padding:2px 8px}
@media(hover:hover){button.gtile.grw:hover:not(:disabled){transform:translateY(-4px);border-color:#4fb6cb}}
.gtile[data-gwish]{cursor:pointer}.gwis{position:absolute;top:9px;inset-inline-end:10px;display:flex;align-items:center;gap:2px;padding:3px 7px;border-radius:99px;background:#1c93ad33;font-size:12px;animation:gvin .3s both}.gwis .dot{margin:0}
.gcar.gcar{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
@media(max-width:719px){.gcar.gcar{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x proximity;margin:0 -18px;padding:4px 18px 10px;scroll-padding:18px;scrollbar-width:none;overscroll-behavior-x:contain}.gcar::-webkit-scrollbar{display:none}.gcar>*{flex:0 0 min(43%,172px);scroll-snap-align:start}}
.gsec{margin:16px 2px 6px}.gwih{margin:6px 0 0}
/* croisière */
.gcrb.gcrb{display:flex;align-items:center;gap:14px;width:100%;text-align:start;margin-top:12px;padding:12px 16px;border-radius:20px;color:#fff;border-color:#5a3fa8;background:linear-gradient(110deg,#6d4bd0,#c2468f 70%,#ef7a4b);box-shadow:0 4px 0 #4a3390}.gcrb .gvi{width:50px;height:50px;font-size:27px;border-radius:17px;background:#ffffff2b;box-shadow:none}.gcrb b{display:block;font-size:18px}.gcrb small{font:600 13px/1.3 Nunito,Rubik,sans-serif;opacity:.95}.gcrb>i{margin-inline-start:auto;font-size:28px;font-style:normal}[dir=rtl] .gcrb>i{transform:scaleX(-1)}
.crc{margin:0 0 14px;padding:12px;border-radius:18px;background:linear-gradient(110deg,#6d4bd02e,#ef7a4b24)}.crh{margin:0 0 10px;text-align:center}.crb{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 8px;margin:10px 0 0}.crb button{font-size:13px;padding:6px 12px}
.crr{display:flex;justify-content:center}.crs{position:relative;flex:1;max-width:110px;text-align:center}.crs i{display:grid;place-items:center;width:46px;height:46px;margin:0 auto 5px;border-radius:50%;font-style:normal;font-size:22px;background:var(--paper2);border:2px solid var(--edge2);position:relative;z-index:1;transition:transform .3s}.crs small{display:block;font:600 11px/1.15 Nunito,Rubik,sans-serif;opacity:.8}.crs+.crs::before{content:"";position:absolute;top:23px;inset-inline-end:50%;width:100%;border-top:3px dotted #9b7be8}.crs.ok i{background:#1f9d61;border-color:#187a4b}.crs.on i{border-color:var(--acc);box-shadow:0 0 0 4px #ff8a3d40;transform:scale(1.1)}.crs.ok+.crs::before{border-top-style:solid}
.crc2{animation:gvin .5s .25s cubic-bezier(.2,1.2,.4,1) both}.crw{background:linear-gradient(160deg,#6d4bd0,#c2468f)!important;color:#fff}.crw .grow{color:var(--txt)}.crwt{text-align:center;margin:14px 0;text-wrap:balance}.crwt b{color:#ffe08a!important}.cre{font-weight:800;color:#1f9d61}
/* marées */
.gtide{display:flex;align-items:center;gap:12px;margin:10px 0 0;padding:9px 16px;border-radius:18px;color:#fff;position:relative;overflow:hidden;animation:gtin .6s cubic-bezier(.2,1.5,.4,1) both}.still .gtide{animation:none}.gtide p{margin:0;flex:1;line-height:1.2}.gtide b{font:600 17px Fredoka,Nunito,Rubik,sans-serif}.gtide small{display:block;font:600 13px/1.25 Nunito,Rubik,sans-serif}.gtdi{font-size:27px}
.gtide::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 35%,#ffffff45 50%,transparent 65%);transform:translateX(-100%);animation:gtsh 3.2s .7s infinite}
.t-x2{background:linear-gradient(100deg,#8a5200,#b87612)}.t-up{background:linear-gradient(100deg,#13627c,#2454b8)}.t-ec{background:linear-gradient(100deg,#6636b8,#b02f78)}.gtda.gtda{font-size:24px;animation:gvin .5s .5s cubic-bezier(.2,1.9,.4,1) both}
@keyframes gtin{from{opacity:0;transform:scale(.85) translateY(-12px)}}@keyframes gtsh{60%,to{transform:translateX(100%)}}
/* classement final */
.grow{position:relative;overflow:hidden;isolation:isolate}.gbr0{position:absolute;z-index:-1;inset:0 auto 0 0;width:var(--w);background:linear-gradient(90deg,#35c3e81f,#35c3e83d);animation:gbrw 1.3s .25s cubic-bezier(.1,.7,.2,1) both;transform-origin:left}[dir=rtl] .gbr0{inset:0 0 0 auto;transform-origin:right}@keyframes gbrw{from{transform:scaleX(0)}}
/* en-tête : le titre cède la place, jamais les boutons */
.ghd>:is(.gic,.grd,.gstop){flex:none}.ghd>b{min-width:0}
@media(prefers-reduced-motion:reduce){.gvit,.gvh .gvi,.gtide,.gtide::after,.gbr0,.crc2,.gwis{animation:none!important}}`;document.head.appendChild(CSS);
/* textes d'une ligne trop longs pour leur case (prénoms, surtout) : on réduit la taille, puis on passe à la ligne ; jamais de lettre coupée */
const fitOne=e=>{const c=getComputedStyle(e);if(c.overflowX!='hidden'||c.whiteSpace!='nowrap'||e.matches('[data-nofit],.sr'))return;const R=document.createRange();R.selectNodeContents(e);const tw=R.getBoundingClientRect().width,w=e.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight);if(tw<=w+1)return;/* le reflet d'un bouton n'est pas du texte */const k=(w-1)/tw,f=parseFloat(c.fontSize);e._ft=f;
 const t=Math.max(Math.min(f,10.5),Math.floor(f*k*10)/10);e.style.fontSize=t+'px';if(e.scrollWidth>e.clientWidth+1)Object.assign(e.style,{whiteSpace:'normal',overflowWrap:'anywhere',lineHeight:1.05})};
/* jamais un mot coupé net en fin de ligne : on réduit un peu la taille, et s'il reste trop long, vraie césure avec trait d'union */
const WRE=/[\p{L}\p{M}]{4,}/gu,wcut=n=>{const r=document.createRange(),v=n.nodeValue;r.selectNodeContents(n);const b=r.getBoundingClientRect();if(b.height<parseFloat(getComputedStyle(n.parentElement).fontSize)*1.8)return false;
 WRE.lastIndex=0;let m;while((m=WRE.exec(v))){r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const q=r.getClientRects();if(q.length>1&&Math.abs(q[0].top-q[q.length-1].top)>5)return true}return false};
const wshy=v=>v.replace(/[\p{L}]{7,}/gu,w=>w.replace(/(?<=\p{L}{3})(?=[^aeiouyàâäéèêëîïôöùûüáíóúãõаеёиоуыэюяьъй\u0590-\u05ff][aeiouyàâäéèêëîïôöùûüáíóúãõаеёиоуыэюя])/giu,'\u00ad'));
const wordFit=r=>{if(document.documentElement.lang=='zh')return;const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),L=[];let n;while((n=w.nextNode())){const v=n.nodeValue;if(v.length<4||v.length>220||!/\p{L}{4}/u.test(v))continue;const p=n.parentElement;if(p&&p.clientWidth<230&&!p.closest('svg,style,script,textarea,[data-nofit],.sr'))L.push(n)}
 for(const t of L.filter(wcut)){let e=t.parentElement;while(/^IC-/.test(e.tagName))e=e.parentElement;const f=parseFloat(getComputedStyle(e).fontSize),lo=Math.max(Math.min(f,10),f*.74);e._ft=e._ft||f;let z=f;while(z>lo&&wcut(t)){z=Math.max(lo,z-.5);e.style.fontSize=z+'px'}
  if(wcut(t)){if(typeof st!='undefined'&&st&&st.players&&st.players.some(p=>p.name==t.nodeValue.trim())){/* une case flexible n'affiche pas « … » sur son propre texte : on le met dans un span */if(/flex/.test(getComputedStyle(e).display)){const q=document.createElement('span');t.replaceWith(q);q.append(t);q.style.minWidth=0;e=q}Object.assign(e.style,{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'})}else{e.style.fontSize=Math.max(lo,f*.88)+'px';t.nodeValue=wshy(t.nodeValue)}}}};
W.GFit=(R=[document.getElementById('app'),document.getElementById('modal'),document.getElementById('toast'),document.querySelector('.hint')])=>{const L=[];for(const r of R)if(r)for(const e of r.querySelectorAll('section span,section b,section small,section p,section button,.modal span,.modal b'))if(e.clientWidth>0&&e.scrollWidth>e.clientWidth+1)L.push(e);L.forEach(fitOne);for(const r of R)r&&wordFit(r)};
let fitR=0;const fitQ=()=>{if(!fitR)fitR=requestAnimationFrame(()=>{fitR=0;W.GFit()})};W.fitQ=fitQ;
const fitOn=()=>{for(const id of ['app','modal','toast']){const r=document.getElementById(id);r&&new MutationObserver(fitQ).observe(r,{childList:true,subtree:true})}
 let fw=innerWidth;const refit=()=>{document.querySelectorAll('#app *,.modal *,.hint *').forEach(e=>{if(e._ft){e._ft=0;for(const k of ['fontSize','whiteSpace','overflowWrap','lineHeight','overflow','textOverflow'])e.style[k]=''}});fitQ()};addEventListener('resize',()=>{if(innerWidth==fw)return;fw=innerWidth;refit()});/* une graisse ou un alphabet peut arriver après coup : on remesure tout */document.fonts&&document.fonts.addEventListener('loadingdone',refit)};
if(typeof MutationObserver!='undefined')document.getElementById('app')?fitOn():document.addEventListener('DOMContentLoaded',fitOn);
})();
