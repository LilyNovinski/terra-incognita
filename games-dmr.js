/* =====================================================================
   🔱 LES DEUX MERS — fiche (course à la perle sur deux mers liées, tournoi de 2 à 30)
   Un duel = deux mers de 37 cases hexagonales, même départ dans les deux, tiré au sort (rien à prendre au 1er coup, symétrie centrale).
   À chaque tour les deux jouent EN MÊME TEMPS, chacun dans une mer, puis échangent : chacun commence dans l'une des deux,
     la situation est la même pour les deux → aucun avantage à commencer, par construction. Le départ change à chaque duel.
   BUT : une perle au centre de chaque mer ; la première ramenée sur sa plage (sa rangée du bord) gagne le duel.
   Créatures : 🦀 1 case · 🐬 bondit à 2 cases par-dessus tout · 🪼 1 case, qui la prend est pris aussi · 🦈 fonce tout droit
     jusqu'à l'obstacle, sans s'arrêter avant. Qui porte la perle avance d'une case ; la prendre, c'est prendre la perle.
   LE LIEN : une créature prise dans une mer rejoint ma réserve dans l'AUTRE ; la poser sur une case vide vaut un tour.
   Fin : première perle à la plage (les deux au même tour : égalité). Sécurité : 120 tours, puis valeur des créatures.
   Pendule 3 min + 4 s par coup (× réglage de l'hôte). Tournoi : scores proches ensemble, pas de revanche tant que possible,
     🦑 le Kraken (IA, niveau adapté) si le nombre est impair. Victoire 10, égalité 5, défaite = 1 pour 2 prises (5 max).
   Progresser : 🎬 le coup le plus coûteux de chacun est montré avec le meilleur coup (act → rank) ; grade gardé sur
     l'appareil (terra:dmE). Rire : trophées de fin, un par personne.
   SIM (.sim/dmr_sim.js) : voir un coup plus loin gagne 83 à 100 % des duels ; 24 tours en moyenne (15-50), 12 à 20 prises,
     6 à 14 poses, 0 à 2 % d'égalités, environ 42 choix à chaque tour ; les quatre créatures marquent.
   ===================================================================== */
