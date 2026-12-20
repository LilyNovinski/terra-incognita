/* =====================================================================
   🫀 LE CŒUR DE L'OCÉAN — fiche (rythme coopératif, 2 à 8, ~5 min)
   Chaque personne a son instrument ; on tape quand sa bulle atteint l'anneau. Les grands battements ❤️ se tapent TOUS ensemble.
   Réseau : la musique est jouée sur chaque appareil à l'heure partagée ; on envoie l'écart mesuré SUR PLACE, donc le délai
     d'internet ne compte jamais. Ce que chacun a joué s'entend chez les autres à la mesure suivante.
   ===================================================================== */
(function(){
const W=window,GAMES=W.GAMES,GI18N=W.GI18N,GT=W.GT,X=W.GKit;if(!GAMES||!X)return;
const {gWait,gs,meN,DT,dl,GV,TU}=X;
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const TX={
"fr": {
"n_coe": "Le Cœur de l'océan",
"d_coe": "Un seul cœur, plusieurs mains : jouez la musique ensemble, même à distance",
"r_coe": "Tape quand ta bulle touche l'anneau. Chaque personne a son instrument, et les grands cœurs ❤️ se tapent tous ensemble.",
"coop_coe": "Harmonie de l'équipage",
"coHi": "Touche l'écran en rythme",
"coLook": "Écoute le cœur battre",
"coH": "Monte le son ! Espace ou Entrée au clavier.",
"coSoM": "Ton solo !",
"coSo": "Solo de {n}",
"coJ3": "Parfait",
"coJ2": "Bien",
"coJe": "Trop tôt",
"coJl": "Trop tard",
"coJ0": "Oups",
"coR3": "Vous ne faites plus qu'un !",
"coR2": "Le cœur bat bien",
"coR1": "Le cœur s'emballe un peu…",
"coSy": "Vos grands battements ❤️ : {v} d'écart",
"coSy0": "Aucun grand battement ❤️ tapé tous ensemble, cette fois",
"coBest": "Votre meilleur unisson : {v} d'écart",
"coTM": "Métronome vivant ({v} ms d'écart en moyenne)",
"coTH": "N'a presque manqué aucun ❤️ ({v})",
"coTX": "Enthousiasme débordant ({v} notes inventées)",
"tu_co1": "Tape n'importe où quand ta bulle arrive dans l'anneau.",
"tu_co2": "Chaque personne joue une partie du morceau. Si tu décroches, ton instrument s'éteint chez les autres.",
"tu_co3": "Les grands cœurs se tapent tous ensemble : on mesure votre unisson !",
"tu_co4": "Internet lent ou casque Bluetooth ? Le jeu s'adapte tout seul après quelques notes.",
"lg_coeH": "{a} : un unisson presque parfait au Cœur de l'océan"
},
"en": {
"n_coe": "Heart of the Ocean",
"d_coe": "One heart, many hands: play the music together, even far apart",
"r_coe": "Tap when your bubble reaches the ring. Everyone has their own instrument, and you all tap the big hearts ❤️ together.",
"coop_coe": "Crew harmony",
"coHi": "Tap the screen in rhythm",
"coLook": "Listen to the heart beat",
"coH": "Turn the sound up! Space or Enter on a keyboard.",
"coSoM": "Your solo!",
"coSo": "{n}'s solo",
"coJ3": "Perfect",
"coJ2": "Good",
"coJe": "Early",
"coJl": "Late",
"coJ0": "Oops",
"coR3": "You beat as one!",
"coR2": "The heart beats well",
"coR1": "The heart is skipping beats…",
"coSy": "Your big beats ❤️: {v} apart",
"coSy0": "No big beat ❤️ hit by everyone this time",
"coBest": "Your best unison: {v} apart",
"coTM": "Human metronome ({v} ms off on average)",
"coTH": "Hardly missed a ❤️ ({v})",
"coTX": "Boundless enthusiasm ({v} invented notes)",
"tu_co1": "Tap anywhere when your bubble enters the ring.",
"tu_co2": "Everyone plays part of the tune. If you drop out, your instrument fades for the others.",
"tu_co3": "Everyone taps the big hearts together: your unison is measured!",
"tu_co4": "Slow internet or Bluetooth headphones? The game adapts by itself after a few notes.",
"lg_coeH": "{a}: near-perfect unison in Heart of the Ocean"
},
"es": {
"n_coe": "El Corazón del Océano",
"d_coe": "Un solo corazón, muchas manos: tocad juntos, incluso a distancia",
"r_coe": "Toca cuando tu burbuja llegue al anillo. Cada persona tiene su instrumento, y los corazones grandes ❤️ se tocan a la vez.",
"coop_coe": "Armonía de la tripulación",
"coHi": "Toca la pantalla al ritmo",
"coLook": "Escucha latir el corazón",
"coH": "¡Sube el volumen! Espacio o Intro con teclado.",
"coSoM": "¡Tu solo!",
"coSo": "Solo de {n}",
"coJ3": "Perfecto",
"coJ2": "Bien",
"coJe": "Pronto",
"coJl": "Tarde",
"coJ0": "Uy",
"coR3": "¡Sois un solo corazón!",
"coR2": "El corazón late bien",
"coR1": "El corazón va un poco a su aire…",
"coSy": "Vuestros grandes latidos ❤️: {v} de diferencia",
"coSy0": "Esta vez, ningún gran latido ❤️ a la vez",
"coBest": "Vuestro mejor unísono: {v} de diferencia",
"coTM": "Metrónomo viviente ({v} ms de media)",
"coTH": "Casi no falló ningún ❤️ ({v})",
"coTX": "Entusiasmo desbordante ({v} notas inventadas)",
"tu_co1": "Toca en cualquier sitio cuando tu burbuja entre en el anillo.",
"tu_co2": "Cada persona toca una parte. Si te pierdes, tu instrumento se apaga para los demás.",
"tu_co3": "Los corazones grandes se tocan a la vez: ¡medimos vuestro unísono!",
"tu_co4": "¿Internet lento o cascos Bluetooth? El juego se adapta solo tras unas notas.",
"lg_coeH": "{a}: un unísono casi perfecto en El Corazón del Océano"
},
"it": {
"n_coe": "Il Cuore dell'Oceano",
"d_coe": "Un solo cuore, tante mani: suonate insieme, anche a distanza",
"r_coe": "Tocca quando la tua bolla arriva all'anello. Ognuno ha il suo strumento, e i cuori grandi ❤️ si toccano tutti insieme.",
"coop_coe": "Armonia dell'equipaggio",
"coHi": "Tocca lo schermo a ritmo",
"coLook": "Ascolta battere il cuore",
"coH": "Alza il volume! Spazio o Invio da tastiera.",
"coSoM": "Il tuo assolo!",
"coSo": "Assolo di {n}",
"coJ3": "Perfetto",
"coJ2": "Bene",
"coJe": "Presto",
"coJl": "Tardi",
"coJ0": "Ops",
"coR3": "Siete un cuore solo!",
"coR2": "Il cuore batte bene",
"coR1": "Il cuore perde qualche colpo…",
"coSy": "I vostri grandi battiti ❤️: {v} di scarto",
"coSy0": "Stavolta nessun grande battito ❤️ tutti insieme",
"coBest": "Il vostro miglior unisono: {v} di scarto",
"coTM": "Metronomo vivente ({v} ms in media)",
"coTH": "Quasi nessun ❤️ mancato ({v})",
"coTX": "Entusiasmo travolgente ({v} note inventate)",
"tu_co1": "Tocca ovunque quando la bolla entra nell'anello.",
"tu_co2": "Ognuno suona una parte del brano. Se ti perdi, il tuo strumento si spegne per gli altri.",
"tu_co3": "I cuori grandi si toccano insieme: misuriamo il vostro unisono!",
"tu_co4": "Internet lento o cuffie Bluetooth? Il gioco si adatta da solo dopo qualche nota.",
"lg_coeH": "{a}: un unisono quasi perfetto nel Cuore dell'Oceano"
},
"de": {
"n_coe": "Das Herz des Ozeans",
"d_coe": "Ein Herz, viele Hände: Spielt zusammen Musik, auch aus der Ferne",
"r_coe": "Tippe, wenn deine Blase den Ring erreicht. Alle haben ihr eigenes Instrument, und die großen Herzen ❤️ tippt ihr gemeinsam.",
"coop_coe": "Harmonie der Crew",
"coHi": "Tippe im Rhythmus auf den Bildschirm",
"coLook": "Hör das Herz schlagen",
"coH": "Mach den Ton lauter! Leertaste oder Enter auf der Tastatur.",
"coSoM": "Dein Solo!",
"coSo": "Solo von {n}",
"coJ3": "Perfekt",
"coJ2": "Gut",
"coJe": "Zu früh",
"coJl": "Zu spät",
"coJ0": "Hoppla",
"coR3": "Ihr seid ein Herz!",
"coR2": "Das Herz schlägt gut",
"coR1": "Das Herz stolpert ein wenig …",
"coSy": "Eure großen Herzschläge ❤️: {v} auseinander",
"coSy0": "Diesmal kein großer Herzschlag ❤️ von allen zusammen",
"coBest": "Euer bester Gleichklang: {v} auseinander",
"coTM": "Lebendes Metronom ({v} ms im Schnitt)",
"coTH": "Kaum ein ❤️ verpasst ({v})",
"coTX": "Überschäumende Begeisterung ({v} erfundene Töne)",
"tu_co1": "Tippe irgendwohin, wenn deine Blase im Ring ist.",
"tu_co2": "Alle spielen einen Teil des Stücks. Steigst du aus, verstummt dein Instrument bei den anderen.",
"tu_co3": "Die großen Herzen tippt ihr gemeinsam: Euer Gleichklang wird gemessen!",
"tu_co4": "Langsames Internet oder Bluetooth-Kopfhörer? Das Spiel passt sich nach ein paar Tönen von selbst an.",
"lg_coeH": "{a}: fast perfekter Gleichklang beim Herz des Ozeans"
},
"ru": {
"n_coe": "Сердце океана",
"d_coe": "Одно сердце, много рук: играйте музыку вместе даже на расстоянии",
"r_coe": "Нажимай, когда твой пузырёк коснётся кольца. У каждого свой инструмент, а большие сердца ❤️ нажимайте все вместе.",
"coop_coe": "Слаженность экипажа",
"coHi": "Касайся экрана в ритме",
"coLook": "Слушай, как бьётся сердце",
"coH": "Сделай погромче! На клавиатуре — пробел или Enter.",
"coSoM": "Твоё соло!",
"coSo": "Соло: {n}",
"coJ3": "Идеально",
"coJ2": "Хорошо",
"coJe": "Рано",
"coJl": "Поздно",
"coJ0": "Ой",
"coR3": "Вы — единое целое!",
"coR2": "Сердце бьётся ровно",
"coR1": "Сердце немного сбивается…",
"coSy": "Ваши общие удары ❤️: разница {v}",
"coSy0": "В этот раз ни одного общего удара ❤️",
"coBest": "Ваш лучший унисон: разница {v}",
"coTM": "Живой метроном (в среднем {v} мс)",
"coTH": "Почти ни одного пропущенного ❤️ ({v})",
"coTX": "Безудержный энтузиазм (придумано нот: {v})",
"tu_co1": "Коснись в любом месте, когда пузырёк попадёт в кольцо.",
"tu_co2": "Каждый играет свою часть. Собьёшься — твой инструмент затихнет у остальных.",
"tu_co3": "Большие сердца нажимайте все вместе: мы измерим ваш унисон!",
"tu_co4": "Медленный интернет или Bluetooth-наушники? Игра сама подстроится за несколько нот.",
"lg_coeH": "{a}: почти идеальный унисон в «Сердце океана»"
},
"zh": {
"n_coe": "海洋之心",
"d_coe": "一颗心，许多双手：隔得再远也能一起演奏",
"r_coe": "泡泡碰到圆环时点一下。每个人都有自己的乐器，大爱心❤️要大家同时点。",
"coop_coe": "全队默契",
"coHi": "跟着节奏点屏幕",
"coLook": "听海洋的心跳",
"coH": "把声音开大！键盘用空格或回车。",
"coSoM": "你的独奏！",
"coSo": "{n} 的独奏",
"coJ3": "完美",
"coJ2": "不错",
"coJe": "早了",
"coJl": "晚了",
"coJ0": "哎呀",
"coR3": "你们心跳合一！",
"coR2": "心跳有力",
"coR1": "心跳有点乱……",
"coSy": "你们的大心跳❤️：相差 {v}",
"coSy0": "这次没有大家都点中的大心跳❤️",
"coBest": "你们最齐的一次：相差 {v}",
"coTM": "人体节拍器（平均相差 {v} 毫秒）",
"coTH": "几乎没漏掉❤️（{v}）",
"coTX": "热情过头（即兴音符 {v} 个）",
"tu_co1": "泡泡进入圆环时，点屏幕任意处。",
"tu_co2": "每人演奏一部分。你掉拍时，别人那边你的乐器就会变弱。",
"tu_co3": "大爱心要一起点：会测量你们有多齐！",
"tu_co4": "网速慢或用蓝牙耳机？几个音符后游戏会自动适应。",
"lg_coeH": "{a}：在海洋之心中几乎完美同步"
},
"he": {
"n_coe": "לב האוקיינוס",
"d_coe": "לב אחד, הרבה ידיים: מנגנים יחד, גם מרחוק",
"r_coe": "מקישים כשהבועה מגיעה לטבעת. לכל אחד כלי משלו, ועל הלבבות הגדולים ❤️ מקישים כולם יחד.",
"coop_coe": "ההרמוניה של הצוות",
"coHi": "מקישים על המסך בקצב",
"coLook": "האזנה לפעימות הלב",
"coH": "להגביר את הווליום! במקלדת: רווח או Enter.",
"coSoM": "הסולו שלך!",
"coSo": "הסולו של {n}",
"coJ3": "מושלם",
"coJ2": "טוב",
"coJe": "מוקדם",
"coJl": "מאוחר",
"coJ0": "אופס",
"coR3": "אתם לב אחד!",
"coR2": "הלב פועם יפה",
"coR1": "הלב קצת מפספס…",
"coSy": "הפעימות הגדולות שלכם ❤️: הפרש של {v}",
"coSy0": "הפעם אף פעימה גדולה ❤️ לא הוקשה יחד",
"coBest": "האוניסון הכי טוב שלכם: הפרש של {v}",
"coTM": "מטרונום אנושי ({v} מ״ש בממוצע)",
"coTH": "כמעט בלי לפספס ❤️ ({v})",
"coTX": "התלהבות בלי גבול ({v} תווים שהומצאו)",
"tu_co1": "מקישים בכל מקום כשהבועה נכנסת לטבעת.",
"tu_co2": "כל אחד מנגן חלק מהקטע. אם מתבלבלים, הכלי נחלש אצל האחרים.",
"tu_co3": "על הלבבות הגדולים מקישים יחד: מודדים כמה אתם מתואמים!",
"tu_co4": "אינטרנט איטי או אוזניות בלוטות'? המשחק מסתגל לבד אחרי כמה תווים.",
"lg_coeH": "{a}: אוניסון כמעט מושלם בלב האוקיינוס"
},
"pt": {
"n_coe": "O Coração do Oceano",
"d_coe": "Um só coração, muitas mãos: toquem juntos, mesmo à distância",
"r_coe": "Toque quando sua bolha chegar ao anel. Cada pessoa tem seu instrumento, e os corações grandes ❤️ são tocados por todos juntos.",
"coop_coe": "Harmonia da tripulação",
"coHi": "Toque na tela no ritmo",
"coLook": "Ouça o coração bater",
"coH": "Aumente o som! No teclado, Espaço ou Enter.",
"coSoM": "Seu solo!",
"coSo": "Solo de {n}",
"coJ3": "Perfeito",
"coJ2": "Bom",
"coJe": "Cedo",
"coJl": "Tarde",
"coJ0": "Opa",
"coR3": "Vocês são um só coração!",
"coR2": "O coração bate bem",
"coR1": "O coração está meio descompassado…",
"coSy": "Suas grandes batidas ❤️: {v} de diferença",
"coSy0": "Desta vez, nenhuma grande batida ❤️ com todos juntos",
"coBest": "Seu melhor uníssono: {v} de diferença",
"coTM": "Metrônomo vivo ({v} ms em média)",
"coTH": "Quase não perdeu nenhum ❤️ ({v})",
"coTX": "Entusiasmo sem limites ({v} notas inventadas)",
"tu_co1": "Toque em qualquer lugar quando a bolha entrar no anel.",
"tu_co2": "Cada pessoa toca uma parte. Se você se perder, seu instrumento some para os outros.",
"tu_co3": "Os corações grandes são tocados juntos: medimos o uníssono!",
"tu_co4": "Internet lenta ou fone Bluetooth? O jogo se adapta sozinho após algumas notas.",
"lg_coeH": "{a}: uníssono quase perfeito no Coração do Oceano"
}
};
for(const l in TX)if(GI18N[l])Object.assign(GI18N[l].ui,TX[l]);
/* ---------- partition (tirée au sort chez l'hôte, la même pour tout le monde) ---------- */
const CB={S:[{b:88,m:[0,2,4,6]},{b:98,m:[0,2,3,4,6]},{b:112,m:[0,1,2,4,5,6]}],B:16,P:60,O:120,W:200,LEAD:1900,IN:3600},cR=n=>Math.floor(Math.random()*n);
/* accords : degrés de la gamme pentatonique mineure, une boucle de 4 mesures par morceau */
const CG=[[[0,2,4],[3,5,7],[2,4,6],[1,3,5]],[[0,3,5],[2,5,7],[4,6,8],[1,4,6]],[[0,2,5],[4,6,9],[3,5,8],[2,4,7]]],CN=[0,3,5,7,10],cHz=(d,r)=>r*2**((CN[((d%5)+5)%5]+12*Math.floor(d/5))/12),CRT=[196,174.61,220];
/* note = [ms, voix, degré] ; voix 0-2 = groupe d'instruments, 9 = tout le monde, 10+i = solo de la i-ème personne */
function coSong(lv,n,solo){const S=CB.S[lv],q=30000/S.b,N=[];let c=cR(3),k=0;for(let b=0;b<CB.B;b++){const ch=CG[lv][b%4],so=b>=6&&b<6+solo.length?solo[b-6]:-1,M=so>=0?(lv>1?[2,3,4,6,7]:[2,4,5,6]):S.m;
  for(const s of M){const t=Math.round((b*8+s)*q),he=so<0&&(b>=CB.B-2?s%4==0:b%2==1&&s==0);if(he){N.push([t,9,ch[0]]);continue}if(so>=0){N.push([t,10+so,ch[(k++)%3]+5]);continue}
   if(lv<2&&b<2&&s%4)continue;/* entrée en douceur */if(s&&Math.random()<.1)continue;N.push([t,c%Math.min(3,n),ch[(k++)%3]+(Math.random()<.3?5:0)]);if(lv<1||Math.random()<.6)c++}}
 return{N,d:Math.round(CB.B*8*q),q}}
const cMine=(g,n)=>{const i=g.vo.indexOf(n),v=i%Math.min(3,g.vo.length);return i<0?[]:g.N.map((x,j)=>x[1]==9||x[1]==v||x[1]==10+i?j:-1).filter(j=>j>=0)};
/* ---------- partie ---------- */
GAMES.coe={icon:'🫀',min:2,max:8,dur:5,tags:['coop'],core:{CB,coSong,cMine},
 init(s){const g=s.game;g.n=3;g.r=0;g.vo=s.order.slice();for(let i=g.vo.length-1;i>0;i--){const j=cR(i+1);[g.vo[i],g.vo[j]]=[g.vo[j],g.vo[i]]}g.tt={};s.order.forEach(n=>g.tt[n]={p:0,m:0,e:0,c:0,h:0,x:0});g.hs=[];g.res=[];this.go(s)},
 go(s){const g=s.game,n=g.vo.length,A=g.vo.map((_,i)=>i),H=Math.ceil(n/2),so=g.r==0?[]:g.r==1?A.slice(0,H):A.slice(H);const S=coSong(g.r,n,so.slice(0,4));g.N=S.N;g.d=S.d;g.q=S.q;g.hit={};g.sx={};gWait(g,S.d/1000+6,'p');g.sec=Math.round(S.d/1000+6);g.T0=Date.now()+CB.IN+(g.r?0:1800);g.dl=g.T0+S.d+3200},
 /* h = toutes les notes jouées par cette personne [indice, écart corrigé en ms] : renvoyées en entier, donc rien ne se perd */
 act(s,from,a){const g=s.game;if(g.st!='p'||!Array.isArray(a.h)||!s.order.includes(from))return false;const ok=new Set(cMine(g,from)),o={},now=Date.now()-g.T0;for(const e of a.h.slice(0,400)){if(!Array.isArray(e))continue;const j=e[0]|0,v=Math.round(+e[1]);if(ok.has(j)&&isFinite(v)&&Math.abs(v)<=CB.W&&g.N[j][0]<now+900)o[j]=v}
  g.hit[from]=o;g.sx[from]=Math.max(0,Math.min(99,a.x|0));if(a.f&&now>g.d-400)g.done[from]=1;return true},
 sc(g,n){const M=cMine(g,n),h=g.hit[n]||{};let p=0;M.forEach(j=>{const v=h[j];if(v!=null)p+=Math.abs(v)<=CB.P?1:Math.abs(v)<=CB.O?.75:.4});return M.length?Math.max(0,Math.min(1,(p-Math.max(0,(g.sx[n]||0)-3)*.35)/M.length)):0},
 next(s){const g=s.game;if(g.st=='p'){const Q=s.order.filter(n=>g.vo.includes(n)),on=Q.filter(n=>(s.players.find(p=>p.name==n)||{}).online),L=on.length?on:Q/* une panne réseau ne pénalise pas l'équipe */,R={p:{},h:null};L.forEach(n=>{const p=this.sc(g,n),t=g.tt[n]||(g.tt[n]={p:0,m:0,e:0,c:0,h:0,x:0});R.p[n]=Math.round(p*100);t.p+=p;t.m++;t.x+=g.sx[n]||0;Object.values(g.hit[n]||{}).forEach(v=>{t.e+=Math.abs(v);t.c++})});
   /* grands battements : écart moyen entre la première et la dernière personne */
   const D=[];let tot=0;g.N.forEach((x,j)=>{if(x[1]!=9)return;tot++;const V=L.map(n=>(g.hit[n]||{})[j]).filter(v=>v!=null);L.forEach(n=>{if((g.hit[n]||{})[j]!=null)g.tt[n].h++});if(V.length>1&&V.length>=L.length-(L.length>4?1:0))D.push(Math.max(...V)-Math.min(...V))});
   R.h=D.length?Math.round(D.reduce((a,b)=>a+b,0)/D.length):null;R.b=D.length;R.bt=tot;R.t=Math.round(L.reduce((a,n)=>a+R.p[n],0)/Math.max(1,L.length));g.res.push(R);if(R.h!=null)g.hs.push(R.h);L.forEach(n=>g.sc[n]=Math.round(g.tt[n].p/g.tt[n].m*100));g.N=[];g.hit={};gWait(g,13,'r',1);return}
  if(g.r>=g.n-1){g.over=1;return}g.r++;this.go(s)},
 fin(s){const g=s.game,v=g.res.length?Math.round(g.res.reduce((a,r)=>a+r.t,0)/g.res.length):0;return{pts:g.sc,coop:{v,max:100}}},
 log(s){const g=s.game,m=g.hs.length?Math.min(...g.hs):999;return m<=60?[{k:'coeH',n:s.order.slice()}]:[]},
 view(s){const g=s.game,m=meN(),pl=g.vo.includes(m)&&s.order.includes(m);
  if(g.st=='r'){const R=g.res[g.res.length-1],L=Object.keys(R.p).sort((a,b)=>R.p[b]-R.p[a]);return{html:`<div class="card c"><div class="cobig ga"><span class="cohe">❤️</span><b dir="ltr">${R.t} %</b></div><p class="gq ga">${GT(R.t>=85?'coR3':R.t>=60?'coR2':'coR1')}</p>${R.h!=null?`<p class="cosy ga" ${dl(2)}>🫀 ${GT('coSy',{v:`<b dir="ltr">${R.h} ms</b>`})}</p>`:`<p class="gsub ga" ${dl(2)}>${GT('coSy0')}</p>`}
    <div class="cols">${L.map((n,i)=>`<div class="ga" ${dl(3+i,.1)} data-rxp="${esc(n)}">${DT(n)}<span>${esc(n)}</span><i><u style="width:${R.p[n]}%"></u></i><b dir="ltr">${R.p[n]} %</b></div>`).join('')}</div></div>`}}
  const i=g.vo.indexOf(m);return{html:`<div class="card c cow"><div class="cosea" id="cosea" data-gan></div>
   <div class="cor">${g.vo.filter(n=>s.order.includes(n)).map(n=>`<span class="${n==m?'me':''}" data-coc="${g.vo.indexOf(n)}" data-rxp="${esc(n)}">${['🥁','🎹','🎺'][g.vo.indexOf(n)%Math.min(3,g.vo.length)]} ${esc(n)}</span>`).join('')}</div>${g.r?'':`<p class="gsub">${GT('coH')}</p>`}</div>`,mine:pl,hint:GT(pl?'coHi':'coLook'),bind(){coLive(s,pl?m:null)}}},
 endView(s){const g=s.game,U=new Set(),A=[],T=[['M','⏱️',n=>g.tt[n].c>8?1000-g.tt[n].e/g.tt[n].c:0],['H','❤️',n=>g.tt[n].h],['X','🥁',n=>g.tt[n].x>5?g.tt[n].x:0]];T.forEach(([k,ic,f])=>{const L=s.order.filter(n=>g.tt[n]&&!U.has(n)&&f(n)>0).sort((a,b)=>f(b)-f(a));if(L.length&&(L.length<2||f(L[0])>f(L[1]))){U.add(L[0]);const t=g.tt[L[0]];A.push([k,ic,L[0],k=='M'?Math.round(t.e/t.c):k=='H'?t.h:t.x])}});
  const b=g.hs.length?Math.min(...g.hs):null;return `<div class="cobig ga"><span class="cohe">❤️</span><b dir="ltr">${Math.round(g.res.reduce((a,r)=>a+r.t,0)/Math.max(1,g.res.length))} %</b></div>${b!=null?`<p class="cosy">🫀 ${GT('coBest',{v:`<b dir="ltr">${b} ms</b>`})}</p>`:''}${A.length?`<div class="oca">${A.map(([k,ic,n,v],i)=>`<div class="ga" ${dl(i+1,.3)}><i>${ic}</i><span><b>${B(n)}</b><small>${GT('coT'+k,{v})}</small></span></div>`).join('')}</div>`:''}`}};
/* ---------- son : petits instruments de synthèse ---------- */
function coSnd(f,at,v,vol){if(muted)return;try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();if(actx.state=='suspended')actx.resume();const T=Math.max(actx.currentTime,at),o=actx.createOscillator(),g=actx.createGain(),D=v==9?.5:v==0?.22:v==2?.38:.3;o.type=v==1?'triangle':v==2?'sine':v==9?'sine':'triangle';o.frequency.setValueAtTime(f,T);if(v==0)o.frequency.exponentialRampToValueAtTime(f*.72,T+.1);if(v==9)o.frequency.exponentialRampToValueAtTime(f*.5,T+.22);
 g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(vol,T+(v==2?.03:.006));g.gain.exponentialRampToValueAtTime(.0001,T+D);o.connect(g).connect(actx.destination);o.start(T);o.stop(T+D+.05)}catch(e){}}
/* ---------- écran vivant ---------- */
function coLive(s,me){const box=$('#cosea');if(!box)return;const g=s.game,key=s.gid+g.r+me;
 if(!GV.co||GV.co.key!=key){const el=document.createElement('div');el.className='coin';el.innerHTML='<div class="cofs"></div><div class="coring"><span>🫀</span></div><b class="coj"></b><b class="cocd"></b><p class="coso"></p>';const M=me?cMine(g,me):[];
  GV.co={key,el,k:g.k,M,h:{...(g.hit[me]||{})},x:g.sx[me]||0,E:new Map(),pl:new Set(),c:LS.get('terra:lat',0)||0,raw:[],cb:0,sent:0}}
 const O=GV.co;box.appendChild(O.el);O.s=s;const now=()=>X.now(O.s)-O.s.game.T0,q=k=>O.el.querySelector(k);
 const push=f=>{if(me)gs({h:Object.entries(O.h).map(([j,v])=>[+j,v]),x:O.x,...(f?{f:1}:{})})};
 const tap=()=>{const g=O.s.game;if(g.st!='p'||!me)return;const t=now();if(t<-900||t>g.d+600)return;const raw=(j)=>t-g.N[j][0];let b=-1,bd=1e9;for(const j of O.M){if(O.h[j]!=null)continue;const d=Math.abs(raw(j)-O.c);if(d<bd){bd=d;b=j}}
  const R=q('.coring');R.classList.remove('hit');void R.offsetWidth;R.classList.add('hit');const J=q('.coj');
  if(b<0||bd>CB.W){O.x++;O.cb=0;J.className='coj go bad';J.textContent=GT('coJ0');coSnd(98,0,0,.05);return}
  const v=Math.round(raw(b)-O.c);O.h[b]=v;O.raw.push(raw(b));const x=g.N[b],a=Math.abs(v);coSnd(x[1]==9?110:cHz(x[2],CRT[g.r]),0,x[1]==9?9:O.M.length?voi(g,me):0,x[1]==9?.22:.11);
  /* retard du casque ou de l'écran : on apprend la médiane des écarts, sans bouton de réglage */if(O.raw.length>=6){const L=O.raw.slice(-15).sort((a,b)=>a-b),md=L[L.length>>1];O.c+=(Math.max(-60,Math.min(260,md))-O.c)*.25;LS.set('terra:lat',Math.round(O.c))}
  O.cb=a<=CB.O?O.cb+1:0;J.className='coj';void J.offsetWidth;J.className='coj go '+(a<=CB.P?'top':a<=CB.O?'ok':'lo');J.textContent=GT(a<=CB.P?'coJ3':a<=CB.O?'coJ2':v<0?'coJe':'coJl')+(O.cb>4?' ×'+O.cb:'');const e=O.E.get(b);if(e)e.classList.add('pop')};
 const voi=(g,n)=>g.vo.indexOf(n)%Math.min(3,g.vo.length);
 if(!O.run){O.run=1;const loop=()=>{const g=O.s.game;if(!O.el.isConnected||GV.co!==O||g.st!='p'||g.k!=O.k){O.run=0;return}const t=now(),fs=q('.cofs'),cd=q('.cocd'),ring=O.ry=.8;
   cd.textContent=t<-g.q*8?'':t<0?Math.ceil(-t/(g.q*2)):'';
   if(actx||!muted){for(let j=0;j<g.N.length;j++){const x=g.N[j],d=x[0]-t;if(d<-60||d>160||O.pl.has(j))continue;O.pl.add(j);const mine=O.M.includes(j);
     /* les autres s'entendent aussi : leur instrument s'éteint quand ils décrochent */let vol=.05;if(x[1]<9||x[1]>9){const W=g.vo.filter((n,i)=>x[1]>=10?i==x[1]-10:voi(g,n)==x[1]).filter(n=>n!=me);if(W.length){const r=W.map(n=>{const h=g.hit[n];if(!h)return 1;const P=cMine(g,n).filter(k=>g.N[k][0]<t-2500).slice(-5);return P.length?P.filter(k=>h[k]!=null).length/P.length:1});vol=.012+.055*Math.max(...r)}}
     if(!mine&&actx)coSnd(cHz(x[2],CRT[g.r]),actx.currentTime+d/1000,x[1]>9?2:x[1],vol)}
    /* basse et pulsation : le sol commun */const bt=Math.floor((t+160)/(g.q*2));if(bt!=O.bt&&bt>=-4&&bt<CB.B*4){O.bt=bt;const at=(bt*g.q*2-t)/1000;if(actx&&at>-.05){const ch=CG[g.r][((bt>>2)+4)%4];coSnd(bt<0?660:cHz(ch[0]-5,CRT[g.r]),actx.currentTime+at,bt<0?1:0,bt<0?.05:bt%2?.05:.09)}}}
   const pu=t>-4*g.q*2?1-((t/(g.q*2))%1+1)%1:0;q('.coring span').style.transform=`scale(${(1+.16*pu).toFixed(3)})`;
   for(const j of O.M){const x=g.N[j],d=x[0]-t+O.c*0;let e=O.E.get(j);if(d<-420||d>CB.LEAD){if(e&&d<-420){e.remove();O.E.delete(j)}continue}if(!e){e=document.createElement('span');e.className='cob '+(x[1]==9?'he':x[1]>9?'so':'');e.textContent=x[1]==9?'❤️':x[1]>9?'⭐':'';fs.appendChild(e);O.E.set(j,e)}
    if(!e.classList.contains('pop')){e.style.top=((ring-d/CB.LEAD*(ring+.06))*100).toFixed(2)+'%';if(d<-CB.W)e.classList.add('mi')}}
   const so=g.N.find(x=>x[1]>=10&&x[0]-t<g.q*6&&x[0]-t>-g.q*2);const sn=so?g.vo[so[1]-10]:null;if(sn!==O.sn){O.sn=sn;q('.coso').innerHTML=sn?`⭐ ${sn==me?GT('coSoM'):GT('coSo',{n:B(sn)})}`:''}
   const lit=g.N.filter(x=>Math.abs(x[0]-t)<110).map(x=>x[1]),ls=lit.join();if(ls!=O.ls){O.ls=ls;$$('[data-coc]').forEach(c=>{const i=+c.dataset.coc;c.classList.toggle('lit',lit.some(v=>v==9||v==i%Math.min(3,g.vo.length)||v==10+i))})}
   if(t-O.sent>2200&&t>0&&t<g.d){O.sent=t;push()}if(t>g.d+500&&!O.end){O.end=1;push(1)}
   requestAnimationFrame(loop)};requestAnimationFrame(loop)}
 if(!me)return;O.el.onpointerdown=e=>{e.preventDefault();tap()};GV.cotap=tap}
if(typeof document!='undefined')document.addEventListener('keydown',e=>{if(e.repeat||!(e.key==' '||e.key=='Enter')||typeof st=='undefined'||!st||st.phase!='game'||!st.game||st.game.id!='coe'||st.game.st!='p'||!GV.cotap||/TEXTAREA|INPUT/.test((document.activeElement||{}).tagName||''))return;e.preventDefault();GV.cotap()});
/* ---------- guide ---------- */
const cS=`<svg class="tub" viewBox="0 0 300 180"><circle cx="150" cy="138" r="26" fill="none" stroke="#ff8fa0" stroke-width="5"/></svg>`,cBb=(h,c)=>`<i class="cobt ${c||''}">${h||''}</i>`;
GAMES.coe.tut=[
 {k:'tu_co1',d:7,s:()=>cS+TU.mv(150,10,150,138,cBb(),.4,'o','--o:1.4s')+TU.e(195,138,'👆',1,'p')+TU.mv(150,10,150,138,cBb(),2.2,'o','--o:3.2s')+TU.e(85,138,TU.cd('✓'),1.4,'p')},
 {k:'tu_co2',d:7,s:()=>[0,1,2].map(i=>TU.e(60+90*i,140,TU.av(i,false))+TU.e(60+90*i,90,['🥁','🎹','🎺'][i],.4+.7*i,'p big')+TU.e(60+90*i,45,'🎵',.8+.7*i,'p')).join('')},
 {k:'tu_co3',d:7,s:()=>[0,1,2].map(i=>TU.e(60+90*i,140,TU.av(i,false))+TU.mv(60+90*i,20,60+90*i,85,'❤️',.4,'p big')).join('')+TU.e(150,40,'🫀',1.6,'p big')+TU.e(225,40,TU.cd('35 ms'),2.1,'p')},
 {k:'tu_co4',d:7,s:()=>TU.e(60,90,'📶',.2,'p big')+TU.e(150,90,'🎧',.8,'p big')+TU.e(240,90,'📱',1.4,'p big')+TU.e(150,140,TU.cd('✓'),2.2,'p')}];
if(typeof document!='undefined'){const c=document.createElement('style');c.id='coe-css';c.textContent=`
.cosea{position:relative;height:clamp(240px,100vh - 440px,460px);height:clamp(240px,100dvh - 440px,460px);border-radius:18px;overflow:hidden;background:radial-gradient(circle at 50% 80%,#ff8fa055,transparent 45%),linear-gradient(#2a7f9e,#175070)}[data-theme=dark] .cosea{background:radial-gradient(circle at 50% 80%,#ff5d7a44,transparent 45%),linear-gradient(#123a58,#0c2439)}
.coin{position:absolute;inset:0;touch-action:none;cursor:pointer;user-select:none;-webkit-user-select:none}.coring{position:absolute;left:50%;top:80%;width:92px;height:92px;margin:-46px 0 0 -46px;border-radius:50%;border:6px solid #ffb3bf;display:grid;place-items:center;font-size:38px}.coring.hit{animation:coh .22s}@keyframes coh{40%{transform:scale(.88);border-color:#fff;box-shadow:0 0 26px #ff8fa0}}.coring span{display:block}
.cob,.cobt{display:grid;place-items:center;border-radius:50%;font-style:normal}.cob{position:absolute;left:50%;width:54px;height:54px;margin:-27px 0 0 -27px;font-size:30px;pointer-events:none;background:radial-gradient(circle at 32% 28%,#fff,#9be7f5 35%,#3fb7d3);box-shadow:0 0 0 3px #ffffff66}.cob.he{width:78px;height:78px;margin:-39px 0 0 -39px;font-size:56px;background:none;box-shadow:none;filter:drop-shadow(0 0 10px #ff5d7a)}.cob.so{background:radial-gradient(circle at 32% 28%,#fff,#ffe28a 35%,#f2a92f)}.cob.mi{opacity:.25;filter:grayscale(1)}.cob.pop{animation:cop .28s ease-out both}@keyframes cop{to{transform:scale(1.9);opacity:0}}
.cobt{width:34px;height:34px;background:radial-gradient(circle at 32% 28%,#fff,#9be7f5 35%,#3fb7d3)}
.coj{position:absolute;inset-inline:0;top:52%;text-align:center;font:600 24px Fredoka,Nunito,Rubik,sans-serif;color:#fff;opacity:0;pointer-events:none;text-shadow:0 2px 8px #0008}.coj.go{animation:coj .6s ease-out}.coj.top{color:#ffe28a}.coj.bad{color:#ffb3bf}@keyframes coj{0%{opacity:1;transform:scale(1.25)}60%{opacity:1;transform:none}to{opacity:0;transform:translateY(-14px)}}
.cocd{position:absolute;inset-inline:0;top:22%;text-align:center;font:600 76px Fredoka,Nunito,Rubik,sans-serif;color:#fff;pointer-events:none;text-shadow:0 3px 12px #0006}.coso{position:absolute;inset-inline:8px;top:8px;margin:0;text-align:center;font-weight:800;color:#fff;pointer-events:none;text-shadow:0 1px 5px #000a}
.cor{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin-top:10px;font-weight:700;font-size:13.5px}.cor span{padding:4px 10px;border-radius:99px;background:var(--paper2);transition:transform .12s,box-shadow .12s;max-width:170px}.cor .me{outline:2px solid var(--gold,#e8a33a)}.cor .lit{transform:translateY(-3px);box-shadow:0 0 12px #ff8fa0}
.cobig{display:flex;justify-content:center;align-items:center;gap:10px;font:600 46px Fredoka,Nunito,Rubik,sans-serif}.cohe{animation:coq 1s infinite}@keyframes coq{20%{transform:scale(1.18)}40%{transform:none}}.cosy{font-weight:700;margin:8px 0}.cosy b{font:600 20px Fredoka,Nunito,Rubik,sans-serif}
.cols{display:grid;gap:6px;margin-top:12px}.cols>div{display:grid;grid-template-columns:auto minmax(0,1fr) 34% auto;align-items:center;gap:8px;text-align:start;font-weight:700}.cols span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cols i{height:10px;border-radius:9px;background:var(--paper2);overflow:hidden}.cols u{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#ff8fa0,#ff5d7a)}
@media(prefers-reduced-motion:reduce){.cohe,.coring.hit{animation:none}}@media(orientation:landscape) and (max-height:480px){.cosea{height:62vh}}
`;document.head.appendChild(c)}
})();
