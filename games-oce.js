/* =====================================================================
   🌊 L'OCÉAN PARTAGÉ — fiche (coopératif en temps réel, 2 à 8, ~6 min)
   Les écrans forment un cercle : une créature qui sort d'un écran entre sur le suivant. 3 couloirs, 2 barrières de corail
     par écran (entrée : un seul couloir ouvert ; sortie : un ou deux). LE SEL : personne ne voit le corail des autres, on se
     guide par la lanterne (elle s'éteint quand le corail bouge) ou à la voix.
   5 vagues de 44 s, 5 cœurs pour l'équipe (+1 entre deux vagues). Requin : à envoyer dans le corail. Tortue : compte double.
   Réseau : tout est jugé chez l'hôte (oStep, 10/s) avec 180 ms de grâce ; les écrans dessinent d'après l'heure de l'hôte.
     Temps relatifs à g.T0 : si l'hôte change ou s'endort, g.T0 est décalé et la partie reprend au même endroit.
   ===================================================================== */
(function(){
const W=window,GAMES=W.GAMES,GI18N=W.GI18N,GT=W.GT,X=W.GKit;if(!GAMES||!X)return;
const {gWait,gs,meN,DT,dl,GV,TU}=X;
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const TX={
"fr": {
"n_oce": "L'Océan partagé",
"d_oce": "Vos écrans n'en font qu'un : les créatures nagent de l'un à l'autre",
"r_oce": "Guidez les créatures entre les coraux, puis passez-les à l'écran suivant. Allume ta lanterne pour montrer le bon couloir à la personne d'avant. Les requins, eux, doivent finir dans le corail.",
"coop_oce": "Créatures sauvées",
"ocMe": "Toi",
"ocLa": "Lanterne, couloir",
"ocHi": "Touche un couloir : la créature y va",
"ocLook": "L'océan est entre leurs mains",
"ocH": "🏮 à gauche : montre ton couloir libre. 🏮 à droite : le couloir libre chez la personne suivante.",
"ocR": "Vague passée ! Créatures sauvées : {n}",
"ocR0": "Vague parfaite ! Créatures sauvées : {n}",
"ocL1": "Ensuite : requins 🦈 et tortues 🐢 (lentes, mais elles comptent double)",
"ocL2": "Ensuite : les dauphins 🐬 filent à toute vitesse",
"ocL3": "Ensuite : le corail se resserre",
"ocL4": "Dernière vague !",
"ocWin": "L'océan est sauf !",
"ocLost": "Plus de cœurs… L'océan vous attend pour une revanche.",
"ocTP": "Les passes les plus sûres",
"ocTK": "Terreur des requins ({v})",
"ocTB": "Le phare de l'équipe",
"ocTX": "Aime beaucoup le corail ({v})",
"tu_oc1": "Vos écrans se suivent en cercle : ce qui sort du tien arrive chez la personne suivante.",
"tu_oc2": "Touche un couloir libre pour y envoyer la créature et éviter le corail.",
"tu_oc3": "La personne d'avant ne voit pas tes coraux : allume ta lanterne dans le couloir libre.",
"tu_oc4": "Un requin ? Envoie-le dans le corail ! Chaque erreur coûte un cœur à toute l'équipe.",
"lg_oceP": "{a} : l'Océan traversé sans un seul cœur manquant"
},
"en": {
"n_oce": "The Shared Ocean",
"d_oce": "Your screens become one: creatures swim from one to the next",
"r_oce": "Steer the creatures past the coral, then pass them to the next screen. Light your lantern to show the person before you which lane is clear. Sharks, though, must crash into the coral.",
"coop_oce": "Creatures saved",
"ocMe": "You",
"ocLa": "Lantern, lane",
"ocHi": "Tap a lane: the creature goes there",
"ocLook": "The ocean is in their hands",
"ocH": "🏮 on the left: show your clear lane. 🏮 on the right: the next person's clear lane.",
"ocR": "Wave cleared! Creatures saved: {n}",
"ocR0": "Perfect wave! Creatures saved: {n}",
"ocL1": "Next: sharks 🦈 and turtles 🐢 (slow, but worth double)",
"ocL2": "Next: dolphins 🐬 race through at full speed",
"ocL3": "Next: the coral closes in",
"ocL4": "Final wave!",
"ocWin": "The ocean is safe!",
"ocLost": "Out of hearts… The ocean is waiting for a rematch.",
"ocTP": "The safest passes",
"ocTK": "Terror of sharks ({v})",
"ocTB": "The team's lighthouse",
"ocTX": "Really loves coral ({v})",
"tu_oc1": "Your screens form a ring: what leaves yours arrives on the next person's.",
"tu_oc2": "Tap a clear lane to send the creature there and dodge the coral.",
"tu_oc3": "The person before you can't see your coral: light your lantern in the clear lane.",
"tu_oc4": "A shark? Send it into the coral! Each mistake costs the whole team a heart.",
"lg_oceP": "{a}: crossed the Ocean with every heart intact"
},
"es": {
"n_oce": "El Océano Compartido",
"d_oce": "Vuestras pantallas son una sola: las criaturas nadan de una a otra",
"r_oce": "Guiad a las criaturas entre los corales y pasadlas a la pantalla siguiente. Enciende tu farol para mostrar el carril libre a quien va antes. Los tiburones, en cambio, deben acabar en el coral.",
"coop_oce": "Criaturas salvadas",
"ocMe": "Tú",
"ocLa": "Farol, carril",
"ocHi": "Toca un carril: la criatura va ahí",
"ocLook": "El océano está en sus manos",
"ocH": "🏮 a la izquierda: muestra tu carril libre. 🏮 a la derecha: el carril libre de quien sigue.",
"ocR": "¡Ola superada! Criaturas salvadas: {n}",
"ocR0": "¡Ola perfecta! Criaturas salvadas: {n}",
"ocL1": "Ahora: tiburones 🦈 y tortugas 🐢 (lentas, pero valen doble)",
"ocL2": "Ahora: los delfines 🐬 pasan a toda velocidad",
"ocL3": "Ahora: el coral se estrecha",
"ocL4": "¡Última ola!",
"ocWin": "¡El océano está a salvo!",
"ocLost": "Sin corazones… El océano espera la revancha.",
"ocTP": "Los pases más seguros",
"ocTK": "Terror de los tiburones ({v})",
"ocTB": "El faro del equipo",
"ocTX": "Adora el coral ({v})",
"tu_oc1": "Vuestras pantallas forman un círculo: lo que sale de la tuya llega a la siguiente.",
"tu_oc2": "Toca un carril libre para enviar ahí a la criatura y esquivar el coral.",
"tu_oc3": "Quien va antes no ve tus corales: enciende tu farol en el carril libre.",
"tu_oc4": "¿Un tiburón? ¡Mándalo contra el coral! Cada error le cuesta un corazón al equipo.",
"lg_oceP": "{a}: el Océano cruzado con todos los corazones"
},
"it": {
"n_oce": "L'Oceano Condiviso",
"d_oce": "I vostri schermi diventano uno solo: le creature nuotano dall'uno all'altro",
"r_oce": "Guidate le creature tra i coralli, poi passatele allo schermo successivo. Accendi la lanterna per mostrare la corsia libera a chi viene prima. Gli squali, invece, devono finire nel corallo.",
"coop_oce": "Creature salvate",
"ocMe": "Tu",
"ocLa": "Lanterna, corsia",
"ocHi": "Tocca una corsia: la creatura ci va",
"ocLook": "L'oceano è nelle loro mani",
"ocH": "🏮 a sinistra: mostra la tua corsia libera. 🏮 a destra: la corsia libera di chi segue.",
"ocR": "Ondata superata! Creature salvate: {n}",
"ocR0": "Ondata perfetta! Creature salvate: {n}",
"ocL1": "Adesso: squali 🦈 e tartarughe 🐢 (lente, ma valgono doppio)",
"ocL2": "Adesso: i delfini 🐬 sfrecciano a tutta velocità",
"ocL3": "Adesso: il corallo si stringe",
"ocL4": "Ultima ondata!",
"ocWin": "L'oceano è salvo!",
"ocLost": "Cuori finiti… L'oceano aspetta la rivincita.",
"ocTP": "I passaggi più sicuri",
"ocTK": "Terrore degli squali ({v})",
"ocTB": "Il faro della squadra",
"ocTX": "Adora il corallo ({v})",
"tu_oc1": "I vostri schermi formano un cerchio: ciò che esce dal tuo arriva al successivo.",
"tu_oc2": "Tocca una corsia libera per mandarci la creatura ed evitare il corallo.",
"tu_oc3": "Chi viene prima non vede i tuoi coralli: accendi la lanterna nella corsia libera.",
"tu_oc4": "Uno squalo? Mandalo nel corallo! Ogni errore costa un cuore a tutta la squadra.",
"lg_oceP": "{a}: l'Oceano attraversato con tutti i cuori"
},
"de": {
"n_oce": "Der geteilte Ozean",
"d_oce": "Eure Bildschirme werden eins: Die Tiere schwimmen von einem zum nächsten",
"r_oce": "Lenkt die Tiere an den Korallen vorbei und gebt sie an den nächsten Bildschirm weiter. Zünde deine Laterne an, um der Person vor dir die freie Bahn zu zeigen. Haie dagegen müssen in die Korallen.",
"coop_oce": "Gerettete Tiere",
"ocMe": "Du",
"ocLa": "Laterne, Bahn",
"ocHi": "Tippe auf eine Bahn: Das Tier schwimmt hin",
"ocLook": "Der Ozean liegt in ihren Händen",
"ocH": "🏮 links: Zeig deine freie Bahn. 🏮 rechts: die freie Bahn der nächsten Person.",
"ocR": "Welle geschafft! Gerettete Tiere: {n}",
"ocR0": "Perfekte Welle! Gerettete Tiere: {n}",
"ocL1": "Jetzt: Haie 🦈 und Schildkröten 🐢 (langsam, zählen aber doppelt)",
"ocL2": "Jetzt: Delfine 🐬 flitzen mit Volldampf durch",
"ocL3": "Jetzt: Die Korallen rücken zusammen",
"ocL4": "Letzte Welle!",
"ocWin": "Der Ozean ist gerettet!",
"ocLost": "Keine Herzen mehr … Der Ozean wartet auf eine Revanche.",
"ocTP": "Die sichersten Pässe",
"ocTK": "Schrecken der Haie ({v})",
"ocTB": "Der Leuchtturm des Teams",
"ocTX": "Liebt Korallen sehr ({v})",
"tu_oc1": "Eure Bildschirme bilden einen Kreis: Was deinen verlässt, kommt beim nächsten an.",
"tu_oc2": "Tippe auf eine freie Bahn, um das Tier an den Korallen vorbeizulenken.",
"tu_oc3": "Die Person vor dir sieht deine Korallen nicht: Zünde deine Laterne auf der freien Bahn an.",
"tu_oc4": "Ein Hai? Ab in die Korallen mit ihm! Jeder Fehler kostet das Team ein Herz.",
"lg_oceP": "{a}: den Ozean mit allen Herzen überquert"
},
"ru": {
"n_oce": "Общий океан",
"d_oce": "Ваши экраны — единое море: существа плывут с одного на другой",
"r_oce": "Проводите существ мимо кораллов и передавайте на следующий экран. Зажги фонарь, чтобы показать предыдущему свободную дорожку. А вот акул надо направлять прямо в кораллы.",
"coop_oce": "Спасённые существа",
"ocMe": "Ты",
"ocLa": "Фонарь, дорожка",
"ocHi": "Коснись дорожки — существо поплывёт туда",
"ocLook": "Океан в их руках",
"ocH": "🏮 слева: покажи свою свободную дорожку. 🏮 справа: свободная дорожка следующего.",
"ocR": "Волна пройдена! Спасено существ: {n}",
"ocR0": "Идеальная волна! Спасено существ: {n}",
"ocL1": "Дальше: акулы 🦈 и черепахи 🐢 (медленные, но считаются за двух)",
"ocL2": "Дальше: дельфины 🐬 несутся на полной скорости",
"ocL3": "Дальше: кораллы смыкаются",
"ocL4": "Последняя волна!",
"ocWin": "Океан спасён!",
"ocLost": "Сердца кончились… Океан ждёт реванша.",
"ocTP": "Самые надёжные передачи",
"ocTK": "Гроза акул ({v})",
"ocTB": "Маяк команды",
"ocTX": "Очень любит кораллы ({v})",
"tu_oc1": "Экраны соединены в круг: что ушло с твоего, приплывёт к следующему.",
"tu_oc2": "Коснись свободной дорожки, чтобы существо обошло коралл.",
"tu_oc3": "Предыдущий не видит твоих кораллов: зажги фонарь на свободной дорожке.",
"tu_oc4": "Акула? Направь её в коралл! Каждая ошибка стоит команде сердца.",
"lg_oceP": "{a}: Океан пройден, все сердца целы"
},
"zh": {
"n_oce": "共享海洋",
"d_oce": "大家的屏幕连成一片海：生物会从一个屏幕游到下一个",
"r_oce": "引导生物避开珊瑚，再送到下一个屏幕。点亮灯笼，告诉前一位哪条通道是通的。至于鲨鱼，要让它撞上珊瑚。",
"coop_oce": "获救的生物",
"ocMe": "你",
"ocLa": "灯笼，通道",
"ocHi": "点一条通道，生物就会游过去",
"ocLook": "海洋就交给大家了",
"ocH": "左边的🏮：标出你的空通道。右边的🏮：下一位的空通道。",
"ocR": "这一波过关！获救生物：{n}",
"ocR0": "完美的一波！获救生物：{n}",
"ocL1": "接下来：鲨鱼🦈和海龟🐢（很慢，但算两只）",
"ocL2": "接下来：海豚🐬全速冲刺",
"ocL3": "接下来：珊瑚越来越密",
"ocL4": "最后一波！",
"ocWin": "海洋安全了！",
"ocLost": "爱心用完了……海洋等着你们再来一局。",
"ocTP": "传递最稳",
"ocTK": "鲨鱼克星（{v}）",
"ocTB": "团队的灯塔",
"ocTX": "特别喜欢珊瑚（{v}）",
"tu_oc1": "大家的屏幕围成一圈：离开你屏幕的，会来到下一位那里。",
"tu_oc2": "点一条空通道，让生物避开珊瑚。",
"tu_oc3": "前一位看不到你的珊瑚：在空通道点亮灯笼。",
"tu_oc4": "鲨鱼？让它撞珊瑚！每次失误，全队扣一颗心。",
"lg_oceP": "{a}：满心通关共享海洋"
},
"he": {
"n_oce": "האוקיינוס המשותף",
"d_oce": "המסכים שלכם הופכים לאחד: היצורים שוחים ממסך למסך",
"r_oce": "מובילים את היצורים בין האלמוגים ומעבירים למסך הבא. מדליקים פנס כדי להראות למי שלפניכם איזה מסלול פנוי. את הכרישים, לעומת זאת, שולחים ישר לאלמוג.",
"coop_oce": "יצורים שניצלו",
"ocMe": "המסך שלך",
"ocLa": "פנס, מסלול",
"ocHi": "נוגעים במסלול והיצור עובר אליו",
"ocLook": "האוקיינוס בידיים שלהם",
"ocH": "🏮 משמאל: המסלול הפנוי שלך. 🏮 מימין: המסלול הפנוי אצל הבא בתור.",
"ocR": "הגל עבר! יצורים שניצלו: {n}",
"ocR0": "גל מושלם! יצורים שניצלו: {n}",
"ocL1": "עכשיו: כרישים 🦈 וצבים 🐢 (איטיים, אבל נספרים כפול)",
"ocL2": "עכשיו: דולפינים 🐬 שועטים במלוא המהירות",
"ocL3": "עכשיו: האלמוגים מצטופפים",
"ocL4": "גל אחרון!",
"ocWin": "האוקיינוס ניצל!",
"ocLost": "נגמרו הלבבות… האוקיינוס מחכה לסיבוב נוסף.",
"ocTP": "המסירות הכי בטוחות",
"ocTK": "אימת הכרישים ({v})",
"ocTB": "המגדלור של הקבוצה",
"ocTX": "ממש אוהבים אלמוגים ({v})",
"tu_oc1": "המסכים מחוברים במעגל: מה שיוצא מהמסך שלך מגיע לבא בתור.",
"tu_oc2": "נוגעים במסלול פנוי כדי שהיצור יתחמק מהאלמוג.",
"tu_oc3": "מי שלפניכם לא רואה את האלמוגים שלכם: מדליקים פנס במסלול הפנוי.",
"tu_oc4": "כריש? שולחים אותו לאלמוג! כל טעות עולה לכל הקבוצה לב.",
"lg_oceP": "{a}: חציית האוקיינוס עם כל הלבבות"
},
"pt": {
"n_oce": "O Oceano Partilhado",
"d_oce": "As telas viram uma só: as criaturas nadam de uma para outra",
"r_oce": "Guiem as criaturas entre os corais e passem para a tela seguinte. Acenda sua lanterna para mostrar o corredor livre a quem vem antes. Já os tubarões devem bater no coral.",
"coop_oce": "Criaturas salvas",
"ocMe": "Você",
"ocLa": "Lanterna, corredor",
"ocHi": "Toque num corredor: a criatura vai para lá",
"ocLook": "O oceano está nas mãos deles",
"ocH": "🏮 à esquerda: mostre seu corredor livre. 🏮 à direita: o corredor livre de quem vem depois.",
"ocR": "Onda vencida! Criaturas salvas: {n}",
"ocR0": "Onda perfeita! Criaturas salvas: {n}",
"ocL1": "Agora: tubarões 🦈 e tartarugas 🐢 (lentas, mas valem o dobro)",
"ocL2": "Agora: os golfinhos 🐬 passam a toda velocidade",
"ocL3": "Agora: o coral se fecha",
"ocL4": "Última onda!",
"ocWin": "O oceano está a salvo!",
"ocLost": "Acabaram os corações… O oceano espera a revanche.",
"ocTP": "Os passes mais seguros",
"ocTK": "Terror dos tubarões ({v})",
"ocTB": "O farol da equipe",
"ocTX": "Adora um coral ({v})",
"tu_oc1": "As telas formam um círculo: o que sai da sua chega na seguinte.",
"tu_oc2": "Toque num corredor livre para mandar a criatura e desviar do coral.",
"tu_oc3": "Quem vem antes não vê seus corais: acenda a lanterna no corredor livre.",
"tu_oc4": "Um tubarão? Mande-o para o coral! Cada erro custa um coração à equipe.",
"lg_oceP": "{a}: o Oceano atravessado com todos os corações"
}
};
for(const l in TX)if(GI18N[l])Object.assign(GI18N[l].ui,TX[l]);
/* ---------- règles (pures : t = ms depuis g.T0) ---------- */
const OC={N:5,LV:[44,44,44,44,44],L:n=>3+n,/* cœurs de l'équipe */G:[.14,.66],/* abscisses des deux barrières */GR:180,/* délai de grâce réseau */
 T:[9000,8200,7500,6900,6300],/* traversée d'un écran */P:[13000,12000,11000,10000,9000],/* les coraux bougent */W:3200,/* annoncés avant */
 D:[.9,1.3,1.6,1.85,2.1],/* créatures visées par écran */K:{p:['🐠','🐟','🐡','🦐'],t:['🐢'],d:['🐬'],s:['🦈']}};
const oR=n=>Math.floor(Math.random()*n);
/* barrières d'une personne : entrée = 1 seul couloir ouvert (la lanterne sert à ça), sortie = 2 ouverts sur 3 ; bit = couloir fermé */
const oMask=(lv,old)=>{let a,b,i=0;do{a=7^(1<<oR(3));b=lv>2&&Math.random()<.45?7^(1<<oR(3)):1<<oR(3)}while(old&&a==old[0]&&i++<9);return[a,b]};
const oNew=(ring,lv)=>{const g={rg:ring.slice(),f:[],id:0,gt:{},la:{},nx:600,ev:[]};ring.forEach((n,i)=>g.gt[n]={m:oMask(lv),n:null,at:OC.P[lv]+i*900});return g};
const oNext=(o,on,n)=>{const R=o.rg,i=R.indexOf(n);for(let k=1;k<=R.length;k++){const x=R[(i+k)%R.length];if(on.includes(x)&&x!=n)return x}return n};
const oD=(f,lv)=>OC.T[lv]*(f.c=='t'?1.45:f.c=='d'?.72:1);
function oSpawn(o,on,lv,t){const L=on.filter(n=>o.f.filter(f=>f.s==n).length<3);if(!L.length)return;const n=L[oR(L.length)],r=Math.random(),c=lv>0&&r<.16&&o.f.filter(f=>f.c=='s').length<1+(on.length>4)?'s':lv>1&&r<.28?'d':r<.42&&lv>0?'t':'p';
 /* arrive toujours dans le couloir ouvert : la première barrière ne punit jamais le hasard */const open=[0,1,2].find(l=>!(o.gt[n].m[0]>>l&1));
 o.f.push({i:++o.id,c,e:OC.K[c][oR(OC.K[c].length)],s:n,t,l:open,h:on.length>3?3:2,g:0})}
/* avance jusqu'à t ; rend true si quelque chose a changé. S = {on, lv, win(f,n), lose(f,n), pass(f,n), kill(f,n)} */
function oStep(o,t,S){let ch=false;const{on,lv}=S;
 for(const n of o.rg){const G=o.gt[n];if(!G)continue;if(!G.n&&t>=G.at-OC.W){G.n=oMask(lv,G.m);ch=true}if(t>=G.at+OC.GR){G.o=[G.m,G.at];G.m=G.n;G.n=null;G.at+=OC.P[lv];delete o.la[n];ch=true}}
 for(const f of[...o.f]){if(!on.includes(f.s)){f.s=oNext(o,on,f.s);f.t=t;f.g=0;ch=true}
  const D=oD(f,lv);let go=true;while(go){go=false;const G=o.gt[f.s];if(f.g<2){const tc=f.t+D*OC.G[f.g];if(t>=tc+OC.GR){const m=G.o&&tc<G.o[1]?G.o[0]:G.n&&tc>=G.at?G.n:G.m;const hit=m[f.g]>>f.l&1;f.g++;ch=true;if(hit){o.f.splice(o.f.indexOf(f),1);f.c=='s'?S.kill(f,f.s):S.lose(f,f.s);o.ev.push([o.ek=(o.ek||0)+1,f.c=='s'?'k':'x',f.s,f.e,f.l,OC.G[f.g-1]]);break}go=true}}
   else if(t>=f.t+D){ch=true;S.pass(f,f.s);if(--f.h<=0){o.f.splice(o.f.indexOf(f),1);f.c=='s'?S.lose(f,f.s):S.win(f,f.s);o.ev.push([o.ek=(o.ek||0)+1,f.c=='s'?'b':'w',f.s,f.e,f.l,1]);break}f.s=oNext(o,on,f.s);f.t+=D;f.g=0;go=true}}}
 o.ev=o.ev.slice(-4);
 const want=Math.max(1,Math.round(OC.D[lv]*on.length));if(t>=o.nx&&t<S.end){if(o.f.length<want){oSpawn(o,on,lv,t);ch=true}o.nx=t+Math.max(500,OC.T[lv]*.36/Math.sqrt(on.length))}
 return ch}
/* ---------- partie ---------- */
const ocOn=s=>{const L=X.gWt(s);return L.length>1?L:s.order};
GAMES.oce={icon:'🌊',min:2,max:8,dur:6,tags:['coop'],core:{OC,oNew,oStep,oNext,oD},
 init(s){const g=s.game;g.n=OC.N;g.r=0;g.lm=OC.L(s.order.length);g.li=g.lm;g.ok=0;g.al=0;g.sk=0;g.x={};g.rr=s.order.slice();for(let i=g.rr.length-1;i>0;i--){const j=oR(i+1);[g.rr[i],g.rr[j]]=[g.rr[j],g.rr[i]]}s.order.forEach(n=>g.x[n]={p:0,x:0,k:0,b:0});this.go(s)},
 go(s){const g=s.game;g.o=oNew(g.rr.filter(n=>s.order.includes(n)),g.r);g.lo=0;g.lw=0;gWait(g,OC.LV[g.r],'p');g.sec=OC.LV[g.r];g.T0=Date.now()+(g.r?1500:3500);g.lt=Date.now();g.dl=g.T0+OC.LV[g.r]*1000},
 act(s,from,a){const g=s.game;if(g.st!='p'||!g.o.rg.includes(from))return false;
  if(a.f!=null){const f=g.o.f.find(f=>f.i===a.f&&f.s==from),l=a.l|0;if(!f||l<0||l>2||f.l==l)return false;f.l=l;return true}
  if(a.b!=null){const l=a.b|0;if(l<0||l>2)return false;if(g.o.la[from]===l)return false;g.o.la[from]=l;g.x[from]&&g.x[from].b++;return true}return false},
 tick(s){const g=s.game;if(g.st!='p'||g.over)return false;const now=Date.now(),gap=now-g.lt;g.lt=now;/* l'hôte a changé ou dormi : on reprend où on en était */if(gap>1500){g.T0+=gap;g.dl+=gap;return true}
  const t=now-g.T0;if(t<0)return false;const X_=n=>g.x[n]||{},me=this;
  return oStep(g.o,t,{on:ocOn(s).filter(n=>g.o.rg.includes(n)),lv:g.r,end:OC.LV[g.r]*1000-2500,
   win(f,n){const v=f.c=='t'?2:1;g.ok+=v;g.lw+=v;g.al+=v},lose(f,n){g.li--;g.lo++;if(f.c!='s')g.al+=f.c=='t'?2:1;X_(n).x++;if(g.li<=0&&g.dl>now)g.dl=now+900},
   pass(f,n){X_(n).p++;if(f.c!='s')g.sc[n]=(g.sc[n]||0)+1},kill(f,n){g.sk++;X_(n).k++}})},
 next(s){const g=s.game;if(g.st=='p'){/* vague finie : celles qui nagent encore sont sauvées */if(g.li>0)g.o.f.forEach(f=>{if(f.c!='s'){const v=f.c=='t'?2:1;g.ok+=v;g.lw+=v;g.al+=v}});if(g.li<=0||g.r>=g.n-1){g.lost=g.li<=0;g.over=1;return}g.o.f=[];gWait(g,9,'r',1);return}
  g.r++;g.li=Math.min(g.lm,g.li+1);this.go(s)},
 fin(s){const g=s.game;return{pts:g.sc,coop:{v:g.ok,max:Math.max(g.al,1)}}},lost:s=>!!s.game.lost,
 log(s){const g=s.game;return g.lost||g.li<g.lm?[]:[{k:'oceP',n:s.order.slice()}]},
 view(s){const g=s.game,m=meN(),pl=g.o.rg.includes(m),w=pl?m:g.o.rg[0],nx=oNext(g.o,ocOn(s),w);
  const hearts=`<span class="och" aria-label="${g.li} / ${g.lm}">${g.lm>6?`❤️ <b>${g.li}</b>`:Array.from({length:g.lm},(_,i)=>`<i class="${i<g.li?'':'off'}">❤️</i>`).join('')}</span><span class="ocs">✅ <b>${g.ok}</b></span>`;
  if(g.st=='r')return{html:`<div class="card c"><div class="oct">${hearts}</div><div class="gbig ga gfloat">${g.lo?'🌊':'🌟'}</div><p class="gq ga">${GT(g.lo?'ocR':'ocR0',{n:g.lw})}</p><p class="gsub ga" ${dl(2)}>${GT('ocL'+Math.min(4,g.r+1))}</p></div>`};
  const lane=(l,side)=>side?`<button class="ocl ${g.o.la[w]===l?'on':''}" data-ocb="${l}" ${pl?'':'disabled'} aria-label="${esc(GT('ocLa'))} ${l+1}">🏮</button>`:`<span class="ocl ${g.o.la[nx]===l?'on':''}">🏮</span>`;
  return{html:`<div class="card c ocw"><div class="oct">${hearts}</div><div class="ocg" dir="ltr"><div class="occ">${[0,1,2].map(l=>lane(l,1)).join('')}</div><div class="ocsea" id="ocsea" data-gan></div><div class="occ r">${[0,1,2].map(l=>lane(l,0)).join('')}</div></div>
   <div class="ocf" dir="ltr"><span>${pl?GT('ocMe'):B(w)}</span><span>${B(nx)} ➜</span></div>
   <div class="ocr" dir="ltr">${g.o.rg.filter(n=>s.order.includes(n)).map(n=>`<span class="${n==m?'me':''}" data-rxp="${esc(n)}">${DT(n)}${esc(n)} <b data-occ="${esc(n)}"></b></span>`).join('<i>›</i>')}</div>${g.r?'':`<p class="gsub">${GT('ocH')}</p>`}</div>`,mine:pl,hint:GT(pl?'ocHi':'ocLook'),
   bind(){$$('[data-ocb]').forEach(b=>b.onclick=()=>{$$('[data-ocb]').forEach(x=>x.classList.toggle('on',x==b));gs({b:+b.dataset.ocb})});ocLive(s,w,pl)}}},
 endView(s){const g=s.game,T=[['P','🤝',n=>g.x[n].p-2*g.x[n].x],['K','🦈',n=>g.x[n].k],['B','🏮',n=>g.x[n].b],['X','🪸',n=>g.x[n].x]],U=new Set(),A=[];T.forEach(([k,ic,f])=>{const L=s.order.filter(n=>g.x[n]&&!U.has(n)&&f(n)>0).sort((a,b)=>f(b)-f(a));if(L.length&&(L.length<2||f(L[0])>f(L[1]))){U.add(L[0]);A.push([k,ic,L[0]])}});
  return `<p class="ocbig ga"><b>${g.ok}</b> <small dir="ltr">/ ${Math.max(g.al,g.ok)}</small></p><p class="gsub">${GT(g.lost?'ocLost':'ocWin')}</p>${A.length?`<div class="oca">${A.map(([k,ic,n],i)=>`<div class="ga" ${dl(i+1,.3)}><i>${ic}</i><span><b>${B(n)}</b><small>${GT('ocT'+k,{v:k=='K'?g.x[n].k:g.x[n].x})}</small></span></div>`).join('')}</div>`:''}`}};
/* horloge de l'hôte vue d'ici : on garde le plus petit décalage (= le message le moins retardé) */
const OCK={};const ocNow=s=>{if(typeof isHost!='undefined'&&isHost)return Date.now();const k=s.gid+s.host;if(OCK.k!=k){OCK.k=k;OCK.o=1e15}if(OCK.v!=s.v){OCK.v=s.v;const o=(typeof RCV!='undefined'&&RCV||Date.now())-s.updatedAt;if(o<OCK.o)OCK.o=o}return Date.now()-OCK.o};
X.now=ocNow;/* partagé avec Le Cœur de l'océan */
/* écran vivant : un seul jeu d'éléments, repris d'un rendu à l'autre (les créatures glissent sans saut) */
function ocLive(s,w,pl){const box=$('#ocsea');if(!box)return;const key=s.gid+s.game.r+w;if(!GV.oc||GV.oc.key!=key){const el=document.createElement('div');el.className='ocin';el.innerHTML='<i class="ocln" style="top:33.33%"></i><i class="ocln" style="top:66.66%"></i><div class="ocgs"></div><div class="ocfs"></div><b class="occd"></b>';GV.oc={key,el,F:new Map(),ev:(s.game.o.ev.slice(-1)[0]||[0])[0],lo:{}}}
 const O=GV.oc;box.appendChild(O.el);O.s=s;O.w=w;const tk=ocNow;
 const px=f=>Math.max(0,(tk(O.s)-O.s.game.T0-f.t)/oD(f,O.s.game.r));
 if(!O.run){O.run=1;const fs=O.el.querySelector('.ocfs'),gsE=O.el.querySelector('.ocgs'),cd=O.el.querySelector('.occd');const loop=()=>{if(!O.el.isConnected||GV.oc!==O){O.run=0;return}const g=O.s.game;if(g.st!='p'){O.run=0;return}const t=tk(O.s)-g.T0,G=g.o.gt[O.w];
   cd.textContent=t<0?Math.ceil(-t/1000):'';
   const sg=JSON.stringify([G.m,G.n]);if(O.sg!==sg){O.sg=sg;gsE.innerHTML=OC.G.map((x,i)=>[0,1,2].map(l=>{const c=G.m[i]>>l&1,n=G.n?G.n[i]>>l&1:c;return c||n?`<i class="occo ${c&&n?'':c?'go':'co'}" style="left:${x*100}%;top:${l*33.33}%">🪸</i>`:''}).join('')).join('')}
   const L=g.o.f.filter(f=>f.s==O.w),ids=new Set(L.map(f=>f.i));O.F.forEach((e,i)=>{if(!ids.has(i)){e.remove();O.F.delete(i)}});
   L.forEach(f=>{let e=O.F.get(f.i);if(!e){e=document.createElement('span');e.className='ocfi c-'+f.c;e.innerHTML=`<em>${f.e}</em>${f.c=='s'?'':`<small>${f.h>1?'':'🏁'}</small>`}`;fs.appendChild(e);O.F.set(f.i,e)}const l=O.lo[f.i]&&O.lo[f.i][1]>Date.now()?O.lo[f.i][0]:f.l;e.style.left=(px(f)*100).toFixed(2)+'%';e.style.top=(l*33.33+16.66).toFixed(2)+'%'});
   g.o.ev.forEach(v=>{if(v[0]<=O.ev)return;O.ev=v[0];const me=v[2]==O.w,bad=v[1]=='x'||v[1]=='b';if(me){const p=document.createElement('span');p.className='ocpo '+(bad?'bad':'good');p.style.left=Math.min(94,v[5]*100)+'%';p.style.top=(v[4]*33.33+16.66)+'%';p.textContent=v[1]=='x'?'💥':v[1]=='b'?'💔':v[1]=='k'?'🦈💫':'✅';fs.appendChild(p);setTimeout(()=>p.remove(),900)}
    try{if(v[1]=='w')ftone([[659,0,.07],[880,.07,.12]]);else if(bad)ftone([[180,0,.14],[130,.1,.2]]);else ftone([[392,0,.06],[523,.06,.1]])}catch(e){}});
   const C={};g.o.f.forEach(f=>(C[f.s]=C[f.s]||[]).push(f.e));const cs=JSON.stringify(C);if(O.cs!==cs||!O.cd0||!O.cd0.isConnected){O.cs=cs;$$('[data-occ]').forEach(b=>{O.cd0=b;b.textContent=(C[b.dataset.occ]||[]).join('')})}
   requestAnimationFrame(loop)};requestAnimationFrame(loop)}
 if(!pl)return;
 /* une seule règle : toucher un couloir → la créature la plus proche du doigt y va (et elle suit le doigt) */
 O.el.onpointerdown=e=>{e.preventDefault();const g=O.s.game,r=O.el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,L=g.o.f.filter(f=>f.s==O.w&&px(f)<1.02).sort((a,b)=>Math.abs(px(a)-x)-Math.abs(px(b)-x));const f=L[0];if(!f)return;const id=f.i;
  const mv=e=>{const g=O.s.game,f=g.o.f.find(f=>f.i==id&&f.s==O.w);if(!f)return;const l=Math.max(0,Math.min(2,Math.floor((e.clientY-r.top)/r.height*3))),c=O.lo[id]&&O.lo[id][1]>Date.now()?O.lo[id][0]:f.l;if(l==c)return;O.lo[id]=[l,Date.now()+700];gs({f:id,l});const E=O.F.get(id);E&&E.classList.add('hit');setTimeout(()=>E&&E.classList.remove('hit'),200)};
  mv(e);try{O.el.setPointerCapture(e.pointerId)}catch(_){}O.el.onpointermove=mv;O.el.onpointerup=O.el.onpointercancel=()=>{O.el.onpointermove=null}}}
/* moteur : 10 fois par seconde, chez l'hôte seulement */
if(typeof setInterval!='undefined'&&typeof document!='undefined')setInterval(()=>{try{if(isHost&&st&&st.phase=='game'&&st.game&&st.game.id=='oce'&&GAMES.oce.tick(st))bump()}catch(e){console.warn(e)}},100);
/* ---------- guide ---------- */
const oS=(a,b)=>`<svg class="tub" viewBox="0 0 300 180"><rect x="10" y="30" width="130" height="120" rx="14" fill="#2a8fae" fill-opacity=".35"/><rect x="160" y="30" width="130" height="120" rx="14" fill="#2a8fae" fill-opacity=".35"/><path d="M14 70H136M14 110H136M164 70H286M164 110H286" stroke="#fff" stroke-opacity=".35" stroke-dasharray="3 5"/></svg>`+TU.e(75,16,TU.av(0,false))+TU.e(225,16,TU.av(1,false)),oF=e=>`<em class="ocm">${e}</em>`;
GAMES.oce.tut=[
 {k:'tu_oc1',d:7,s:()=>oS()+TU.mv(20,50,140,50,oF('🐠'),.4,'o','--o:2.2s')+TU.mv(170,50,280,50,oF('🐠'),2.4,'','--op0:0')},
 {k:'tu_oc2',d:7,s:()=>oS()+TU.e(95,50,'🪸',0)+TU.e(95,130,'🪸',0)+TU.mv(40,50,40,90,oF('🐠'),.8,'o','--o:2s')+TU.mv(40,90,125,90,oF('🐠'),2,'','--op0:0')+TU.e(40,120,'👆',.6,'p')},
 {k:'tu_oc3',d:7,s:()=>oS()+TU.e(195,50,'🪸',0)+TU.e(195,90,'🪸',0)+TU.e(150,130,'🏮',.8,'p big')+TU.mv(40,50,120,130,oF('🐠'),1.7,'o','--o:2.8s')+TU.mv(170,130,270,130,oF('🐠'),2.9,'','--op0:0')},
 {k:'tu_oc4',d:7,s:()=>oS()+TU.e(250,50,'🪸',0)+TU.mv(175,90,245,50,oF('🦈'),.5,'o','--o:2.2s')+TU.e(250,50,'💫',2.2,'p big')+TU.e(75,90,'❤️❤️❤️❤️❤️',.4,'p')}];
if(typeof document!='undefined'){const c=document.createElement('style');c.id='oce-css';c.textContent=`
.oct{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px;font-size:17px}.och i{font-style:normal;transition:.3s}.och .off{filter:grayscale(1);opacity:.3}.ocs b,.och b{font:600 20px Fredoka,Nunito,Rubik,sans-serif}
.ocg{display:grid;grid-template-columns:48px minmax(0,1fr) 34px;gap:6px;height:clamp(220px,100vh - 480px,420px);height:clamp(220px,100dvh - 480px,420px)}.occ{display:grid;grid-template-rows:repeat(3,1fr);gap:6px}
.gw .ocl{display:grid;place-items:center;padding:0;min-width:0;min-height:0;border-radius:14px;font-size:22px;filter:grayscale(1);opacity:.45;box-shadow:none}.gw span.ocl{background:none}.gw .ocl.on{filter:none;opacity:1;background:radial-gradient(circle,#ffb84a88,#ffb84a22 70%)}
.ocsea{position:relative;border-radius:16px;overflow:hidden;background:linear-gradient(#58bcd2,#2a7f9e);container-type:size}[data-theme=dark] .ocsea{background:linear-gradient(#1c5a7c,#123a58)}
.ocin{position:absolute;inset:0;touch-action:none;cursor:pointer;user-select:none;-webkit-user-select:none}.ocin i,.ocin em{font-style:normal}.ocln{position:absolute;inset-inline:0;border-top:2px dashed #ffffff3a}
.occo{position:absolute;height:33.33%;width:40px;margin-left:-20px;display:grid;place-items:center;font-size:34px;border-radius:12px;background:#e0526333;transition:opacity .3s}.occo.go{opacity:.28}.occo.co{opacity:.45;outline:2px dashed #ff8a94;outline-offset:-3px;animation:ocb .5s infinite alternate}@keyframes ocb{to{opacity:.8}}
.ocfi{position:absolute;transform:translate(-50%,-50%);transition:top .16s ease-out;pointer-events:none;font-size:34px;line-height:1}.ocfi em,.ocm{display:inline-block;transform:scaleX(-1);font-style:normal}.ocm{font-size:26px}.ocfi small{position:absolute;right:-12px;top:-8px;font-size:15px}.ocfi.hit{filter:brightness(1.3)}.ocfi.c-s{font-size:42px;filter:drop-shadow(0 0 7px #ff3b4e)}.ocfi.c-t{font-size:38px}
.ocpo{position:absolute;transform:translate(-50%,-50%);font-size:30px;pointer-events:none;animation:ocp .9s ease-out both}@keyframes ocp{from{opacity:1}to{opacity:0;transform:translate(-50%,-160%)}}
.occd{position:absolute;inset:0;display:grid;place-items:center;font:600 64px Fredoka,Nunito,Rubik,sans-serif;color:#fff;pointer-events:none;text-shadow:0 3px 12px #0006}.occd:not(:empty){background:#04283c80}
.ocf{display:flex;justify-content:space-between;margin-top:6px;font-weight:700;font-size:14px}.ocr{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px 5px;margin-top:8px;font-size:13px;font-weight:700}.ocr>span{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:99px;background:var(--paper2);max-width:170px;min-height:26px}.ocr .me{outline:2px solid var(--gold,#e8a33a)}.ocr i{font-style:normal;opacity:.5}
.ocbig{margin:0}.ocbig b{font:600 46px Fredoka,Nunito,Rubik,sans-serif}.ocbig small{opacity:.6;font-size:20px}.oca{display:grid;gap:6px;margin:12px 0}.oca>div{display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:12px;background:var(--paper2);text-align:start}.oca i{font-style:normal;font-size:24px}.oca small{display:block;color:var(--mut)}
@media(orientation:landscape) and (max-height:480px){.ocg{height:58vh}}
`;document.head.appendChild(c)}
})();