(function(){
const W=typeof window!='undefined'?window:globalThis,GAMES=W.GAMES,GI18N=W.GI18N,GT=W.GT,GTn=W.GTn,X=W.GKit;if(!GAMES||!X)return;
const {gWait,gWt,gJn,gs,meN,DT,dl,GV,gMedal,TU}=X;
/* ---------- textes ---------- */
const KS=`n_dmr d_dmr r_dmr dmr1T dmr1 dmr1D dmr10 dmK dmS0 dmS1 dmOth dmM0 dmM1 dmM2 dmM3 dmM4 dmDr dmGo0 dmGo dmPd dmDone dmYou dmWait dmTh dmQ dmQa dmLv dmR_w dmR_l dmR_d dmY_k dmY_b dmY_c dmY_t dmY_q dmY_f dmSt dmG0 dmG1 dmG2 dmG3 dmG4 dmG5 dmUp dmKm dmKmK dmKmD dmKmP dmKm0 dmKa dmKb dmAc dmT_up dmTd_up dmT_my dmTd_my dmT_kl dmTd_kl dmT_pa dmTd_pa dmT_gi dmTd_gi dmT_es dmTd_es dmT_ec dmTd_ec dmT_ce dmTd_ce dmT_fu dmTd_fu tu_dm1 tu_dm2 tu_dm3 tu_dm4 tu_dm5 lg_dmrU lg_dmrP`.split(' ');
/* une ligne par clé, dans l'ordre de KS */
const TX={
fr:`Les Deux Mers
Vole la perle, ramène-la sur ta plage… dans deux mers à la fois
Une perle dort au milieu de chaque mer. Vous jouez en même temps, chacun dans une mer, puis vous échangez. La première perle ramenée sur sa plage fait gagner !
🔱 Format
Un seul duel (≈ 6 min)
Sinon : un tournoi de 3 à 5 duels selon le nombre, tout le monde joue en même temps.
Tournoi
Kraken
Mer bleue
Mer de corail
Tu joueras ici au prochain tour.
avance d'une case
bondit à deux cases, par-dessus tout
avance d'une case ; qui la prend est pris aussi !
fonce tout droit, sans pouvoir s'arrêter avant un obstacle
porte la perle : une case à la fois, vers ta plage !
touche une case vide pour la poser
Touche une créature pour voir où elle peut aller.
Déplace une créature, ou pose une prise.
Vite : la perle va rentrer chez l'autre !
C'est joué. Regarde ta prochaine mer…
À toi de jouer
{n} réfléchit…
Menaces
Abandonner
Abandonner ce duel ?
{v} duel en cours|{v} duels en cours
🏆 Gagné !
Perdu
Égalité
perle ramenée à la plage
deux perles ramenées en même temps
limite de tours, les créatures ont décidé
temps écoulé
abandon
départ en cours de duel
Classement après le duel {a} / {b}
Moussaillon
Matelot
Navigateur
Corsaire
Amiral
Légende des mers
Nouveau grade !
Le moment où tout a basculé
Tu pouvais ramener la perle… et tu ne l'as pas vu !
Ce coup a ouvert la route de la perle à l'autre.
Ce coup t'a coûté cher. Il y avait bien mieux.
Aucune grosse erreur. Impressionnant.
ce que tu as joué
ce que le Kraken aurait joué
justesse des choix
Increvable
a gagné un duel quasi perdu
Besoin de lunettes
est passé à côté d'une perle déjà gagnée
Kleptomane
prend tout ce qui traîne
Parachutiste
lâche des créatures du ciel sans prévenir
Distributeur gratuit
offre ses créatures, servez-vous
Tortue marine
prend son temps, et le vôtre
Doigts de feu
joue avant de réfléchir
Cerveau géant
fait presque toujours le bon choix
Service de livraison
a trimballé la perle dans tous les sens
Deux mers, un duel. Vous jouez en même temps, chacun dans la sienne, puis vous échangez.
🦀 avance d'une case, 🐬 bondit à deux cases, 🦈 fonce sans pouvoir s'arrêter. 🪼 pique : qui la prend est pris aussi !
Une créature prise dans une mer devient la tienne dans l'autre. Pose-la où tu veux !
Prends la perle et ramène-la sur ta plage, case par case. Dans n'importe quelle mer, c'est gagné !
Après chaque duel, vois le coup qui a tout changé. Progresse et monte en grade !
{a} a gagné un duel des Deux Mers quasi perdu
{a} a gagné tous ses duels aux Deux Mers`,
en:`Two Seas
Steal the pearl and bring it to your beach… in two seas at once
A pearl sleeps in the middle of each sea. You both play at once, each in one sea, then you swap. The first pearl brought home to a beach wins!
🔱 Format
A single duel (≈ 6 min)
Otherwise: a tournament of 3 to 5 duels depending on group size, everyone plays at once.
Tournament
Kraken
Blue sea
Coral sea
You play here next turn.
moves one space
leaps two spaces, over anything
moves one space; whoever catches it is caught too!
charges straight ahead and can't stop until something's in the way
is carrying the pearl: one space at a time, to your beach!
tap an empty space to drop it
Tap a creature to see where it can go.
Move a creature, or release a captured one.
Quick: the pearl is about to reach the other beach!
Done. Look at your next sea…
Your move
{n} is thinking…
Threats
Resign
Resign this duel?
{v} duel still going|{v} duels still going
🏆 You won!
You lost
Draw
pearl brought to the beach
two pearls brought home at the same time
turn limit, the creatures decided
out of time
resignation
left during the duel
Standings after duel {a} / {b}
Cabin kid
Sailor
Navigator
Corsair
Admiral
Legend of the seas
New rank!
The moment it all changed
You could have brought the pearl home… and didn't see it!
This move opened the pearl's way for the other side.
This move cost you a lot. There was something much better.
No big mistake. Impressive.
what you played
what the Kraken would play
accuracy of choices
Unsinkable
won a duel that looked lost
Needs glasses
walked right past a winning pearl
Kleptomaniac
grabs anything lying around
Paratrooper
drops creatures from the sky without warning
Free samples
gives creatures away, help yourself
Sea turtle
takes their time, and yours
Lightning fingers
plays first, thinks later
Giant brain
almost always finds the right choice
Delivery service
hauled the pearl all over the place
Two seas, one duel. You play at the same time, each in your own, then you swap.
🦀 moves one space, 🐬 leaps two, 🦈 charges and can't stop. 🪼 stings: whoever catches it is caught too!
A creature captured in one sea becomes yours in the other. Drop it wherever you like!
Grab the pearl and carry it to your beach, one space at a time. In either sea, you win!
After each duel, see the move that changed everything. Improve and climb the ranks!
{a} won a Two Seas duel that looked lost
{a} won every Two Seas duel`,
es:`Dos Mares
Roba la perla y llévala a tu playa… en dos mares a la vez
Una perla duerme en el centro de cada mar. Jugáis a la vez, cada cual en un mar, y luego cambiáis. ¡Gana quien lleve primero una perla a su playa!
🔱 Formato
Un solo duelo (≈ 6 min)
Si no: un torneo de 3 a 5 duelos según el grupo, todo el mundo juega a la vez.
Torneo
Kraken
Mar azul
Mar de coral
Jugarás aquí en el próximo turno.
avanza una casilla
salta a dos casillas, por encima de todo
avanza una casilla; ¡quien la captura cae también!
embiste en línea recta y no puede parar hasta un obstáculo
lleva la perla: una casilla cada vez, ¡hacia tu playa!
toca una casilla vacía para ponerla
Toca una criatura para ver adónde puede ir.
Mueve una criatura o suelta una capturada.
Rápido: ¡la perla está a punto de llegar a la otra playa!
Hecho. Mira tu próximo mar…
Te toca
{n} está pensando…
Amenazas
Abandonar
¿Abandonar este duelo?
{v} duelo en curso|{v} duelos en curso
🏆 ¡Victoria!
Derrota
Empate
perla llevada a la playa
dos perlas llevadas a la vez
límite de turnos, han decidido las criaturas
tiempo agotado
abandono
salida durante el duelo
Clasificación tras el duelo {a} / {b}
Grumete
Marinería
Navegante
Piratería
Almirantazgo
Leyenda de los mares
¡Nuevo rango!
El momento en que todo cambió
Podías llevar la perla a casa… ¡y no lo viste!
Esta jugada le abrió el camino de la perla al rival.
Esta jugada te salió cara. Había algo mucho mejor.
Ningún error grave. Impresionante.
lo que jugaste
lo que habría jugado el Kraken
precisión de las decisiones
A flote contra todo
ganó un duelo casi perdido
Necesita gafas
no vio una perla que ya estaba ganada
Cleptomanía
se lleva todo lo que pilla
Paracaidismo
suelta criaturas del cielo sin avisar
Muestras gratis
regala sus criaturas, sírvanse
Tortuga marina
se toma su tiempo, y el vuestro
Dedos de fuego
juega antes de pensar
Cerebro gigante
casi siempre encuentra la mejor opción
Servicio de reparto
paseó la perla por todas partes
Dos mares, un duelo. Jugáis a la vez, cada cual en el suyo, y luego cambiáis.
🦀 avanza una casilla, 🐬 salta a dos, 🦈 embiste sin poder parar. 🪼 pica: ¡quien la captura cae también!
Una criatura capturada en un mar pasa a ser tuya en el otro. ¡Ponla donde quieras!
Coge la perla y llévala a tu playa, casilla a casilla. En cualquier mar, ¡has ganado!
Tras cada duelo, mira la jugada que lo cambió todo. ¡Mejora y sube de rango!
{a} ganó un duelo de Dos Mares casi perdido
{a} ganó todos sus duelos de Dos Mares`,
it:`Due Mari
Ruba la perla e portala sulla tua spiaggia… in due mari insieme
Una perla dorme al centro di ogni mare. Giocate insieme, ognuno in un mare, poi vi scambiate. Vince chi porta per primo una perla sulla sua spiaggia!
🔱 Formato
Un solo duello (≈ 6 min)
Altrimenti: un torneo da 3 a 5 duelli secondo il gruppo, si gioca tutti insieme.
Torneo
Kraken
Mare blu
Mare di corallo
Giocherai qui al prossimo turno.
avanza di una casella
balza a due caselle, sopra a tutto
avanza di una casella; chi la cattura è catturato a sua volta!
carica dritto e non si ferma finché non trova un ostacolo
porta la perla: una casella alla volta, verso la tua spiaggia!
tocca una casella vuota per posarlo
Tocca una creatura per vedere dove può andare.
Muovi una creatura o libera una cattura.
Presto: la perla sta per arrivare sull'altra spiaggia!
Fatto. Guarda il tuo prossimo mare…
Tocca a te
{n} sta pensando…
Minacce
Abbandona
Abbandonare questo duello?
{v} duello in corso|{v} duelli in corso
🏆 Vittoria!
Sconfitta
Pareggio
perla portata in spiaggia
due perle portate nello stesso momento
limite di turni, hanno deciso le creature
tempo scaduto
abbandono
uscita durante il duello
Classifica dopo il duello {a} / {b}
Mozzo
Marinaio
Navigante
Corsaro
Ammiraglio
Leggenda dei mari
Nuovo grado!
Il momento in cui tutto è cambiato
Potevi portare a casa la perla… e non l'hai visto!
Questa mossa ha aperto la strada alla perla avversaria.
Questa mossa ti è costata cara. C'era di molto meglio.
Nessun grosso errore. Notevole.
la tua mossa
la mossa del Kraken
precisione delle scelte
Inaffondabile
ha vinto un duello quasi perso
Servono gli occhiali
non ha visto una perla già vinta
Cleptomania
prende tutto quello che trova
Paracadutismo
lancia creature dal cielo senza avvisare
Campioni gratuiti
regala le sue creature, servitevi
Tartaruga marina
si prende il suo tempo, e il vostro
Dita di fuoco
gioca prima di pensare
Cervello gigante
trova quasi sempre la scelta giusta
Servizio consegne
ha portato a spasso la perla ovunque
Due mari, un duello. Giocate insieme, ognuno nel suo, poi vi scambiate.
🦀 avanza di una casella, 🐬 balza a due, 🦈 carica senza fermarsi. 🪼 punge: chi la cattura è catturato!
Una creatura catturata in un mare diventa tua nell'altro. Posala dove vuoi!
Prendi la perla e portala sulla tua spiaggia, casella per casella. In un mare qualsiasi, hai vinto!
Dopo ogni duello, guarda la mossa che ha cambiato tutto. Migliora e sali di grado!
{a} ha vinto un duello di Due Mari quasi perso
{a} ha vinto tutti i duelli di Due Mari`,
de:`Zwei Meere
Klau die Perle und bring sie an deinen Strand … in zwei Meeren zugleich
In der Mitte jedes Meeres schläft eine Perle. Ihr spielt gleichzeitig, jeder in einem Meer, dann tauscht ihr. Wer zuerst eine Perle an seinen Strand bringt, gewinnt!
🔱 Format
Nur ein Duell (≈ 6 Min.)
Sonst: ein Turnier mit 3 bis 5 Duellen je nach Gruppe, alle spielen gleichzeitig.
Turnier
Krake
Blaues Meer
Korallenmeer
Hier spielst du im nächsten Zug.
zieht ein Feld
springt zwei Felder weit, über alles hinweg
zieht ein Feld; wer sie fängt, wird mitgefangen!
rast geradeaus und hält erst an einem Hindernis
trägt die Perle: ein Feld pro Zug, zu deinem Strand!
tippe auf ein leeres Feld, um sie einzusetzen
Tippe auf ein Tier, um zu sehen, wohin es kann.
Zieh ein Tier oder setz ein gefangenes ein.
Schnell: Die Perle ist gleich am anderen Strand!
Erledigt. Schau auf dein nächstes Meer…
Du bist am Zug
{n} überlegt…
Bedrohungen
Aufgeben
Dieses Duell aufgeben?
{v} Duell läuft noch|{v} Duelle laufen noch
🏆 Gewonnen!
Verloren
Unentschieden
Perle am Strand
zwei Perlen gleichzeitig am Strand
Zuglimit, die Tiere haben entschieden
Zeit abgelaufen
aufgegeben
Duell verlassen
Stand nach Duell {a} / {b}
Landratte
Deckhand
Navigation
Freibeuterei
Admiralität
Legende der Meere
Neuer Rang!
Der Moment, der alles drehte
Du konntest die Perle heimbringen … und hast es nicht gesehen!
Dieser Zug machte der anderen Seite den Weg mit der Perle frei.
Dieser Zug kam dich teuer zu stehen. Es gab viel Besseres.
Kein grober Fehler. Beeindruckend.
dein Zug
der Zug des Kraken
Genauigkeit der Entscheidungen
Unsinkbar
hat ein fast verlorenes Duell gewonnen
Braucht eine Brille
hat eine schon gewonnene Perle übersehen
Kleptomanie
nimmt alles mit, was herumliegt
Fallschirmsprung
lässt Tiere ohne Vorwarnung vom Himmel fallen
Gratisproben
verschenkt Tiere, bitte zugreifen
Meeresschildkröte
nimmt sich Zeit, auch eure
Feuerfinger
spielt erst, denkt später
Riesenhirn
trifft fast immer die richtige Wahl
Lieferdienst
hat die Perle kreuz und quer geschleppt
Zwei Meere, ein Duell. Ihr spielt gleichzeitig, jeder in seinem, dann tauscht ihr.
🦀 zieht ein Feld, 🐬 springt zwei weit, 🦈 rast ohne Bremse. 🪼 sticht: Wer sie fängt, wird mitgefangen!
Ein Tier, das du in einem Meer fängst, gehört dir im anderen. Setz es ein, wo du willst!
Schnapp dir die Perle und trag sie Feld für Feld an deinen Strand. Egal in welchem Meer: gewonnen!
Nach jedem Duell siehst du den Zug, der alles änderte. Werde besser und steig im Rang auf!
{a} hat ein fast verlorenes Duell in Zwei Meere gewonnen
{a} hat jedes Duell in Zwei Meere gewonnen`,
ru:`Два моря
Укради жемчужину и принеси на свой пляж… сразу в двух морях
В центре каждого моря спит жемчужина. Вы ходите одновременно, каждый в своём море, потом меняетесь. Кто первым принесёт жемчужину на свой пляж, побеждает!
🔱 Формат
Одна дуэль (≈ 6 мин)
Иначе: турнир из 3–5 дуэлей в зависимости от числа людей, все играют одновременно.
Турнир
Кракен
Синее море
Коралловое море
Здесь ты ходишь следующим ходом.
ходит на одну клетку
прыгает на две клетки через всё
ходит на одну клетку; кто её поймает, попадётся сам!
несётся прямо и не может остановиться до преграды
несёт жемчужину: по одной клетке, к твоему пляжу!
нажми на пустую клетку, чтобы поставить
Нажми на существо, чтобы увидеть, куда оно может пойти.
Ходи существом или выпусти пойманное.
Скорее: жемчужина вот-вот окажется на чужом пляже!
Готово. Смотри на следующее море…
Твой ход
{n} думает…
Угрозы
Сдаться
Сдаться в этой дуэли?
Идёт {v} дуэль|Идут {v} дуэли|Идут {v} дуэлей
🏆 Победа!
Поражение
Ничья
жемчужина на пляже
две жемчужины принесены одновременно
предел ходов, решили существа
время вышло
сдача
выход во время дуэли
Таблица после дуэли {a} / {b}
Юнга
Матрос
Штурман
Корсар
Адмирал
Легенда морей
Новое звание!
Момент, когда всё изменилось
Можно было донести жемчужину… но ты не замечаешь!
Этот ход открыл сопернику дорогу с жемчужиной.
Этот ход дорого обошёлся. Был вариант гораздо лучше.
Ни одной грубой ошибки. Впечатляет.
твой ход
ход Кракена
точность решений
Непотопляемость
победа в почти проигранной дуэли
Нужны очки
выигранная жемчужина осталась незамеченной
Клептомания
берёт всё, что плохо лежит
Парашютный десант
сбрасывает существ с неба без предупреждения
Бесплатная раздача
дарит существ, угощайтесь
Морская черепаха
не торопится и никого не торопит
Огненные пальцы
сначала ходит, потом думает
Гигантский мозг
почти всегда находит верное решение
Служба доставки
таскает жемчужину туда-сюда
Два моря, одна дуэль. Вы ходите одновременно, каждый в своём, потом меняетесь.
🦀 ходит на клетку, 🐬 прыгает на две, 🦈 несётся без тормозов. 🪼 жалит: кто её поймает, попадётся сам!
Существо, пойманное в одном море, становится твоим в другом. Ставь его куда хочешь!
Хватай жемчужину и неси на свой пляж, клетка за клеткой. В любом море это победа!
После каждой дуэли смотри ход, который всё изменил. Расти и повышай звание!
{a}: победа в почти проигранной дуэли в «Двух морях»
{a}: победа во всех дуэлях в «Двух морях»`,
zh:`双海
抢到珍珠，带回自己的沙滩……同时在两片海里
每片海的中央都有一颗珍珠。双方同时行动，各在一片海，然后互换。谁先把一颗珍珠带回自己的沙滩，谁就获胜！
🔱 赛制
只打一局（约 6 分钟）
否则：按人数进行 3 到 5 局的锦标赛，所有人同时进行。
锦标赛
海怪
蓝海
珊瑚海
下一步你在这里走。
走一格
跃到两格外，越过一切
走一格；谁抓它，谁也一起被抓！
直线猛冲，遇到阻挡才停得下来
带着珍珠：每次一格，回你的沙滩！
点一个空格把它放下
点一只生物，看看它能去哪里。
移动一只生物，或放出抓来的。
快！珍珠马上要到对方沙滩了！
完成。看看你的下一片海……
轮到你了
{n} 正在思考…
威胁
认输
这一局认输吗？
还有 {v} 局进行中
🏆 你赢了！
你输了
平局
珍珠已带回沙滩
两颗珍珠同时带回
到达回合上限，由生物数量决定
时间用完
认输
中途离开
第 {a} / {b} 局后的排名
见习水手
水手
领航员
私掠船长
海军上将
海洋传奇
升级了！
局势逆转的那一刻
你本可以把珍珠带回家……却没看到！
这一步为对方的珍珠让开了路。
这一步代价很大，其实有好得多的走法。
没有大失误，真厉害。
你的走法
海怪会这样走
选择准确度
永不沉没
赢下了几乎输掉的一局
该配眼镜了
错过了已经到手的珍珠
顺手牵羊
见什么拿什么
空降兵
不打招呼就从天而降
免费赠送
生物随便拿，别客气
海龟
慢慢来，大家一起等
闪电手
先走再想
超级大脑
几乎总能做出正确选择
快递服务
带着珍珠到处跑
两片海，一场对决。双方同时行动，各在自己的海，然后互换。
🦀 走一格，🐬 跃两格，🦈 猛冲停不下来。🪼 会蜇人：谁抓它谁也被抓！
在一片海抓到的生物，会在另一片海变成你的。想放哪就放哪！
拿到珍珠，一格一格带回自己的沙滩。在任意一片海做到就赢了！
每局之后，看看改变一切的那一步。不断进步，提升军衔！
{a} 赢下了一局几乎输掉的双海
{a} 赢下了双海的每一局`,
he:`שני הימים
גונבים את הפנינה ומביאים לחוף שלכם… בשני ימים בבת אחת
באמצע כל ים ישנה פנינה. משחקים בו-זמנית, כל אחד בים אחר, ואז מתחלפים. הפנינה הראשונה שמגיעה לחוף הביתי מנצחת!
🔱 מבנה
דו-קרב אחד (≈ 6 דקות)
אחרת: טורניר של 3 עד 5 דו-קרבות לפי גודל הקבוצה, כולם משחקים בו-זמנית.
טורניר
קראקן
הים הכחול
ים האלמוגים
כאן משחקים בתור הבא.
זז משבצת אחת
מזנק שתי משבצות, מעל הכול
זזה משבצת אחת; מי שתופס אותה נתפס גם!
מסתער ישר ולא יכול לעצור עד למכשול
עם הפנינה: משבצת אחת בכל פעם, אל החוף שלך!
נגיעה במשבצת ריקה מניחה אותו
נגיעה ביצור מראה לאן הוא יכול ללכת.
להזיז יצור, או לשחרר יצור שנתפס.
מהר: הפנינה כמעט בחוף השני!
בוצע. מבט לים הבא…
תורך
{n} במחשבות…
איומים
כניעה
להיכנע בדו-קרב הזה?
דו-קרב {v} עדיין נמשך|{v} דו-קרבות עדיין נמשכים
🏆 ניצחון!
הפסד
תיקו
הפנינה הגיעה לחוף
שתי פנינים הגיעו באותו רגע
מגבלת תורות, היצורים הכריעו
נגמר הזמן
כניעה
יציאה באמצע הדו-קרב
הדירוג אחרי דו-קרב {a} / {b}
שוליית ספינה
צוות הסיפון
ניווט
שודדי ים
אדמירליות
אגדת הימים
דרגה חדשה!
הרגע שבו הכול התהפך
אפשר היה להביא את הפנינה הביתה… וזה חמק ממך!
המהלך הזה פתח לצד השני את הדרך עם הפנינה.
המהלך הזה עלה ביוקר. היה משהו טוב בהרבה.
בלי אף טעות גדולה. מרשים.
המהלך שלך
מה שהקראקן היה משחק
דיוק הבחירות
בלתי ניתן להטבעה
ניצחון בדו-קרב כמעט אבוד
צריך משקפיים
פנינה מנצחת חמקה מתחת לאף
קלפטומניה
לוקחים כל מה שזז
צניחה חופשית
מפילים יצורים מהשמיים בלי אזהרה
דוגמיות חינם
מחלקים יצורים, נא להתכבד
צב ים
לוקחים את הזמן, גם שלכם
אצבעות אש
קודם משחקים, אחר כך חושבים
מוח ענק
כמעט תמיד מוצאים את הבחירה הנכונה
שירות משלוחים
הפנינה טיילה איתם לכל מקום
שני ימים, דו-קרב אחד. משחקים בו-זמנית, כל אחד בים שלו, ואז מתחלפים.
🦀 זז משבצת, 🐬 מזנק שתיים, 🦈 מסתער בלי לעצור. 🪼 עוקצת: מי שתופס אותה נתפס גם!
יצור שנתפס בים אחד עובר לצד שלך בים השני. אפשר להניח אותו בכל מקום!
לוקחים את הפנינה ונושאים אותה לחוף, משבצת אחר משבצת. בכל אחד מהימים, זה ניצחון!
אחרי כל דו-קרב רואים את המהלך ששינה הכול. משתפרים ועולים בדרגה!
{a}: ניצחון בדו-קרב כמעט אבוד בשני הימים
{a}: ניצחון בכל הדו-קרבות בשני הימים`,
pt:`Dois Mares
Roube a pérola e leve-a à sua praia… em dois mares ao mesmo tempo
Uma pérola dorme no meio de cada mar. Vocês jogam ao mesmo tempo, cada um em um mar, e depois trocam. A primeira pérola levada à própria praia vence!
🔱 Formato
Um único duelo (≈ 6 min)
Senão: um torneio de 3 a 5 duelos conforme o grupo, todo mundo joga ao mesmo tempo.
Torneio
Kraken
Mar azul
Mar de coral
Você joga aqui na próxima vez.
anda uma casa
salta duas casas, por cima de tudo
anda uma casa; quem a captura também é capturado!
dispara em linha reta e só para num obstáculo
carrega a pérola: uma casa por vez, até a sua praia!
toque numa casa vazia para colocá-la
Toque numa criatura para ver aonde ela pode ir.
Mova uma criatura ou solte uma capturada.
Rápido: a pérola está quase na outra praia!
Feito. Olhe o seu próximo mar…
Sua vez
{n} está pensando…
Ameaças
Desistir
Desistir deste duelo?
{v} duelo em andamento|{v} duelos em andamento
🏆 Vitória!
Derrota
Empate
pérola levada à praia
duas pérolas levadas ao mesmo tempo
limite de rodadas, as criaturas decidiram
tempo esgotado
desistência
saída durante o duelo
Classificação após o duelo {a} / {b}
Grumete
Marujada
Navegação
Pirataria
Almirantado
Lenda dos mares
Nova patente!
O momento em que tudo virou
Você podia levar a pérola para casa… e não viu!
Esta jogada abriu o caminho da pérola para o outro lado.
Esta jogada custou caro. Havia algo muito melhor.
Nenhum erro grave. Impressionante.
o que você jogou
o que o Kraken jogaria
precisão das escolhas
Inafundável
ganhou um duelo quase perdido
Precisa de óculos
deixou passar uma pérola já ganha
Cleptomania
leva tudo o que encontra
Paraquedismo
solta criaturas do céu sem avisar
Amostra grátis
distribui criaturas, sirvam-se
Tartaruga marinha
usa o próprio tempo, e o de vocês
Dedos de fogo
joga antes de pensar
Cérebro gigante
quase sempre acha a escolha certa
Serviço de entrega
passeou com a pérola por todo lado
Dois mares, um duelo. Vocês jogam ao mesmo tempo, cada um no seu, e depois trocam.
🦀 anda uma casa, 🐬 salta duas, 🦈 dispara sem conseguir parar. 🪼 queima: quem a captura também é capturado!
Uma criatura capturada em um mar passa a ser sua no outro. Coloque-a onde quiser!
Pegue a pérola e leve-a à sua praia, casa por casa. Em qualquer mar, é vitória!
Depois de cada duelo, veja a jogada que mudou tudo. Melhore e suba de patente!
{a} ganhou um duelo de Dois Mares quase perdido
{a} ganhou todos os duelos de Dois Mares`};
for(const l in TX)if(GI18N[l])TX[l].split('\n').forEach((v,i)=>GI18N[l].ui[KS[i]]=v);
/* ---------- règles pures (sans DOM) ---------- */
/* mer : 37 cases hexagonales, rangées de 4-5-6-7-6-5-4 ; b[N] = case de la perle (portée si une créature s'y trouve) */
const N=37,MID=18,sd=v=>v>5?1:0,ty=v=>(v-1)%5,mk=(s,t)=>s*5+t+1;/* types : 0 crabe, 1 dauphin, 2 méduse, 3 requin */
const HX=[];for(let r=-3;r<=3;r++)for(let q=Math.max(-3,-3-r);q<=Math.min(3,3-r);q++)HX.push([q,r]);
const ALL=[...Array(N).keys()],at=(q,r)=>HX.findIndex(h=>h[0]==q&&h[1]==r),D6=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]],hd=(i,j)=>{const q=HX[i][0]-HX[j][0],r=HX[i][1]-HX[j][1];return Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r))},
 NK=ALL.map(i=>ALL.filter(j=>hd(i,j)==1)),N2=ALL.map(i=>ALL.filter(j=>hd(i,j)==2)),
 RAY=ALL.map(i=>D6.map(([a,b])=>{const o=[];for(let k=1,j;(j=at(HX[i][0]+a*k,HX[i][1]+b*k))>=0;k++)o.push(j);return o}).filter(r=>r.length)),
 home=(i,s)=>s?i<4:i>32,far=(i,s)=>s?HX[i][1]+3:3-HX[i][1];/* rangées qui séparent une case de la plage */
function dests(b,i){const v=b[i],s=sd(v),t=ty(v),o=[],ok=j=>!(b[j]&&sd(b[j])==s);
 if(t==3&&b[N]!=i){/* le requin ne s'arrête qu'à un obstacle, un bord ou la perle */
  for(const r of RAY[i]){let l=-1;for(const j of r){if(b[j]){if(ok(j))l=j;break}l=j;if(b[N]==j)break}if(l>=0)o.push(l)}return o}
 for(const j of (t==1&&b[N]!=i?N2:NK)[i])if(ok(j))o.push(j);
 return o}
/* coup : [de,vers] ; de = -1-type : poser une créature de sa réserve (jamais sur la perle) */
function moves(b,s,h){const o=[];for(let i=0;i<N;i++)if(b[i]&&sd(b[i])==s)for(const j of dests(b,i))o.push([i,j]);
 if(h)for(let t=0;t<4;t++)if(h[t])for(let i=0;i<N;i++)if(!b[i]&&i!=b[N])o.push([-1-t,i]);return o}
/* rend [mer, prise, 1 si la méduse a emporté qui l'a prise] */
const doB=(b,s,m)=>{const n=b.slice(),c=n[m[1]];n[m[1]]=m[0]<0?mk(s,-1-m[0]):n[m[0]];if(m[0]>=0){n[m[0]]=0;if(n[N]==m[0])n[N]=m[1]}const x=c&&ty(c)==2?1:0;if(x)n[m[1]]=0;return[n,c,x]};
const holds=(b,s)=>b[b[N]]&&sd(b[b[N]])==s,won=(b,s)=>holds(b,s)&&home(b[N],s);
const hitBy=(b,i,by)=>{for(let k=0;k<N;k++)if(b[k]&&sd(b[k])==by&&dests(b,k).includes(i))return true;return false};
const near=(b,s)=>moves(b,s).some(m=>won(doB(b,s,m)[0],s));
/* départ tiré au sort : même position dans les deux mers, symétrie centrale, rien à prendre au premier coup */
function setup(){for(let t=0;t<400;t++){const b=Array(N).fill(0);b.push(MID);const F=shuf(ALL.filter(i=>i>27));
  [0,0,0,1,1,2,3].forEach((v,k)=>{b[F[k]]=mk(0,v);b[N-1-F[k]]=mk(1,v)});
  if(!moves(b,0).some(m=>b[m[1]]||m[1]==MID)||t==399)return b}}
/* ---------- IA : recherche sur une mer (la réserve compte pour l'autre) ---------- */
const VAL=[100,190,130,200,0],HV=[95,180,125,190],PB=[0,900,520,330,230,170,130];
const CEN=ALL.map(i=>3-hd(i,MID));
function evalB(b,s,H){let v=0;const p=b[N],c=b[p];
 for(let i=0;i<N;i++){const x=b[i];if(!x)continue;const t=ty(x),q=sd(x);v+=(q==s?1:-1)*(VAL[t]+6*CEN[i]-(i==p?0:7*hd(i,p))+(home(p,1-q)||!c?0:c&&sd(c)!=q&&far(i,1-q)<far(p,1-q)?14:0))}
 if(c)v+=(sd(c)==s?1:-1)*PB[far(p,sd(c))];
 for(let t=0;t<4;t++)v+=HV[t]*(H[s][t]-H[1-s][t]);return v}
/* G = bilan des prises parties dans l'autre mer (vu du camp au trait) */
const gain=(b,m,c,x)=>(c?HV[ty(c)]*.8:0)-(x?HV[m[0]<0?-1-m[0]:ty(b[m[0]])]*.8:0);
function nega(b,s,H,d,al,be,q,G){if(d<=0){const e=evalB(b,s,H)+G;if(q<=0||e>=be)return e;if(e>al)al=e}
 let M=moves(b,s,d>0?H[s]:null);if(!M.length)return evalB(b,s,H)+G;const p=b[N],ca=holds(b,s);if(d<=0)M=M.filter(m=>b[m[1]]||ca&&m[0]==p&&far(m[1],s)<far(p,s));
 for(const m of M){const c=b[m[1]];m[2]=(c?VAL[ty(c)]*4-(m[0]<0?0:VAL[ty(b[m[0]])]):m[0]<0?-60+CEN[m[1]]:CEN[m[1]])+(m[1]==p?700:ca&&m[0]==p?300*(far(p,s)-far(m[1],s))+200:-5*hd(m[1],p))}M.sort((x,y)=>y[2]-x[2]);
 let best=d<=0?al:-1e9;for(const m of M){const [n,c,x]=doB(b,s,m);let v;if(won(n,s))v=9000+d*10;else{let H2=H;if(m[0]<0){H2=H.slice();H2[s]=H[s].slice();H2[s][-1-m[0]]--}v=-nega(n,1-s,H2,d-1,-be,-al,d<=0?q-1:q,-(G+gain(b,m,c,x)))}
  if(v>best)best=v;if(v>al)al=v;if(al>=be)break}
 return best}
function rank(b,s,H,d,nz,ms){const t=Date.now();let R=moves(b,s,H[s]).map(m=>({m,v:0}));
 for(let k=1;k<=d;k++){const Q=[];let cut=false,top=-1e9;for(const {m} of R){const [n,c,x]=doB(b,s,m);let v;if(won(n,s))v=9999;else{let H2=H;if(m[0]<0){H2=H.slice();H2[s]=H[s].slice();H2[s][-1-m[0]]--}
    v=-nega(n,1-s,H2,k-1,-1e9,-(top-600),3,-gain(b,m,c,x))}if(v>top)top=v;Q.push({m,v});if(ms&&Date.now()-t>ms){cut=true;break}}
  if(cut&&k>1)break;Q.sort((x,y)=>y.v-x.v);R=Q;if(cut)break}
 if(nz)R.forEach(x=>x.v+=(Math.random()-.5)*nz);return R.sort((x,y)=>y.v-x.v)}
const best=(b,s,H,d,nz,ms)=>{const R=rank(b,s,H,d,nz,ms);return R.length?R[0].m:null};
/* ---------- tournoi ---------- */
const BOT='~k',EM=['🦀','🐬','🪼','🦈'],BASE=180,INC=4,CAP=120,E0=900,EB=1100;
const gTF=()=>{try{return typeof st!='undefined'&&st?+(st.timer??1):1}catch(e){return 1}};
/* grade : gardé sur l'appareil de chacun (terra:dmE), envoyé à l'hôte au début, recalculé après chaque duel */
const GRD=[950,1020,1100,1200,1350],GRI=['🐣','⚓','🧭','🏴‍☠️','🎖️','👑'],gr=e=>{const i=GRD.findIndex(x=>e<x);return i<0?5:i},eloMe=()=>{try{const v=+localStorage.getItem('terra:dmE');return v>=100&&v<=3000?v:E0}catch(e){return E0}};
const live=t=>t.w==null,bIdx=(g,n)=>(g.tb||[]).findIndex(t=>t.p.includes(n)),seaOf=(t,k)=>(t.k+k)%2,opn=(t,k)=>live(t)&&!t.m[k],HS=(t,B)=>t.h[B];
const left=(g,t,k,now)=>Math.max(0,t.t[k]-(opn(t,k)?Math.max(0,now-g.t0-t.at):0));
function due(g){const now=Date.now();if(!g.ck)return now+12000;let d=now+6e5;
 g.tb.forEach(t=>{if(live(t))[0,1].forEach(k=>{if(t.m[k]||t.p[k]==BOT)return;d=Math.min(d,g.t0+t.at+t.t[k]+250);const p=P(t.p[k]);if(p&&p.online===false)d=Math.min(d,now+6000)})});return d}
function end(s,t,w,y){const g=s.game;t.w=w;t.y=y;const E=t.p.map(p=>p==BOT?EB:g.ss[p].e);
 t.p.forEach((p,k)=>{if(p==BOT)return;g.done[p]=1;const z=g.ss[p],r=w==.5?.5:w==k?1:0,v=r==1?10:r?5:Math.min(5,Math.floor(t.c[k]/2));
  z.r.push(r==1?'w':r?'d':'l');if(r==1)z.w++;if(r==1&&t.lo[k]<-300)z.up++;if(g.sc[p]!=null)g.sc[p]+=v;t.g[k]=v;
  const q=1/(1+10**((E[1-k]-E[k])/400));z.e=Math.max(100,Math.round(E[k]+40*(r-q)));t.de[k]=z.e-E[k]})}
const fixM=t=>{t.m=t.m.map(x=>Array.isArray(x)?x:null)};/* hôte repris en cours de route : le coup secret de l'autre est à rejouer */
/* les deux ont joué : on applique, puis chacun change de mer */
function solve(s,t){const g=s.game,kg=[0,0],got=[];
 t.m.forEach((m,k)=>{if(!Array.isArray(m)||m[0]==99)return;const B=seaOf(t,k),v=m[0]<0?mk(k,-1-m[0]):t.b[B][m[0]],[n,c,x]=doB(t.b[B],k,m),w=won(n,k);
  if(m[0]<0)t.h[B][k][-1-m[0]]--;t.b[B]=n;t.L[B]={f:m[0],t:m[1],v,c,n:t.k,...(x?{x}:{}),...(w?{w:1}:{})};
  const z=g.ss[t.p[k]];if(z){if(m[0]<0)z.dr++;if(holds(n,k)&&n[N]==m[1])z.km++}if(w)kg[k]=1;
  /* qui prend la méduse part aussi, dans la réserve de l'autre */
  if(c){t.c[k]++;if(z)z.c++;got.push([1-B,k,ty(c)])}if(x){t.c[1-k]++;got.push([1-B,1-k,ty(v)])}});
 got.forEach(([B,k,y])=>t.h[B][k][y]++);t.m=[null,null];t.k++;t.at=Date.now()-g.t0;
 if(kg[0]||kg[1]){end(s,t,kg[0]&&kg[1]?.5:kg[0]?0:1,kg[0]&&kg[1]?'b':'k');return}
 if(t.k>=CAP){const v=worth(t);end(s,t,v>80?0:v<-80?1:.5,'c');return}
 auto(s,t)}
const worth=t=>evalB(t.b[0],0,HS(t,0))+evalB(t.b[1],0,HS(t,1));
/* le Kraken joue ; une personne sans aucun coup possible passe */
function auto(s,t){const g=s.game;[0,1].forEach(k=>{if(t.m[k])return;const B=seaOf(t,k);
  if(t.p[k]==BOT){const e=(g.ss[t.p[1-k]]||{}).e||E0;t.m[k]=best(t.b[B],k,HS(t,B),2,e<1000?260:e<1150?140:50,220)||[99]}
  else if(!moves(t.b[B],k,HS(t,B)[k]).length)t.m[k]=[99]});
 if(t.m[0]&&t.m[1])solve(s,t)}
function pair(s){const g=s.game,P=shuf(s.order).sort((a,b)=>(g.sc[b]||0)-(g.sc[a]||0)||(g.r?g.ss[b].e-g.ss[a].e:0)),met=(a,b)=>(g.ss[a].o||[]).includes(b),out=[];
 if(P.length%2){let i=P.length-1;while(i>0&&met(P[i],BOT))i--;if(met(P[i],BOT))i=P.length-1;out.push([P.splice(i,1)[0],BOT])}
 let bud=4000;const go=L=>{if(!L.length)return[];const a=L[0];for(let i=1;i<L.length;i++){if(met(a,L[i])||bud--<0)continue;const r=go(L.filter((x,j)=>j&&j!=i));if(r)return[[a,L[i]],...r]}return null};
 return(go(P)||P.reduce((o,x,i)=>(i%2?o[o.length-1].push(x):o.push([x]),o),[])).concat(out)}
function fresh(s){s.order.forEach(p=>{if(!s.game.ss[p])s.game.ss[p]={e:E0,w:0,c:0,dr:0,km:0,up:0,bl:0,my:0,r:[],o:[],q:0,n:0,ms:0}})}

GAMES.dmr={icon:'🔱',min:2,max:30,dur:20,tags:['skill'],opts:['dmr1'],clk:g=>g.st=='d',join:1,core:{moves,best,rank,doB,seaOf},
 init(s){const g=s.game,n=s.order.length;g.n=(s.gopt||{}).dmr1?1:n<=8?3:n<=16?4:5;g.ss={};g.ck=gTF();this.duel(s)},
 duel(s){const g=s.game,now=Date.now();fresh(s);gWait(g,600,'d');g.t0=now;const t=Math.round(BASE*1000*(g.ck||1)),at=g.r?5000:15000;
  g.tb=pair(s).map(p=>{p.forEach((x,k)=>{if(x!=BOT)g.ss[x].o.push(p[1-k])});const b=setup();
   return{p,b:[b,b.slice()],h:[0,1].map(()=>[[0,0,0,0],[0,0,0,0]]),k:0,m:[null,null],t:[t,t],at,L:[null,null],c:[0,0],g:[0,0],de:[0,0],lo:[0,0],x:[null,null],w:null}});
  g.tb.forEach(t=>auto(s,t));g.dl=due(g)},
 /* à qui envoyer un coup : la table, et ceux qui regardent */
 seen(g,t){return[...t.p,...st.players.map(p=>p.name).filter(n=>{const j=bIdx(g,n);return j<0||!live(g.tb[j])})]},
 act(s,from,a){const g=s.game;if(g.st!='d')return;const t=g.tb[bIdx(g,from)];if(!t||!live(t))return;const k=t.p.indexOf(from),z=g.ss[from];fixM(t);
  if(a.el!=null){const e=+a.el;if(z.r.length||!(e>=100&&e<=3000))return;z.e=Math.round(e);return t.p}
  if(a.q){end(s,t,1-k,'q');g.dl=due(g);return true}
  /* nouvel hôte après une coupure : chaque table renvoie sa copie si elle est plus récente */
  if(a.sy){const y=a.sy,okB=b=>Array.isArray(b)&&b.length==N+1&&b[N]<N&&b.every((x,i)=>x>=0&&(i==N||x<=10)),okH=h=>Array.isArray(h)&&h.length==2&&h.every(q=>q.length==2&&q.every(r=>r.length==4&&r.every(x=>x>=0&&x<17)));let ok=false;try{ok=st.epoch>0&&Date.now()-hostSince<45000}catch(e){}
   if(!ok||!(y.k>t.k)||y.w!=null||String(y.p)!==String(t.p)||!Array.isArray(y.b)||!y.b.every(okB)||!okH(y.h))return;
   Object.assign(t,{b:y.b,h:y.h,k:y.k,t:y.t.map(x=>+x||0),c:y.c,L:y.L,m:[null,null],at:Date.now()-g.t0});auto(s,t);g.dl=due(g);return t.p}
  if(!Array.isArray(a.m)||t.m[k]||a.n!==t.k)return;const B=seaOf(t,k),m=[+a.m[0],+a.m[1]],H=HS(t,B);if(!moves(t.b[B],k,H[k]).some(x=>x[0]==m[0]&&x[1]==m[1]))return;
  const now=Date.now();z.ms+=Math.max(0,now-g.t0-t.at);if(g.ck)t.t[k]=left(g,t,k,now)+INC*1000*g.ck;
  /* justesse, et « le moment où tout a basculé » : le coup qui a coûté le plus cher */
  try{const R=rank(t.b[B],k,H,2,0,45),x=R.find(x=>x.m[0]==m[0]&&x.m[1]==m[1]);
   if(x&&R.length>1){const T=Math.min(9000,R[0].v),v=Math.max(-9000,Math.min(9000,x.v)),l=Math.max(0,T-v);z.q+=1/(1+l/220);z.n++;if(l>220)z.bl++;if(T>=9000&&v<9000)z.my++;if(t.k>5)t.lo[k]=Math.min(t.lo[k],Math.max(-3000,T));
    if(l>140&&(!t.x[k]||l>t.x[k].l))t.x[k]={l,k:t.k,B,b:t.b[B],m,o:R[0].m,y:T>=9000?'K':v<=-8000?'D':'P'}}}catch(e){}
  t.m[k]=m;if(t.m[1-k])solve(s,t);g.dl=due(g);return live(t)?this.seen(g,t):true},
 /* quelqu'un quitte la partie : son duel est gagné par l'autre */
 out(s,n){const g=s.game;if(g.st!='d')return;const t=g.tb[bIdx(g,n)];if(t&&live(t)){end(s,t,1-t.p.indexOf(n),'f');g.dl=due(g)}},
 next(s){const g=s.game;if(g.st=='h'){g.r++;if(s.gjoin&&s.gjoin.length)gJn(s);this.duel(s);return}
  const now=Date.now(),on=gWt(s),idle=on.every(n=>g.done[n]);
  g.tb.forEach(t=>{if(!live(t))return;fixM(t);
   if(g.ck){const o=[0,1].filter(k=>opn(t,k)&&t.p[k]!=BOT&&left(g,t,k,now)<=0);if(o.length){end(s,t,o.length>1?.5:1-o[0],'t');return}}
   if(idle){const v=worth(t);end(s,t,v>0?0:v<0?1:.5,'f');return}
   /* déconnexion de plus d'une minute : le Kraken joue à sa place (la personne reprend la main en revenant) */
   [0,1].forEach(k=>{if(!t.m[k]&&t.p[k]!=BOT&&!on.includes(t.p[k])){const B=seaOf(t,k);t.m[k]=best(t.b[B],k,HS(t,B),2,140,200)||[99]}});
   if(t.m[0]&&t.m[1])solve(s,t)});
  if(g.tb.some(live)){g.dl=due(g);return}
  const two=s.order.length==2&&s.order.some(p=>(g.ss[p]||{}).w>g.n/2);
  if(g.r+1>=g.n||two){g.over=1;return}gWait(g,30,'h',1)},
 /* seul secret : le coup déjà joué par l'autre, jusqu'à ce que les deux aient joué */
 hide(g,n){return g.st=='d'?{...g,tb:g.tb.map(t=>({...t,lo:[0,0],x:live(t)?[null,null]:t.x,m:t.m.map((m,k)=>m?(t.p[k]==n?m:1):null)}))}:g},
 fin(s){return{pts:s.game.sc}},
 log(s){const g=s.game,L=[];s.order.forEach(p=>{const z=g.ss[p];if(!z)return;if(z.up)L.push({k:'dmrU',n:[p]});if(z.w>=3&&z.w==z.r.length)L.push({k:'dmrP',n:[p]})});return L},

 /* ---------- vue ---------- */
 nm(g,p){const z=g&&g.ss[p];return p==BOT?`<b class="dmkn">🦑 ${esc(GT('dmK'))}</b>`:`${DT(p)}<b>${p==meN()?esc(GT('me')):esc(p)}</b>${z?`<i class="dmgr" title="${esc(GT('dmG'+gr(z.e)))}">${GRI[gr(z.e)]}</i>`:''}`},
 pc(i,x,v,X,Y,c,st,pr){return `<g class="pc ${sd(x)==v?'a':'b'} ${pr?'pr':''} ${c||''}"${st?` style="${st}"`:''}><circle cx="${X(i)}" cy="${Y(i)}" r="3.75"/><text class="e" x="${X(i)}" y="${+(Y(i)+.2).toFixed(2)}">${EM[ty(x)]}</text>${pr?this.perl(X(i)+2.7,Y(i)-2.7,1.75):''}</g>`},
 perl:(x,y,r)=>`<circle class="pe" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${r}"/><circle class="pg" cx="${(x-r*.3).toFixed(2)}" cy="${(y-r*.35).toFixed(2)}" r="${r*.28}"/>`,
 /* v : camp vu en bas ; B : mer (couleur) ; o : {on,sel,dst,thr,l dernier coup,pm coup en attente,ars flèches} */
 svg(b,v,B,o){o=o||{};const P=i=>v?N-1-i:i,X=i=>+(30+(HX[P(i)][0]+HX[P(i)][1]/2)*8.6).toFixed(2),Y=i=>+(30+HX[P(i)][1]*7.45).toFixed(2),l=o.l,an=l?l.n%4:0,dst=o.dst||[],
   hx=(i,r,c,x)=>`<polygon class="${c}" points="${[0,1,2,3,4,5].map(k=>(X(i)+r*Math.sin(k*Math.PI/3)).toFixed(2)+','+(Y(i)-r*Math.cos(k*Math.PI/3)).toFixed(2)).join(' ')}"${x||''}/>`;
  let h=`<svg class="dmb s${B}" viewBox="-1.4 1.2 62.8 57.6" role="group" aria-label="${esc(GT('dmS'+B))}">`;
  for(let i=0;i<N;i++)h+=hx(i,5.5,'fr');for(let i=0;i<N;i++)if(home(i,0)||home(i,1))h+=hx(i,5.5,home(i,v)?'fm':'fo');
  for(let i=0;i<N;i++)h+=hx(i,4.75,`q${home(i,v)?' hm':home(i,1-v)?' ho':''}${l&&(l.f==i||l.t==i)?' last':''}`);
  if(o.sel>=0&&o.sel!=null)h+=hx(o.sel,4.7,'sel');
  if(l&&l.c)h+=this.pc(l.t,l.c,v,X,Y,'gone z'+an);if(l&&l.x)h+=this.pc(l.t,l.v,v,X,Y,'gone z'+an);
  if(!b[b[N]])h+=this.perl(X(b[N]),Y(b[N]),2.5);
  for(let i=0;i<N;i++)if(b[i]){const mv=l&&l.t==i;h+=this.pc(i,b[i],v,X,Y,(mv?(l.f<0?`dp z${an}`:`mv z${an}`):'')+(o.thr&&o.thr.has(i)?' thr':''),mv&&l.f>=0?`--dx:${(X(l.f)-X(i)).toFixed(2)}px;--dy:${(Y(l.f)-Y(i)).toFixed(2)}px`:'',b[N]==i)}
  const ar=([f,t],c)=>(f>=0?`<line class="ar ${c}" x1="${X(f)}" y1="${Y(f)}" x2="${X(t)}" y2="${Y(t)}"/>`:this.pc(t,mk(v,-1-f),v,X,Y,'gh'))+`<circle class="ae ${c}" cx="${X(t)}" cy="${Y(t)}" r="4"/>`;
  if(o.pm)h+=ar(o.pm,'');(o.ars||[]).forEach(([m,c])=>h+=ar(m,c));
  dst.forEach(i=>h+=b[i]?`<circle class="hit" cx="${X(i)}" cy="${Y(i)}" r="4.15"/>`:b[N]==i?`<circle class="hit go" cx="${X(i)}" cy="${Y(i)}" r="3.5"/>`:`<circle class="dot" cx="${X(i)}" cy="${Y(i)}" r="1.4"/>`);
  if(o.on)for(let i=0;i<N;i++)if(b[i]||dst.includes(i))h+=hx(i,4.97,'tap',` data-dt="${i}" role="button" tabindex="0" aria-label="${b[i]?EM[ty(b[i])]+(sd(b[i])==v?'':' ⚔️'):'→'}${b[N]==i?' 🦪':''} ${HX[P(i)][0]+4}-${4-HX[P(i)][1]}"`);
  return h+'</svg>'},
 hand(h,me,o){o=o||{};const L=[0,1,2,3].filter(t=>h[t]),g=o.on?'button':'span';return `<div class="dmh ${me?'a':'b'}">${L.length?L.map(t=>`<${g} class="dmhp ${o.sel===-1-t?'sel':''}" ${o.on?`data-dh="${t}" aria-label="${EM[t]} ×${h[t]}"`:''}><i>${EM[t]}</i>${h[t]>1?`<b>${h[t]}</b>`:''}</${g}>`).join(''):''}</div>`},
 bar(g,t,k,me){const now=nowH(),ms=left(g,t,k,now),act=opn(t,k);return `<div class="dmbar ${act?'on':''}"><i class="dmd ${me?'a':'b'}"></i><span class="dmn">${this.nm(g,t.p[k])}</span><span class="dmok">${live(t)&&!act?'✓':''}</span>${g.ck&&t.p[k]!=BOT?`<b class="dmck ${ms<3e4?'low':''}" dir="ltr" ${act?`data-mck="${ms}" data-mcw="${Math.max(0,g.t0+t.at-now)}"`:''}>${clkT(ms)}</b>`:''}</div>`},
 /* grande mer = celle où le camp v doit jouer (duel fini : celle de la perle gagnante) ; petite = l'autre */
 duo(g,t,v,o){o=o||{};let A=live(t)?seaOf(t,v):t.L.findIndex(l=>l&&l.n==t.k-1&&l.w);if(A<0)A=0;const S=1-A;
  return `${this.bar(g,t,1-v,false)}<div class="dmm">${this.hand(t.h[A][1-v],0)}${this.svg(t.b[A],v,A,{...o,l:t.L[A]})}${this.hand(t.h[A][v],1,{on:o.on,sel:o.sel})}</div>${this.bar(g,t,v,true)}${o.mid||''}
  <div class="dmo"><div class="dmos">${this.svg(t.b[S],v,S,{l:t.L[S]})}</div><div class="dmoi"><b>${GT('dmS'+S)}</b>${live(t)&&o.mid?`<small>${GT('dmOth')}</small>`:''}<div class="dmoh">${this.hand(t.h[S][1-v],0)}${this.hand(t.h[S][v],1)}</div></div></div>`},
 why(g,t,m){const k=t.p.indexOf(m),w=t.w==.5?'d':k<0?'x':t.w==k?'w':'l';return `<p class="dmres ${w}">${w=='x'?`🏆 ${this.nm(g,t.p[t.w])}`:GT('dmR_'+w)} · <span class="dmy">${GT('dmY_'+t.y)}</span>${k>=0?` <b class="tpt" dir="ltr">+${t.g[k]}</b>`:''}</p>`},
 /* progrès : grade et moment clé */
 prog(g,t,m){const k=t.p.indexOf(m),z=g.ss[m];if(k<0||!z)return'';const i=gr(z.e),o=gr(z.e-t.de[k]),lo=i?GRD[i-1]:700,pc=i<5?Math.max(4,Math.min(100,100*(z.e-lo)/(GRD[i]-lo))):100,x=t.x[k];
  return `<div class="dmgp"><span class="dmgi">${GRI[i]}</span><div><b>${GT('dmG'+i)}</b>${i>o?` <em>${GT('dmUp')}</em>`:''}<span class="dmgb" dir="ltr"><i style="width:${pc.toFixed(0)}%"></i></span></div><b class="dmde ${t.de[k]<0?'n':''}" dir="ltr">${t.de[k]>=0?'+':'−'}${Math.abs(t.de[k])}</b></div>
  <div class="dmkm"><h4>🎬 ${GT('dmKm')}</h4>${x?`<p>${GT('dmKm'+x.y)}</p><div class="dmkb">${this.svg(x.b,k,x.B,{ars:[[x.m,'bad'],[x.o,'good']]})}</div><p class="dmkl"><span class="bad">●</span> ${GT('dmKa')} <span class="good">●</span> ${GT('dmKb')}</p>`:`<p>${GT('dmKm0')}</p>`}</div>`},
 rk(s){const g=s.game,L=[...s.order].sort((a,b)=>(g.sc[b]||0)-(g.sc[a]||0)||(g.ss[b]||{}).c-(g.ss[a]||{}).c);let r=0,pv=null;return L.map((p,i)=>{if(g.sc[p]!==pv){r=i;pv=g.sc[p]}return[p,r]})},
 view(s){const g=s.game,m=meN(),R=this;
  if(g.ss[m]&&g.ss[m].r.length)try{localStorage.setItem('terra:dmE',g.ss[m].e)}catch(e){}
  if(g.st=='h'){const T=R.rk(s),t=g.tb[bIdx(g,m)];return{html:`<div class="card c"><h3>${GT('dmSt',{a:g.r+1,b:g.n})}</h3><div class="dmrk">${T.map(([p,r],i)=>`<div class="dmrr ga ${p==m?'me':''}" ${dl(Math.min(i,12),.1)}>${gMedal(r)}<span class="dmn">${R.nm(g,p)}</span><span class="dmrd">${(g.ss[p]||{r:[]}).r.map(x=>`<i class="${x}"></i>`).join('')}</span><b>${g.sc[p]||0}</b></div>`).join('')}</div>${t?R.prog(g,t,m):''}</div>`,
    bind(){const b=$('.dmrk'),e=$('.dmrr.me');if(b&&e&&GV.dmsc!==g.k){GV.dmsc=g.k;b.scrollTop=e.offsetTop-b.offsetTop-b.clientHeight/2}}}}
  const mi=bIdx(g,m),mt=g.tb[mi],pl=mt&&live(mt);
  if(pl){const v=mt.p.indexOf(m),B=seaOf(mt,v),b=mt.b[B],h=mt.h[B][v],my=!mt.m[v],key=g.k+'.'+mt.k;
   const y0=GV.dmy;if(y0&&y0.k==g.k&&y0.gid==s.gid&&y0.t.k>mt.k&&String(y0.t.p)==String(mt.p)){if(y0.n!==s.epoch+'.'+s.v){y0.n=s.epoch+'.'+s.v;const c=y0.t;setTimeout(()=>{try{gs({sy:c})}catch(e){}},400)}}else GV.dmy={k:g.k,gid:s.gid,t:JSON.parse(JSON.stringify(mt))};
   if(GV.dmk!==key){GV.dmk=key;GV.dms=null}
   let sel=GV.dms;if(sel!=null&&(sel>=0?!b[sel]:!h[-1-sel]))sel=GV.dms=null;
   const mine=sel!=null&&(sel<0||sd(b[sel])==v),dst=sel==null?[]:sel<0?ALL.filter(i=>!b[i]&&i!=b[N]):dests(b,sel),thr=new Set(),pd=near(b,1-v);if(pd)thr.add(b[N]);
   for(let i=0;i<N;i++)if(b[i]&&sd(b[i])==v&&(GV.dmt||i==b[N])&&hitBy(b,i,1-v))thr.add(i);
   const T=sel==null?-1:sel<0?-1-sel:ty(b[sel]),msg=!my?`✓ ${GT('dmDone')}`:sel!=null?`${EM[T]} ${GT(sel<0?'dmDr':'dmM'+(sel==b[N]?4:T))}`:pd?`🦪 ${GT('dmPd')}`:GT(mt.k<2?'dmGo0':'dmGo');
   const mid=`<p class="dmmsg ${pd&&my&&sel==null?'al':''}" aria-live="polite">${msg}</p><div class="dmbt"><button class="ghost ${GV.dmt?'sel':''}" id="dmth" aria-pressed="${!!GV.dmt}">⚠️ ${GT('dmTh')}</button><button class="ghost" id="dmq">🏳️ ${GT('dmQ')}</button></div>`;
   return{html:`<div class="card c dmc">${R.duo(g,mt,v,{on:my,sel,dst:my?dst:[],thr,pm:!my&&Array.isArray(mt.m[v])&&mt.m[v][0]!=99?mt.m[v]:null,mid})}</div>`,
    hint:my?GT('dmYou'):GT('dmWait',{n:mt.p[1-v]==BOT?`<b>🦑 ${GT('dmK')}</b>`:B_(mt.p[1-v])}),mine:my,
    bind(){if(GV.dmeS!==s.gid&&!g.ss[m].r.length){GV.dmeS=s.gid;if(eloMe()!=g.ss[m].e)gs({el:eloMe()})}
     if(GV.dmsn!==key){const f=GV.dmsn==null;GV.dmsn=key;const l=mt.L[B];if(!f&&l)try{ftone(l.c?[[300,0,.07],[200,.07,.12]]:[[523,0,.05],[660,.05,.07]])}catch(e){}}
     const tap=i=>{if(!my)return;if(mine&&dst.includes(i)){const n=mt.k,f=sel;GV.dms=null;gs({m:[f,i],n});return}GV.dms=GV.dms===i||!b[i]?null:i;render()};
     $$('[data-dt]').forEach(e=>{e.onclick=()=>tap(+e.dataset.dt);e.onkeydown=x=>{if(x.key=='Enter'||x.key==' '){x.preventDefault();tap(+e.dataset.dt)}}});
     $$('[data-dh]').forEach(e=>e.onclick=()=>{const x=-1-e.dataset.dh;GV.dms=GV.dms===x?null:x;render()});
     $('#dmth').onclick=()=>{GV.dmt=GV.dmt?0:1;render()};$('#dmq').onclick=()=>ask(GT('dmQa'),'🏳️ '+GT('dmQ')).then(v=>v&&gs({q:1}))}}}
  /* duel fini, ou spectateur : on regarde les autres */
  const lv=g.tb.map((t,i)=>i).filter(i=>live(g.tb[i]));let w=GV.dmw&&GV.dmw[0]==g.k&&g.tb[GV.dmw[1]]?GV.dmw[1]:null;if(w==null)w=mt?mi:lv[0]??0;
  const t=g.tb[w],v=t.p.includes(m)?t.p.indexOf(m):0;
  return{html:`<div class="card c dmc">${live(t)?'':R.why(g,t,m)}${w==mi&&!live(t)?R.prog(g,t,m):''}${g.tb.length>1?`<div class="dmls">${g.tb.map((x,i)=>`<button class="${i==w?'sel':''} ${live(x)?'lv':''}" data-dw="${i}">${x.p.map((p,k)=>`<span class="${x.w==k?'w':''}">${p==BOT?'🦑':DT(p)+esc(p)+(x.w==k?' 🏆':'')}</span>`).join(' ⚔️ ')}</button>`).join('')}</div>`:''}${R.duo(g,t,v)}</div>`,
   hint:lv.length?GTn('dmLv',lv.length):'…',mine:false,bind(){$$('[data-dw]').forEach(b=>b.onclick=()=>{GV.dmw=[g.k,+b.dataset.dw];render()})}}},
 /* trophées : un différent par personne tant que possible */
 tro(s){const g=s.game,P=s.order.filter(p=>g.ss[p]&&g.ss[p].n>2),f=(z,k)=>{const n=z.n||1,s=z.ms/n/1e3;return{up:z.up*9,my:z.my*3,kl:z.c/n,pa:z.dr/n,gi:z.bl/n,es:s,ec:1/(1+s),ce:z.q/n,fu:z.km/n}[k]},KS=['up','my','kl','pa','gi','es','ec','ce','fu'],O={},L=[];
  KS.forEach(k=>{const a=P.map(p=>f(g.ss[p],k)),av=a.reduce((x,y)=>x+y,0)/(a.length||1);P.forEach((p,i)=>{if(a[i]>0)L.push([a[i]/(av||1)+(k=='up'||k=='my'?.4:0),p,k])})});L.sort((a,b)=>b[0]-a[0]);
  for(let r=0;r<5;r++){const U=new Set();L.forEach(([v,p,k])=>{if(!O[p]&&!U.has(k)&&(v>1||r)){O[p]=k;U.add(k)}})}return O},
 endView(s){const g=s.game,R=this,m=meN(),O=R.tro(s),TE={up:'🩹',my:'👓',kl:'🧲',pa:'🪂',gi:'🎁',es:'🐌',ec:'⚡',ce:'🧠',fu:'💨'},t=g.tb&&g.tb[bIdx(g,m)];try{if(g.ss[m]&&g.ss[m].r.length)localStorage.setItem('terra:dmE',g.ss[m].e)}catch(e){}
  return `<div class="dmpf">${R.rk(s).filter(([p])=>O[p]).map(([p],i)=>`<div class="dmpr ga ${p==m?'me':''}" ${dl(Math.min(i,10),.4)}><span class="dmpe">${TE[O[p]]}</span><span class="dmpx"><span class="dmn">${R.nm(g,p)}</span><small><b>${GT('dmT_'+O[p])}</b> · ${GT('dmTd_'+O[p])}</small></span><span class="dmpn" dir="ltr">🎯 ${Math.round(100*g.ss[p].q/(g.ss[p].n||1))}%</span></div>`).join('')}</div><p class="mut dmlg">🎯 ${GT('dmAc')}</p>${t&&!live(t)?R.prog(g,t,m):''}`}};
const B_=n=>typeof B=='function'?B(n):n;
/* heure de l'hôte vue d'ici ; pendules tenues à jour sans redessiner */
const nowH=()=>{try{return (st.updatedAt||Date.now())+(Date.now()-(isHost?st.updatedAt||Date.now():RCV||Date.now()))}catch(e){return Date.now()}};
const clkT=ms=>{const s=Math.ceil(ms/1000);return ms<1e4?(ms/1000).toFixed(1):Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
if(typeof document!='undefined')setInterval(()=>{document.querySelectorAll('[data-mck]').forEach(e=>{if(e._t==null)e._t=performance.now();const ms=Math.max(0,+e.dataset.mck-Math.max(0,performance.now()-e._t-(+e.dataset.mcw||0))),x=clkT(ms);if(e.textContent!==x){e.textContent=x;e.classList.toggle('low',ms<3e4)}})},200);

/* ---------- guide animé ---------- */
const tR=[3,4,3,4],tH=(x,y,r)=>[0,1,2,3,4,5].map(k=>(x+r*Math.sin(k*Math.PI/3)).toFixed(1)+','+(y-r*Math.cos(k*Math.PI/3)).toFixed(1)).join(' '),tP=(cx,q,r)=>[cx+(q-(tR[r]-1)/2)*30,58+26*r],
 tq=(cx,c)=>`<svg class="tub" viewBox="0 0 300 180">${tR.map((n,r)=>[...Array(n).keys()].map(q=>{const p=tP(cx,q,r);return `<polygon points="${tH(p[0],p[1],16.4)}" style="fill:${r==3?'#f2cf86':c};fill-opacity:${r==3?.95:.6};stroke:none"/>`}).join('')).join('')}</svg>`,
 ta=(q,r)=>tP(73,q,r),tb=(q,r)=>tP(227,q,r),t2=()=>tq(73,'#2f8ea6')+tq(227,'#c0567a'),te=(p,h,d,c,x)=>TU.e(p[0],p[1],h,d,c||'p',x),tm=(a,b,h,d,c,x)=>TU.mv(a[0],a[1],b[0],b[1],h,d,c||'',x||''),tE='<i class="dmpt"></i>';
GAMES.dmr.tut=[
 {k:'tu_dm1',d:8,s:()=>t2()+TU.mv(73,22,73,22,TU.av(0,false),0,'o','--o:2.8s')+TU.mv(227,22,227,22,TU.av(1,false),0,'o','--o:2.8s')+tm(ta(0,3),ta(0,2),'🦀',.8)+tm(tb(3,1),tb(2,2),'🪼',.8)+TU.e(150,100,'🔄',2,'p big')+TU.mv(73,22,227,22,TU.av(0,false),2.8,'','--op0:0')+TU.mv(227,22,73,22,TU.av(1,false),2.8,'','--op0:0')},
 {k:'tu_dm2',d:9,s:()=>TU.mv(40,45,75,45,'🦀',.4,'big')+TU.mv(165,45,235,45,'🐬',1.2,'big')+TU.e(200,45,'🪨',1,'p')+TU.mv(40,110,125,110,'🦈',2.2,'big')+TU.e(150,110,'🪨',0,'')+TU.e(235,110,'🪼',3,'p big o','--o:4.6s')+TU.mv(190,110,235,110,'🦀',3.6,'o','--o:4.6s')+TU.e(235,110,'💥',4.6,'p big')},
 {k:'tu_dm3',d:8,s:()=>t2()+te(ta(1,0),'🐬',0,'a o','--o:1.6s')+tm(ta(2,3),ta(1,0),'🦈',.8)+tm(ta(1,0),[150,165],'🐬',1.7,'o','--o:3.1s')+tm([150,165],tb(1,2),'🐬',3.1,'','--op0:0')+te([245,165],TU.cd('✓','ok'),4)},
 {k:'tu_dm4',d:7,s:()=>t2()+te(tb(1,1),tE,0,'a o','--o:1.3s')+tm(tb(2,0),tb(1,1),'🦀',.5,'o','--o:1.9s')+tm(tb(1,1),tb(1,2),'🦀'+tE,1.9,'o','--op0:0;--o:2.9s')+tm(tb(1,2),tb(1,3),'🦀'+tE,2.9,'','--op0:0')+TU.e(73,22,'🏆',3.8,'p big')+TU.e(150,165,TU.pt('+10'),4.1,'p')},
 {k:'tu_dm5',d:6,s:()=>GRI.map((e,i)=>TU.e(45+42*i,60,e,.2+.3*i,'p big')).join('')+TU.e(150,125,TU.cd('🎬 ✗ → ✓','ok'),2.2,'p')}];

if(typeof document!='undefined'){const c=document.createElement('style');c.id='dmr-css';c.textContent=`
.dmb{display:block;width:100%;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.dmb text{text-anchor:middle;dominant-baseline:central;pointer-events:none}
.dmb .fr{fill:#1d6d86}.dmb.s0 .q{fill:#6dbbce}.dmb.s1 .fr{fill:#96405f}.dmb.s1 .q{fill:#eda3b3}
[data-theme=dark] .dmb.s0 .q{fill:#33849b}[data-theme=dark] .dmb.s1 .q{fill:#ad5c7c}[data-theme=dark] .dmb.s1 .fr{fill:#7a3350}.dmb .fm{fill:#f0a93a}.dmb .fo{fill:#7a54d8}
.gw .dmb .q.hm{fill:#ffd98a}.gw .dmb .q.ho{fill:#b9a4ee}[data-theme=dark] .gw .dmb .q.hm,[data-theme=dark] .dmb .q.hm{fill:#c79b4b}[data-theme=dark] .gw .dmb .q.ho,[data-theme=dark] .dmb .q.ho{fill:#6a54a6}
.dmb .pe{fill:#fff8fb;stroke:#b98bd0;stroke-width:.45;filter:drop-shadow(0 0 1.2px #fff);pointer-events:none}.dmb .pg{fill:#ffd9ee;stroke:none!important;pointer-events:none}.dmpt{display:inline-block;width:15px;height:15px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#ffe3f2 55%,#c9a0dc);box-shadow:0 0 7px #fff;vertical-align:super}
.dmb .last{stroke:#fff;stroke-width:.7;stroke-opacity:.9}
.dmb .sel{fill:#fff;fill-opacity:.35;stroke:#fff;stroke-width:.7;pointer-events:none}.dmb .dot{fill:#fff;stroke:#0d3a4a;stroke-width:.4;pointer-events:none}.dmb .hit{fill:none;stroke:#e5322d;stroke-width:1.1;pointer-events:none}
.dmb .tap{fill:transparent;cursor:pointer;outline:none}.dmb .tap:focus-visible{stroke:#fff;stroke-width:.9}@media (hover:hover){.dmb .tap:hover{fill:#fff;fill-opacity:.14}}
.dmb .pc{pointer-events:none}.dmb .pc circle:first-child{stroke-width:.7}.dmb .pc.a circle:first-child{fill:#ffb52e;stroke:#a86400}.dmb .pc.b circle:first-child{fill:#7a54d8;stroke:#3f2494}
.dmb .pc.pr circle:first-child{stroke:#fff;stroke-width:1}.dmb .e{font-size:4.9px}.dmb .hit.go{stroke:#fff}.dmb .gh{opacity:.6}
.dmb .pc.thr circle:first-child{stroke:#e5322d;stroke-width:1.3;animation:dmthr .6s ease-in-out infinite alternate}@keyframes dmthr{to{stroke-opacity:.3}}
.dmb .ar{stroke:#fff;stroke-width:1.1;stroke-dasharray:1.6 1.2;pointer-events:none}.dmb .ae{fill:none;stroke:#fff;stroke-width:1;pointer-events:none}
.dmb .bad{stroke:#e5322d;stroke-dasharray:none}.dmb .good{stroke:#19b26b;stroke-dasharray:none;stroke-width:1.5}
${[0,1,2,3].map(i=>`.dmb .mv.z${i}{animation:dmmv${i} .42s cubic-bezier(.3,1.2,.5,1) both}@keyframes dmmv${i}{from{transform:translate(var(--dx),var(--dy))}}.dmb .gone.z${i}{animation:dmgo${i} .5s .24s ease both}@keyframes dmgo${i}{to{opacity:0;transform:translateY(4px)}}.dmb .dp.z${i}{animation:dmdp${i} .45s cubic-bezier(.3,1.4,.5,1) both}@keyframes dmdp${i}{from{opacity:0;transform:translateY(-9px)}}`).join('')}
.dmm{max-width:400px;margin:4px auto}.dmbar{display:flex;align-items:center;gap:8px;max-width:400px;margin:0 auto;padding:5px 10px;border-radius:12px;border:2px solid transparent;min-height:38px}
.dmbar.on{border-color:var(--gold,#e8a33a);background:color-mix(in srgb,var(--gold,#e8a33a) 12%,transparent)}.dmbar .dot{display:none}
.dmd{width:14px;height:14px;border-radius:50%;flex:none;border:2px solid}.dmd.a{background:#ffb52e;border-color:#a86400}.dmd.b{background:#7a54d8;border-color:#3f2494}
.dmn{display:inline-flex;align-items:center;gap:6px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dmgr{font-style:normal;font-size:15px}
.dmok{margin-inline-start:auto;color:var(--okt);font-weight:900}.dmck{font:600 20px Fredoka,Nunito,Rubik,sans-serif;font-variant-numeric:tabular-nums;min-width:54px;text-align:end}.dmck.low{color:var(--bad,#d9534f)}
.dmh{display:flex;justify-content:center;gap:7px;flex-wrap:wrap}.dmm .dmh.a{min-height:46px;align-items:center;margin-top:6px}.dmm .dmh.b{min-height:28px;align-items:center;margin-bottom:4px}
.gw .dmhp{position:relative;display:grid;place-items:center;border-radius:50%;width:25px;height:25px;padding:0;margin:0;font-size:13px;line-height:1;box-shadow:none;min-width:0;min-height:0}.dmhp i{font-style:normal}.gw .dmh.a .dmhp{background:#ffb52e;border:2px solid #a86400}.gw .dmh.b .dmhp{background:#7a54d8;border:2px solid #3f2494}
.dmhp b{position:absolute;inset-inline-end:-6px;bottom:-5px;background:#fff;color:#123;border-radius:99px;font:800 10px/1.4 Nunito,Rubik,sans-serif;padding:0 4px}
.gw button.dmhp{width:42px;height:42px;font-size:22px;cursor:pointer}.gw button.dmhp.sel{outline:3px solid #fff;box-shadow:0 0 0 6px var(--gold,#e8a33a)}
.dmmsg{min-height:21px;margin:5px 0 7px;font:700 14.5px Nunito,Rubik,sans-serif}.dmmsg.al{color:var(--bad,#d9534f)}
.dmbt{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}.dmbt button{padding:6px 14px;font-size:13.5px;border-radius:99px}
.dmo{display:flex;align-items:center;gap:12px;max-width:400px;margin:12px auto 0;padding:8px;border-radius:14px;background:var(--paper2);text-align:start}.dmos{width:46%;flex:none}.dmoi{min-width:0;display:grid;gap:3px}.dmoi small{color:var(--mut);font-size:12.5px;line-height:1.25}.dmoh{display:grid;gap:5px;justify-items:start;margin-top:4px}
.dmres{font:600 18px Fredoka,Nunito,Rubik,sans-serif;margin:0 0 8px}.dmy{font:600 14px Nunito,Rubik,sans-serif;color:var(--mut)}
.dmgp{display:flex;align-items:center;gap:10px;max-width:400px;margin:10px auto;padding:8px 12px;border-radius:14px;background:var(--paper2);text-align:start}.dmgp>div{flex:1;min-width:0}.dmgi{font-size:28px}.dmgp em{color:var(--okt);font:800 12px Nunito,Rubik,sans-serif}
.dmgb{display:block;height:8px;border-radius:9px;margin-top:4px;overflow:hidden;background:color-mix(in srgb,var(--mut) 25%,transparent)}.dmgb i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#2fa894,#ffb52e)}.dmde{font:600 18px Fredoka,Nunito,Rubik,sans-serif;color:var(--okt)}.dmde.n{color:var(--bad,#d9534f)}
.dmkm{max-width:400px;margin:8px auto;padding:10px 12px;border-radius:14px;border:2px dashed var(--edge2)}.dmkm h4{margin:0 0 4px;font:600 16px Fredoka,Nunito,Rubik,sans-serif}.dmkm p{margin:2px 0 8px;font-size:14px}.dmkb{width:min(230px,70%);margin:0 auto}.dmkm .dmkl{font-size:12.5px;margin:6px 0 0}.dmkl .bad{color:#e5322d}.dmkl .good{color:#19b26b;margin-inline-start:10px}
.dmls{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:12px 0;max-height:236px;overflow:auto;padding:3px}.dmls button{font:600 13px Nunito,Rubik,sans-serif;padding:6px 10px;border-radius:10px;opacity:.65}.dmls button.lv{opacity:1}.dmls button>span{display:inline-block;white-space:nowrap;max-width:100%}.dmls .w{font-weight:900}
.dmrk{display:grid;gap:5px;max-height:380px;overflow:auto}.dmrr,.dmpr{display:flex;align-items:center;gap:8px;padding:5px 10px;border-radius:12px;background:var(--paper2);text-align:start}.dmrr.me,.dmpr.me{outline:2px solid var(--gold,#e8a33a);outline-offset:-2px}
.dmrr .gmdl{width:28px;height:28px;flex:none}.dmrr>b{font:600 18px Fredoka,Nunito,Rubik,sans-serif;min-width:28px;text-align:end}.dmrd{margin-inline-start:auto;display:flex;gap:4px}.dmrd i{width:10px;height:10px;border-radius:50%;background:var(--mut);opacity:.45}.dmrd .w{background:#2aa36b;opacity:1}.dmrd .l{background:#d9534f;opacity:1}
.dmpf{display:grid;gap:6px;margin-top:14px;max-height:460px;overflow:auto}.dmpe{font-size:26px}.dmpx{flex:1;min-width:0;display:grid}.dmpx small{font-size:12.5px;color:var(--mut);line-height:1.3}.dmpx small b{color:var(--txt)}.dmpn{font:700 12.5px Nunito,Rubik,sans-serif;white-space:nowrap}.dmlg{font-size:12px;margin-top:6px}
@media (max-width:430px){.dmc{padding-inline:8px}}
@media (prefers-reduced-motion:reduce){.dmb *{animation:none!important}.dmb .gone{display:none}}
`;document.head.appendChild(c)}
})();
