/* =====================================================================
   🔱 LES DEUX MERS — fiche (duel façon échecs sur deux plateaux liés, tournoi de 2 à 30)
   Un duel = deux mers 6×6, même départ dans les deux, tiré au sort (aucune pièce attaquée au 1er coup, symétrie centrale).
   À chaque tour les deux jouent EN MÊME TEMPS, chacun dans une mer, puis échangent. Chaque mer alterne donc normalement, et
     chacun commence dans l'une des deux : la situation est rigoureusement la même pour les deux → aucun avantage à
     commencer, par construction. Pas d'ouvertures : le départ change à chaque duel.
   Pièces : 🦀 1 case orthogonale · 🐬 saut en L · 🐠 diagonales · 🦈 lignes droites · 🐙 roi, 1 case partout.
   LE LIEN : une pièce prise dans une mer rejoint ma réserve dans l'AUTRE ; la poser sur une case vide vaut un coup.
   Fin : premier roi pris, n'importe où (les deux au même tour : égalité). Sécurité : 120 tours, puis valeur des pièces.
   Pendule 3 min + 4 s par coup (× réglage de l'hôte). Tournoi : scores proches ensemble, pas de revanche tant que possible,
     🦑 le Kraken (IA, niveau adapté) si le nombre est impair. Victoire 10, égalité 5, défaite = 1 pour 2 prises (5 max).
   Progresser : 🎬 le coup le plus coûteux de chacun est montré avec le meilleur coup (act → rank) ; grade (façon Élo)
     gardé sur l'appareil (terra:dmE). Rire : trophées de fin, un par personne.
   SIM (.sim/dm.js) : un coup d'avance de plus gagne 88 % puis 90 % des duels (le niveau décide) ; 36 tours en moyenne (14-60), 23 prises, 19 poses,
     2 à 4 % d'égalités, environ 33 coups possibles à chaque tour.
   ===================================================================== */
(function(){
const W=typeof window!='undefined'?window:globalThis,GAMES=W.GAMES,GI18N=W.GI18N,GT=W.GT,GTn=W.GTn,X=W.GKit;if(!GAMES||!X)return;
const {gWait,gWt,gJn,gs,meN,DT,dl,GV,gMedal,TU}=X;
/* ---------- textes ---------- */
const KS=`n_dmr d_dmr r_dmr dmr1T dmr1 dmr1D dmr10 dmK dmS0 dmS1 dmOth dmM0 dmM1 dmM2 dmM3 dmM4 dmDr dmGo0 dmGo dmPd dmDone dmYou dmWait dmTh dmQ dmQa dmLv dmR_w dmR_l dmR_d dmY_k dmY_b dmY_c dmY_t dmY_q dmY_f dmSt dmG0 dmG1 dmG2 dmG3 dmG4 dmG5 dmUp dmKm dmKmK dmKmD dmKmP dmKm0 dmKa dmKb dmAc dmT_up dmTd_up dmT_my dmTd_my dmT_kl dmTd_kl dmT_pa dmTd_pa dmT_gi dmTd_gi dmT_es dmTd_es dmT_ec dmTd_ec dmT_ce dmTd_ce dmT_fu dmTd_fu tu_dm1 tu_dm2 tu_dm3 tu_dm4 tu_dm5 lg_dmrU lg_dmrP`.split(' ');
/* une ligne par clé, dans l'ordre de KS */
const TX={
fr:`Les Deux Mers
Comme les échecs, sur deux mers à la fois : ce que tu prends ici te sert là-bas
Deux mers, un seul duel. Vous jouez en même temps, chacun dans une mer, puis vous échangez. Une pièce prise dans une mer devient la tienne dans l'autre. Le premier roi 🐙 capturé, où que ce soit, fait gagner.
🔱 Format
Un seul duel (≈ 6 min)
Sinon : un tournoi de 3 à 5 duels selon le nombre, tout le monde joue en même temps.
Tournoi
Kraken
Mer bleue
Mer de corail
Tu joueras ici au prochain tour.
avance d'une case, jamais en diagonale
saute en L, comme un cavalier
file en diagonale
file tout droit, comme une tour
ton roi : une case dans tous les sens
touche une case vide pour la poser
Touche une pièce pour voir ses coups.
Joue une pièce, ou pose une prise.
Ton roi est menacé !
Coup joué. Regarde ta prochaine mer…
À toi de jouer
{n} réfléchit…
Menaces
Abandonner
Abandonner ce duel ?
{v} duel en cours|{v} duels en cours
🏆 Gagné !
Perdu
Égalité
roi capturé
les deux rois capturés en même temps
limite de coups, les pièces ont décidé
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
Le roi adverse était à prendre… et personne ne l'a vu !
Ce coup laissait ton roi sans défense.
Ce coup t'a coûté cher. Il y avait bien mieux.
Aucune grosse erreur. Impressionnant.
ton coup
ce que le Kraken aurait joué
justesse des coups
Increvable
a gagné un duel quasi perdu
Besoin de lunettes
est passé à côté d'un roi à prendre
Kleptomane
prend tout ce qui traîne
Parachutiste
lâche des pièces du ciel sans prévenir
Distributeur gratuit
offre ses pièces, servez-vous
Tortue marine
prend son temps, et le vôtre
Doigts de feu
joue avant de réfléchir
Cerveau géant
trouve presque toujours le bon coup
Roi en cavale
son roi a fait beaucoup de sport
Deux mers, un duel. Vous jouez en même temps, chacun dans la sienne, puis vous échangez.
🦀 une case tout droit, 🐬 en L, 🐠 en diagonale, 🦈 en ligne droite. Le roi 🐙 avance d'une case.
Une pièce prise dans une mer devient la tienne dans l'autre. Pose-la où tu veux !
Capture un roi 🐙, dans n'importe quelle mer, et tu gagnes le duel.
Après chaque duel, vois le coup qui a tout changé. Progresse et monte en grade !
{a} a gagné un duel des Deux Mers quasi perdu
{a} a gagné tous ses duels aux Deux Mers`,
en:`Two Seas
Like chess, on two seas at once: what you capture here helps you over there
Two seas, one duel. You both play at the same time, each in one sea, then you swap. A piece captured in one sea becomes yours in the other. The first king 🐙 captured, anywhere, wins.
🔱 Format
A single duel (≈ 6 min)
Otherwise: a tournament of 3 to 5 duels depending on group size, everyone plays at once.
Tournament
Kraken
Blue sea
Coral sea
You play here next turn.
moves one space, never diagonally
jumps in an L, like a knight
glides diagonally
glides straight, like a rook
your king: one space in any direction
tap an empty space to drop it
Tap a piece to see its moves.
Move a piece, or drop a captured one.
Your king is under attack!
Move played. Look at your next sea…
Your move
{n} is thinking…
Threats
Resign
Resign this duel?
{v} duel still going|{v} duels still going
🏆 You won!
You lost
Draw
king captured
both kings captured at the same time
move limit, the pieces decided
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
The other king was there for the taking… and nobody noticed!
This move left your king defenceless.
This move cost you a lot. There was something much better.
No big mistake. Impressive.
your move
what the Kraken would play
move accuracy
Unsinkable
won a duel that looked lost
Needs glasses
missed a king that was right there
Kleptomaniac
grabs anything lying around
Paratrooper
drops pieces from the sky without warning
Free samples
gives pieces away, help yourself
Sea turtle
takes their time, and yours
Lightning fingers
plays first, thinks later
Giant brain
almost always finds the right move
King on the run
that king got plenty of exercise
Two seas, one duel. You play at the same time, each in your own, then you swap.
🦀 one space straight, 🐬 in an L, 🐠 diagonally, 🦈 in a straight line. The king 🐙 moves one space.
A piece captured in one sea becomes yours in the other. Drop it wherever you like!
Capture a king 🐙, in either sea, and you win the duel.
After each duel, see the move that changed everything. Improve and climb the ranks!
{a} won a Two Seas duel that looked lost
{a} won every Two Seas duel`,
es:`Dos Mares
Como el ajedrez, en dos mares a la vez: lo que capturas aquí te sirve allí
Dos mares, un solo duelo. Jugáis a la vez, cada cual en un mar, y luego cambiáis. Una pieza capturada en un mar pasa a ser tuya en el otro. El primer rey 🐙 capturado, donde sea, da la victoria.
🔱 Formato
Un solo duelo (≈ 6 min)
Si no: un torneo de 3 a 5 duelos según el grupo, todo el mundo juega a la vez.
Torneo
Kraken
Mar azul
Mar de coral
Jugarás aquí en el próximo turno.
avanza una casilla, nunca en diagonal
salta en L, como un caballo
va en diagonal
va en línea recta, como una torre
tu rey: una casilla en cualquier dirección
toca una casilla vacía para ponerla
Toca una pieza para ver sus jugadas.
Mueve una pieza o pon una capturada.
¡Tu rey está amenazado!
Jugada hecha. Mira tu próximo mar…
Te toca
{n} está pensando…
Amenazas
Abandonar
¿Abandonar este duelo?
{v} duelo en curso|{v} duelos en curso
🏆 ¡Victoria!
Derrota
Empate
rey capturado
los dos reyes capturados a la vez
límite de jugadas, han decidido las piezas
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
El rey rival estaba servido… ¡y nadie lo vio!
Esta jugada dejaba a tu rey sin defensa.
Esta jugada te salió cara. Había algo mucho mejor.
Ningún error grave. Impresionante.
tu jugada
lo que habría jugado el Kraken
precisión de las jugadas
A flote contra todo
ganó un duelo casi perdido
Necesita gafas
no vio un rey que estaba ahí mismo
Cleptomanía
se lleva todo lo que pilla
Paracaidismo
suelta piezas del cielo sin avisar
Muestras gratis
regala sus piezas, sírvanse
Tortuga marina
se toma su tiempo, y el vuestro
Dedos de fuego
juega antes de pensar
Cerebro gigante
casi siempre encuentra la buena jugada
Rey a la fuga
su rey ha hecho mucho deporte
Dos mares, un duelo. Jugáis a la vez, cada cual en el suyo, y luego cambiáis.
🦀 una casilla recto, 🐬 en L, 🐠 en diagonal, 🦈 en línea recta. El rey 🐙 avanza una casilla.
Una pieza capturada en un mar pasa a ser tuya en el otro. ¡Ponla donde quieras!
Captura un rey 🐙, en cualquier mar, y ganas el duelo.
Tras cada duelo, mira la jugada que lo cambió todo. ¡Mejora y sube de rango!
{a} ganó un duelo de Dos Mares casi perdido
{a} ganó todos sus duelos de Dos Mares`,
it:`Due Mari
Come gli scacchi, su due mari insieme: ciò che catturi qui ti serve di là
Due mari, un solo duello. Giocate nello stesso momento, ognuno in un mare, poi vi scambiate. Un pezzo catturato in un mare diventa tuo nell'altro. Il primo re 🐙 catturato, ovunque sia, dà la vittoria.
🔱 Formato
Un solo duello (≈ 6 min)
Altrimenti: un torneo da 3 a 5 duelli secondo il gruppo, si gioca tutti insieme.
Torneo
Kraken
Mare blu
Mare di corallo
Giocherai qui al prossimo turno.
avanza di una casella, mai in diagonale
salta a L, come un cavallo
fila in diagonale
fila dritto, come una torre
il tuo re: una casella in ogni direzione
tocca una casella vuota per posarlo
Tocca un pezzo per vedere le sue mosse.
Muovi un pezzo o posa una cattura.
Il tuo re è minacciato!
Mossa fatta. Guarda il tuo prossimo mare…
Tocca a te
{n} sta pensando…
Minacce
Abbandona
Abbandonare questo duello?
{v} duello in corso|{v} duelli in corso
🏆 Vittoria!
Sconfitta
Pareggio
re catturato
i due re catturati nello stesso momento
limite di mosse, hanno deciso i pezzi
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
Il re avversario era lì da prendere… e nessuno l'ha visto!
Questa mossa lasciava il tuo re senza difesa.
Questa mossa ti è costata cara. C'era di molto meglio.
Nessun grosso errore. Notevole.
la tua mossa
la mossa del Kraken
precisione delle mosse
Inaffondabile
ha vinto un duello quasi perso
Servono gli occhiali
non ha visto un re a portata di mano
Cleptomania
prende tutto quello che trova
Paracadutismo
lancia pezzi dal cielo senza avvisare
Campioni gratuiti
regala i suoi pezzi, servitevi
Tartaruga marina
si prende il suo tempo, e il vostro
Dita di fuoco
gioca prima di pensare
Cervello gigante
trova quasi sempre la mossa giusta
Re in fuga
il suo re ha fatto tanto sport
Due mari, un duello. Giocate insieme, ognuno nel suo, poi vi scambiate.
🦀 una casella dritto, 🐬 a L, 🐠 in diagonale, 🦈 in linea retta. Il re 🐙 avanza di una casella.
Un pezzo catturato in un mare diventa tuo nell'altro. Posalo dove vuoi!
Cattura un re 🐙, in un mare qualsiasi, e vinci il duello.
Dopo ogni duello, guarda la mossa che ha cambiato tutto. Migliora e sali di grado!
{a} ha vinto un duello di Due Mari quasi perso
{a} ha vinto tutti i duelli di Due Mari`,
de:`Zwei Meere
Wie Schach, auf zwei Meeren zugleich: Was du hier schlägst, hilft dir drüben
Zwei Meere, ein Duell. Ihr spielt gleichzeitig, jeder in einem Meer, dann tauscht ihr. Eine Figur, die du in einem Meer schlägst, gehört dir im anderen. Wer zuerst einen König 🐙 schlägt, egal wo, gewinnt.
🔱 Format
Nur ein Duell (≈ 6 Min.)
Sonst: ein Turnier mit 3 bis 5 Duellen je nach Gruppe, alle spielen gleichzeitig.
Turnier
Krake
Blaues Meer
Korallenmeer
Hier spielst du im nächsten Zug.
zieht ein Feld, nie diagonal
springt im L, wie ein Springer
gleitet diagonal
gleitet geradeaus, wie ein Turm
dein König: ein Feld in jede Richtung
tippe auf ein leeres Feld, um sie einzusetzen
Tippe auf eine Figur, um ihre Züge zu sehen.
Zieh eine Figur oder setz eine geschlagene ein.
Dein König wird bedroht!
Zug gemacht. Schau auf dein nächstes Meer…
Du bist am Zug
{n} überlegt…
Bedrohungen
Aufgeben
Dieses Duell aufgeben?
{v} Duell läuft noch|{v} Duelle laufen noch
🏆 Gewonnen!
Verloren
Unentschieden
König geschlagen
beide Könige gleichzeitig geschlagen
Zuglimit, die Figuren haben entschieden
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
Der gegnerische König stand bereit… und niemand hat es gesehen!
Dieser Zug ließ deinen König schutzlos.
Dieser Zug kam dich teuer zu stehen. Es gab viel Besseres.
Kein grober Fehler. Beeindruckend.
dein Zug
der Zug des Kraken
Genauigkeit der Züge
Unsinkbar
hat ein fast verlorenes Duell gewonnen
Braucht eine Brille
hat einen König direkt vor der Nase übersehen
Kleptomanie
nimmt alles mit, was herumliegt
Fallschirmsprung
lässt Figuren ohne Vorwarnung vom Himmel fallen
Gratisproben
verschenkt Figuren, bitte zugreifen
Meeresschildkröte
nimmt sich Zeit, auch eure
Feuerfinger
spielt erst, denkt später
Riesenhirn
findet fast immer den richtigen Zug
König auf der Flucht
dieser König hatte viel Bewegung
Zwei Meere, ein Duell. Ihr spielt gleichzeitig, jeder in seinem, dann tauscht ihr.
🦀 ein Feld geradeaus, 🐬 im L, 🐠 diagonal, 🦈 in gerader Linie. Der König 🐙 zieht ein Feld.
Eine Figur, die du in einem Meer schlägst, gehört dir im anderen. Setz sie ein, wo du willst!
Schlag einen König 🐙, egal in welchem Meer, und du gewinnst das Duell.
Nach jedem Duell siehst du den Zug, der alles änderte. Werde besser und steig im Rang auf!
{a} hat ein fast verlorenes Duell in Zwei Meere gewonnen
{a} hat jedes Duell in Zwei Meere gewonnen`,
ru:`Два моря
Как шахматы, но сразу на двух морях: взятое здесь пригодится там
Два моря, одна дуэль. Вы ходите одновременно, каждый в своём море, а потом меняетесь. Фигура, взятая в одном море, становится твоей в другом. Кто первым возьмёт короля 🐙, где угодно, побеждает.
🔱 Формат
Одна дуэль (≈ 6 мин)
Иначе: турнир из 3–5 дуэлей в зависимости от числа людей, все играют одновременно.
Турнир
Кракен
Синее море
Коралловое море
Здесь ты ходишь следующим ходом.
ходит на одну клетку, не по диагонали
прыгает буквой «Г», как конь
скользит по диагонали
скользит прямо, как ладья
твой король: одна клетка в любую сторону
нажми на пустую клетку, чтобы поставить
Нажми на фигуру, чтобы увидеть её ходы.
Сходи фигурой или поставь взятую.
Твой король под ударом!
Ход сделан. Смотри на следующее море…
Твой ход
{n} думает…
Угрозы
Сдаться
Сдаться в этой дуэли?
Идёт {v} дуэль|Идут {v} дуэли|Идут {v} дуэлей
🏆 Победа!
Поражение
Ничья
король взят
оба короля взяты одновременно
предел ходов, решили фигуры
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
Короля соперника можно было взять… и никто не заметил!
Этот ход оставил твоего короля без защиты.
Этот ход дорого обошёлся. Был вариант гораздо лучше.
Ни одной грубой ошибки. Впечатляет.
твой ход
ход Кракена
точность ходов
Непотопляемость
победа в почти проигранной дуэли
Нужны очки
король стоял прямо перед носом
Клептомания
берёт всё, что плохо лежит
Парашютный десант
сбрасывает фигуры с неба без предупреждения
Бесплатная раздача
дарит фигуры, угощайтесь
Морская черепаха
не торопится и никого не торопит
Огненные пальцы
сначала ходит, потом думает
Гигантский мозг
почти всегда находит верный ход
Король в бегах
этот король набегался вволю
Два моря, одна дуэль. Вы ходите одновременно, каждый в своём, потом меняетесь.
🦀 одна клетка прямо, 🐬 буквой «Г», 🐠 по диагонали, 🦈 по прямой. Король 🐙 ходит на одну клетку.
Фигура, взятая в одном море, становится твоей в другом. Ставь её куда хочешь!
Возьми короля 🐙 в любом море, и дуэль твоя.
После каждой дуэли смотри ход, который всё изменил. Расти и повышай звание!
{a}: победа в почти проигранной дуэли в «Двух морях»
{a}: победа во всех дуэлях в «Двух морях»`,
zh:`双海
像国际象棋，却同时在两片海上：在这边吃掉的子，到那边为你所用
两片海，一场对决。双方同时走子，各在一片海，然后互换。在一片海吃掉的棋子，会在另一片海变成你的。谁先在任意一片海吃掉王 🐙，谁就获胜。
🔱 赛制
只打一局（约 6 分钟）
否则：按人数进行 3 到 5 局的锦标赛，所有人同时进行。
锦标赛
海怪
蓝海
珊瑚海
下一步你在这里走。
走一格，不能斜走
跳 L 形，像马一样
沿斜线滑行
沿直线滑行，像车一样
你的王：任意方向走一格
点一个空格把它放下
点一个棋子查看它的走法。
走一个棋子，或放下吃来的子。
你的王受到威胁！
已走子。看看你的下一片海…
轮到你了
{n} 正在思考…
威胁
认输
这一局认输吗？
还有 {v} 局进行中
🏆 你赢了！
你输了
平局
王被吃
两个王同时被吃
到达步数上限，由棋子决定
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
对方的王就在那里可以吃…却没人发现！
这一步让你的王毫无防备。
这一步代价很大，其实有好得多的走法。
没有大失误，真厉害。
你的走法
海怪会这样走
走子准确度
永不沉没
赢下了几乎输掉的一局
该配眼镜了
错过了眼前的王
顺手牵羊
见什么拿什么
空降兵
不打招呼就从天而降
免费赠送
棋子随便拿，别客气
海龟
慢慢来，大家一起等
闪电手
先走再想
超级大脑
几乎总能找到好棋
逃跑的王
这位王运动量十足
两片海，一场对决。双方同时走子，各在自己的海，然后互换。
🦀 直走一格，🐬 走 L 形，🐠 斜线，🦈 直线。王 🐙 走一格。
在一片海吃掉的棋子，会在另一片海变成你的。想放哪就放哪！
在任意一片海吃掉王 🐙，就赢下这场对决。
每局之后，看看改变一切的那一步。不断进步，提升军衔！
{a} 赢下了一局几乎输掉的双海
{a} 赢下了双海的每一局`,
he:`שני הימים
כמו שחמט, בשני ימים בבת אחת: מה שתופסים כאן עוזר שם
שני ימים, דו-קרב אחד. משחקים בו-זמנית, כל אחד בים אחר, ואז מתחלפים. כלי שנתפס בים אחד עובר לצד שלך בים השני. מי שתופס ראשון מלך 🐙, בכל ים שהוא, מנצח.
🔱 מבנה
דו-קרב אחד (≈ 6 דקות)
אחרת: טורניר של 3 עד 5 דו-קרבות לפי גודל הקבוצה, כולם משחקים בו-זמנית.
טורניר
קראקן
הים הכחול
ים האלמוגים
כאן משחקים בתור הבא.
זז משבצת אחת, אף פעם לא באלכסון
קופץ בצורת L, כמו פרש
מחליק באלכסון
מחליק ישר, כמו צריח
המלך שלך: משבצת אחת לכל כיוון
נגיעה במשבצת ריקה מניחה אותו
נגיעה בכלי מראה את המהלכים שלו.
להזיז כלי, או להניח כלי שנתפס.
המלך שלך מאוים!
המהלך בוצע. מבט לים הבא…
תורך
{n} במחשבות…
איומים
כניעה
להיכנע בדו-קרב הזה?
דו-קרב {v} עדיין נמשך|{v} דו-קרבות עדיין נמשכים
🏆 ניצחון!
הפסד
תיקו
המלך נתפס
שני המלכים נתפסו באותו רגע
מגבלת מהלכים, הכלים הכריעו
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
המלך היריב חיכה שיתפסו אותו… ואף אחד לא שם לב!
המהלך הזה השאיר את המלך שלך בלי הגנה.
המהלך הזה עלה ביוקר. היה משהו טוב בהרבה.
בלי אף טעות גדולה. מרשים.
המהלך שלך
מה שהקראקן היה משחק
דיוק המהלכים
בלתי ניתן להטבעה
ניצחון בדו-קרב כמעט אבוד
צריך משקפיים
מלך עמד ממש מול העיניים
קלפטומניה
לוקחים כל מה שזז
צניחה חופשית
מפילים כלים מהשמיים בלי אזהרה
דוגמיות חינם
מחלקים כלים, נא להתכבד
צב ים
לוקחים את הזמן, גם שלכם
אצבעות אש
קודם משחקים, אחר כך חושבים
מוח ענק
כמעט תמיד מוצאים את המהלך הנכון
מלך במנוסה
המלך הזה עשה הרבה ספורט
שני ימים, דו-קרב אחד. משחקים בו-זמנית, כל אחד בים שלו, ואז מתחלפים.
🦀 משבצת אחת ישר, 🐬 בצורת L, 🐠 באלכסון, 🦈 בקו ישר. המלך 🐙 זז משבצת אחת.
כלי שנתפס בים אחד עובר לצד שלך בים השני. אפשר להניח אותו בכל מקום!
תפיסת מלך 🐙, בכל אחד מהימים, היא ניצחון בדו-קרב.
אחרי כל דו-קרב רואים את המהלך ששינה הכול. משתפרים ועולים בדרגה!
{a}: ניצחון בדו-קרב כמעט אבוד בשני הימים
{a}: ניצחון בכל הדו-קרבות בשני הימים`,
pt:`Dois Mares
Como o xadrez, em dois mares ao mesmo tempo: o que você captura aqui ajuda lá
Dois mares, um só duelo. Vocês jogam ao mesmo tempo, cada um em um mar, e depois trocam. Uma peça capturada em um mar passa a ser sua no outro. O primeiro rei 🐙 capturado, onde for, dá a vitória.
🔱 Formato
Um único duelo (≈ 6 min)
Senão: um torneio de 3 a 5 duelos conforme o grupo, todo mundo joga ao mesmo tempo.
Torneio
Kraken
Mar azul
Mar de coral
Você joga aqui na próxima vez.
anda uma casa, nunca na diagonal
salta em L, como um cavalo
desliza na diagonal
desliza reto, como uma torre
seu rei: uma casa em qualquer direção
toque numa casa vazia para colocá-la
Toque numa peça para ver as jogadas dela.
Mova uma peça ou coloque uma capturada.
Seu rei está ameaçado!
Jogada feita. Olhe o seu próximo mar…
Sua vez
{n} está pensando…
Ameaças
Desistir
Desistir deste duelo?
{v} duelo em andamento|{v} duelos em andamento
🏆 Vitória!
Derrota
Empate
rei capturado
os dois reis capturados ao mesmo tempo
limite de jogadas, as peças decidiram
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
O rei adversário estava ali… e ninguém viu!
Esta jogada deixava o seu rei sem defesa.
Esta jogada custou caro. Havia algo muito melhor.
Nenhum erro grave. Impressionante.
sua jogada
o que o Kraken jogaria
precisão das jogadas
Inafundável
ganhou um duelo quase perdido
Precisa de óculos
deixou passar um rei bem na frente
Cleptomania
leva tudo o que encontra
Paraquedismo
solta peças do céu sem avisar
Amostra grátis
dá as próprias peças, sirvam-se
Tartaruga marinha
usa o próprio tempo, e o de vocês
Dedos de fogo
joga antes de pensar
Cérebro gigante
quase sempre acha a jogada certa
Rei em fuga
esse rei fez muito exercício
Dois mares, um duelo. Vocês jogam ao mesmo tempo, cada um no seu, e depois trocam.
🦀 uma casa reto, 🐬 em L, 🐠 na diagonal, 🦈 em linha reta. O rei 🐙 anda uma casa.
Uma peça capturada em um mar passa a ser sua no outro. Coloque onde quiser!
Capture um rei 🐙, em qualquer mar, e você ganha o duelo.
Depois de cada duelo, veja a jogada que mudou tudo. Melhore e suba de patente!
{a} ganhou um duelo de Dois Mares quase perdido
{a} ganhou todos os duelos de Dois Mares`};
for(const l in TX)if(GI18N[l])TX[l].split('\n').forEach((v,i)=>GI18N[l].ui[KS[i]]=v);
/* ---------- règles pures (sans DOM) ---------- */
const Z=6,N=36,sd=v=>v>5?1:0,ty=v=>(v-1)%5,mk=(s,t)=>s*5+t+1;/* types : 0 crabe, 1 dauphin, 2 poisson, 3 requin, 4 roi */
const O4=[[1,0],[0,1],[-1,0],[0,-1]],X4=[[1,1],[-1,1],[-1,-1],[1,-1]],L8=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
const sq=(x,y)=>x>=0&&y>=0&&x<Z&&y<Z?y*Z+x:-1,ALL=[...Array(N).keys()],nb=D=>ALL.map(i=>D.map(([a,b])=>sq(i%Z+a,(i/Z|0)+b)).filter(x=>x>=0)),
 ry=D=>ALL.map(i=>D.map(([a,b])=>{const o=[];for(let k=1,j;(j=sq(i%Z+a*k,(i/Z|0)+b*k))>=0;k++)o.push(j);return o}).filter(r=>r.length)),
 NO=nb(O4),NL=nb(L8),NK=nb([...O4,...X4]),RO=ry(O4),RX4=ry(X4),STEP=[NO,NL,null,null,NK];
function dests(b,i){const v=b[i],s=sd(v),t=ty(v),o=[];
 if(t==2||t==3){for(const r of (t==2?RX4:RO)[i])for(const j of r){if(b[j]){if(sd(b[j])!=s)o.push(j);break}o.push(j)}}
 else for(const j of STEP[t][i])if(!(b[j]&&sd(b[j])==s))o.push(j);
 return o}
/* coup : [de,vers] ; de = -1-type : poser une pièce de sa réserve */
function moves(b,s,h){const o=[];for(let i=0;i<N;i++)if(b[i]&&sd(b[i])==s)for(const j of dests(b,i))o.push([i,j]);
 if(h)for(let t=0;t<4;t++)if(h[t])for(let i=0;i<N;i++)if(!b[i])o.push([-1-t,i]);return o}
const doB=(b,s,m)=>{const n=b.slice(),c=n[m[1]];n[m[1]]=m[0]<0?mk(s,-1-m[0]):n[m[0]];if(m[0]>=0)n[m[0]]=0;return[n,c]};
const hitBy=(b,i,by)=>{for(let k=0;k<N;k++)if(b[k]&&sd(b[k])==by&&dests(b,k).includes(i))return true;return false};
const kingAt=(b,s)=>b.indexOf(mk(s,4));
/* départ tiré au sort : même position dans les deux mers, symétrie centrale, rien n'est attaqué */
function setup(){for(let t=0;t<400;t++){const b=Array(N).fill(0),P=shuf([0,0,0,0,1,2,3]);const kx=Math.floor(Math.random()*Z);b[5*Z+kx]=mk(0,4);const free=shuf(ALL.filter(i=>i>=4*Z&&!b[i]));
  P.forEach((v,k)=>b[free[k]]=mk(0,v));for(let i=3*Z;i<N;i++)if(b[i])b[N-1-i]=mk(1,ty(b[i]));
  if(!moves(b,0).some(m=>b[m[1]])||t==399)return b}}
/* ---------- IA : recherche sur une mer (la réserve compte pour l'autre) ---------- */
const VAL=[100,270,270,410,0],HV=[85,250,235,350];let NOD=0;
const CEN=ALL.map(i=>{const x=i%Z-2.5,y=(i/Z|0)-2.5;return 3.5-Math.max(Math.abs(x),Math.abs(y))-Math.min(Math.abs(x),Math.abs(y))*.3});
function evalB(b,s,H){let v=0,k0=-1,k1=-1;const at=[0,0];k0=kingAt(b,0);k1=kingAt(b,1);const z0=k0<0?[]:NK[k0],z1=k1<0?[]:NK[k1];
 for(let i=0;i<N;i++){const x=b[i];if(!x)continue;const t=ty(x),q=sd(x),g=q==s?1:-1,z=q?z0:z1,w=t==4?0:t==3?14:t==0?8:11;let e=VAL[t]+(t==4?-4:5)*CEN[i],m=0;
  if(t==2||t==3){for(const r of (t==2?RX4:RO)[i])for(const j of r){m++;if(z.includes(j))at[q]+=w;if(b[j])break}}else for(const j of STEP[t][i]){m++;if(t<4&&z.includes(j))at[q]+=w}
  v+=g*(e+(t==4?0:3*m))}
 v+=at[s]-at[1-s];for(let t=0;t<4;t++)v+=HV[t]*(H[s][t]-H[1-s][t]);return v}
/* G = bilan des prises parties dans l'autre mer (vu du camp au trait) */
function nega(b,s,H,d,al,be,q,G){NOD++;if(d<=0){const e=evalB(b,s,H)+G;if(q<=0||e>=be)return e;if(e>al)al=e}
 let M=moves(b,s,d>0?H[s]:null);if(!M.length)return evalB(b,s,H)+G;if(d<=0)M=M.filter(m=>b[m[1]]);
 for(const m of M){const c=b[m[1]];m[2]=c?(ty(c)==4?1e5:VAL[ty(c)]*4-(m[0]<0?0:VAL[ty(b[m[0]])])):m[0]<0?-60+CEN[m[1]]:CEN[m[1]]}M.sort((x,y)=>y[2]-x[2]);
 let best=d<=0?al:-1e9;for(const m of M){const [n,c]=doB(b,s,m);let v;if(c&&ty(c)==4)v=9000+d*10;else{let H2=H,g=G;if(m[0]<0){H2=H.slice();H2[s]=H[s].slice();H2[s][-1-m[0]]--}if(c)g+=HV[ty(c)]*.8;v=-nega(n,1-s,H2,d-1,-be,-al,d<=0?q-1:q,-g)}
  if(v>best)best=v;if(v>al)al=v;if(al>=be)break}
 return best}
function rank(b,s,H,d,nz,ms){const t=Date.now();let R=moves(b,s,H[s]).map(m=>({m,v:0}));
 for(let k=1;k<=d;k++){const Q=[];let cut=false,top=-1e9;for(const {m} of R){const [n,c]=doB(b,s,m);let v;if(c&&ty(c)==4)v=9999;else{let H2=H,g=0;if(m[0]<0){H2=H.slice();H2[s]=H[s].slice();H2[s][-1-m[0]]--}if(c)g=HV[ty(c)]*.8;
    v=-nega(n,1-s,H2,k-1,-1e9,-(top-600),3,-g)}if(v>top)top=v;Q.push({m,v});if(ms&&Date.now()-t>ms){cut=true;break}}
  if(cut&&k>1)break;Q.sort((x,y)=>y.v-x.v);R=Q;if(cut)break}
 if(nz)R.forEach(x=>x.v+=(Math.random()-.5)*nz);return R.sort((x,y)=>y.v-x.v)}
const best=(b,s,H,d,nz,ms)=>{const R=rank(b,s,H,d,nz,ms);return R.length?R[0].m:null};
/* ---------- tournoi ---------- */
const BOT='~k',EM=['🦀','🐬','🐠','🦈','🐙'],BASE=180,INC=4,CAP=120,E0=900,EB=1100;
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
function solve(s,t){const g=s.game,kg=[0,0],got=[null,null];
 t.m.forEach((m,k)=>{if(!Array.isArray(m)||m[0]==99)return;const B=seaOf(t,k),v=m[0]<0?mk(k,-1-m[0]):t.b[B][m[0]],[n,c]=doB(t.b[B],k,m);
  if(m[0]<0)t.h[B][k][-1-m[0]]--;t.b[B]=n;t.L[B]={f:m[0],t:m[1],v,c,n:t.k};
  const z=g.ss[t.p[k]];if(z){if(m[0]<0)z.dr++;if(ty(v)==4)z.km++}
  if(c){t.c[k]++;if(z)z.c++;if(ty(c)==4)kg[k]=1;else got[k]=[1-B,ty(c)]}});
 got.forEach((x,k)=>{if(x)t.h[x[0]][k][x[1]]++});t.m=[null,null];t.k++;t.at=Date.now()-g.t0;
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
  if(a.sy){const y=a.sy,okB=b=>Array.isArray(b)&&b.length==N&&b.every(x=>x>=0&&x<=10),okH=h=>Array.isArray(h)&&h.length==2&&h.every(q=>q.length==2&&q.every(r=>r.length==4&&r.every(x=>x>=0&&x<17)));let ok=false;try{ok=st.epoch>0&&Date.now()-hostSince<45000}catch(e){}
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
 pc(i,x,v,X,Y,c,st){const T=ty(x);return `<g class="pc ${sd(x)==v?'a':'b'}${T==4?' kg':''} ${c||''}"${st?` style="${st}"`:''}><circle cx="${X(i)}" cy="${Y(i)}" r="4.2"/><text class="e" x="${X(i)}" y="${+(Y(i)+.25).toFixed(2)}">${EM[T]}</text>${T==4?`<text class="cr" x="${X(i)}" y="${+(Y(i)-4.1).toFixed(2)}">👑</text>`:''}</g>`},
 /* v : camp vu en bas ; B : mer (couleur) ; o : {on,sel,dst,thr,l dernier coup,pm coup en attente,ars flèches} */
 svg(b,v,B,o){o=o||{};const P=i=>v?N-1-i:i,X=i=>P(i)%Z*10+5,Y=i=>(P(i)/Z|0)*10+5,l=o.l,an=l?l.n%4:0,dst=o.dst||[];
  let h=`<svg class="dmb s${B}" viewBox="-1 -1.6 62 62.6" role="group" aria-label="${esc(GT('dmS'+B))}"><rect class="fr" x="-.8" y="-.8" width="61.6" height="61.6" rx="3"/>`;
  for(let i=0;i<N;i++)h+=`<rect class="q${(i%Z+(i/Z|0))%2}${l&&(l.f==i||l.t==i)?' last':''}" x="${X(i)-5}" y="${Y(i)-5}" width="10" height="10"/>`;
  if(o.sel>=0&&o.sel!=null)h+=`<rect class="sel" x="${X(o.sel)-4.6}" y="${Y(o.sel)-4.6}" width="9.2" height="9.2" rx="1.6"/>`;
  if(l&&l.c)h+=this.pc(l.t,l.c,v,X,Y,'gone z'+an);
  for(let i=0;i<N;i++)if(b[i]){const mv=l&&l.t==i;h+=this.pc(i,b[i],v,X,Y,(mv?(l.f<0?`dp z${an}`:`mv z${an}`):'')+(o.thr&&o.thr.has(i)?' thr':''),mv&&l.f>=0?`--dx:${X(l.f)-X(i)}px;--dy:${Y(l.f)-Y(i)}px`:'')}
  const ar=([f,t],c)=>(f>=0?`<line class="ar ${c}" x1="${X(f)}" y1="${Y(f)}" x2="${X(t)}" y2="${Y(t)}"/>`:this.pc(t,mk(v,-1-f),v,X,Y,'gh'))+`<circle class="ae ${c}" cx="${X(t)}" cy="${Y(t)}" r="4.5"/>`;
  if(o.pm)h+=ar(o.pm,'');(o.ars||[]).forEach(([m,c])=>h+=ar(m,c));
  dst.forEach(i=>h+=b[i]?`<rect class="hit" x="${X(i)-4.4}" y="${Y(i)-4.4}" width="8.8" height="8.8" rx="2.4"/>`:`<circle class="dot" cx="${X(i)}" cy="${Y(i)}" r="1.5"/>`);
  if(o.on)for(let i=0;i<N;i++)if(b[i]||dst.includes(i))h+=`<rect class="tap" x="${X(i)-5}" y="${Y(i)-5}" width="10" height="10" data-dt="${i}" role="button" tabindex="0" aria-label="${b[i]?EM[ty(b[i])]+(sd(b[i])==v?'':' ⚔️'):'→'} ${P(i)%Z+1}-${Z-(P(i)/Z|0)}"/>`;
  return h+'</svg>'},
 hand(h,me,o){o=o||{};const L=[0,1,2,3].filter(t=>h[t]),g=o.on?'button':'span';return `<div class="dmh ${me?'a':'b'}">${L.length?L.map(t=>`<${g} class="dmhp ${o.sel===-1-t?'sel':''}" ${o.on?`data-dh="${t}" aria-label="${EM[t]} ×${h[t]}"`:''}><i>${EM[t]}</i>${h[t]>1?`<b>${h[t]}</b>`:''}</${g}>`).join(''):''}</div>`},
 bar(g,t,k,me){const now=nowH(),ms=left(g,t,k,now),act=opn(t,k);return `<div class="dmbar ${act?'on':''}"><i class="dmd ${me?'a':'b'}"></i><span class="dmn">${this.nm(g,t.p[k])}</span><span class="dmok">${live(t)&&!act?'✓':''}</span>${g.ck&&t.p[k]!=BOT?`<b class="dmck ${ms<3e4?'low':''}" dir="ltr" ${act?`data-mck="${ms}" data-mcw="${Math.max(0,g.t0+t.at-now)}"`:''}>${clkT(ms)}</b>`:''}</div>`},
 /* grande mer = celle où le camp v doit jouer (duel fini : celle du roi pris) ; petite = l'autre */
 duo(g,t,v,o){o=o||{};let A=live(t)?seaOf(t,v):t.L.findIndex(l=>l&&l.n==t.k-1&&l.c&&ty(l.c)==4);if(A<0)A=0;const S=1-A;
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
   const mine=sel!=null&&(sel<0||sd(b[sel])==v),dst=sel==null?[]:sel<0?ALL.filter(i=>!b[i]):dests(b,sel),thr=new Set();let pd=false;
   for(let i=0;i<N;i++)if(b[i]&&sd(b[i])==v){const K=ty(b[i])==4;if((GV.dmt||K)&&hitBy(b,i,1-v)){thr.add(i);if(K)pd=true}}
   const T=sel==null?-1:sel<0?-1-sel:ty(b[sel]),msg=!my?`✓ ${GT('dmDone')}`:sel!=null?`${EM[T]} ${GT(sel<0?'dmDr':'dmM'+T)}`:pd?`🐙 ${GT('dmPd')}`:GT(mt.k<2?'dmGo0':'dmGo');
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
  return{html:`<div class="card c dmc">${live(t)?'':R.why(g,t,m)}${w==mi&&!live(t)?R.prog(g,t,m):''}${g.tb.length>1?`<div class="dmls">${g.tb.map((x,i)=>`<button class="${i==w?'sel':''} ${live(x)?'lv':''}" data-dw="${i}">${x.p.map((p,k)=>`<span class="${x.w==k?'w':''}">${p==BOT?'🦑':DT(p)+esc(p)}</span>`).join(' ⚔️ ')}</button>`).join('')}</div>`:''}${R.duo(g,t,v)}</div>`,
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
const tq=(x0,y0,n,c)=>`<svg class="tub" viewBox="0 0 300 180">${[...Array(n*n).keys()].map(i=>`<rect x="${x0+26*(i%n)}" y="${y0+26*(i/n|0)}" width="25" height="25" rx="4" style="fill:${c};fill-opacity:${(i%n+(i/n|0))%2?.75:.5};stroke:none"/>`).join('')}</svg>`,
 ta=(i,j)=>[34+26*i,62+26*j],tb=(i,j)=>[188+26*i,62+26*j],t2=()=>tq(21,49,4,'#2f8ea6')+tq(175,49,4,'#c0567a'),te=(p,h,d,c,x)=>TU.e(p[0],p[1],h,d,c||'p',x),tm=(a,b,h,d,c,x)=>TU.mv(a[0],a[1],b[0],b[1],h,d,c||'',x||'');
GAMES.dmr.tut=[
 {k:'tu_dm1',d:8,s:()=>t2()+TU.mv(73,24,73,24,TU.av(0,false),0,'o','--o:2.8s')+TU.mv(227,24,227,24,TU.av(1,false),0,'o','--o:2.8s')+tm(ta(0,3),ta(0,2),'🦀',.8)+tm(tb(3,0),tb(3,1),'🐠',.8)+TU.e(150,100,'🔄',2,'p big')+TU.mv(73,24,227,24,TU.av(0,false),2.8,'','--op0:0')+TU.mv(227,24,73,24,TU.av(1,false),2.8,'','--op0:0')},
 {k:'tu_dm2',d:8,s:()=>['🦀','🐬','🐠','🦈'].map((e,i)=>TU.e(50+(i%2)*110,45+70*(i/2|0),e,.1+.3*i,'p big')+TU.e(92+(i%2)*110,45+70*(i/2|0),TU.cd(['+ 1','L','✕','┼'][i]),.3+.3*i,'p')).join('')+TU.e(258,70,'🐙',1.8,'p big')+TU.e(258,46,'👑',1.9,'p')+TU.e(258,104,TU.cd('1'),2.1,'p')},
 {k:'tu_dm3',d:8,s:()=>t2()+te(ta(2,0),'🐠',0,'a o','--o:1.6s')+tm(ta(2,3),ta(2,0),'🦈',.8)+tm(ta(2,0),[150,164],'🐠',1.7,'o','--o:3.1s')+tm([150,164],tb(1,2),'🐠',3.1,'','--op0:0')+te([240,164],TU.cd('✓','ok'),4)},
 {k:'tu_dm4',d:6,s:()=>t2()+te(tb(1,0),'🐙',0,'a o','--o:1.9s')+tm(tb(2,2),tb(1,0),'🐬',1)+TU.e(73,24,'🏆',2.2,'p big')+TU.e(150,164,TU.pt('+10'),2.6,'p')},
 {k:'tu_dm5',d:6,s:()=>GRI.map((e,i)=>TU.e(45+42*i,60,e,.2+.3*i,'p big')).join('')+TU.e(150,125,TU.cd('🎬 ✗ → ✓','ok'),2.2,'p')}];

if(typeof document!='undefined'){const c=document.createElement('style');c.id='dmr-css';c.textContent=`
.dmb{display:block;width:100%;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.dmb text{text-anchor:middle;dominant-baseline:central;pointer-events:none}
.dmb .fr{fill:#1d6d86}.dmb.s0 .q0{fill:#7fc6d6}.dmb.s0 .q1{fill:#4fa6bc}.dmb.s1 .fr{fill:#96405f}.dmb.s1 .q0{fill:#f3b3c0}.dmb.s1 .q1{fill:#e08a9f}
[data-theme=dark] .dmb.s0 .q0{fill:#2f7f97}[data-theme=dark] .dmb.s0 .q1{fill:#226579}[data-theme=dark] .dmb.s1 .q0{fill:#9a4a66}[data-theme=dark] .dmb.s1 .q1{fill:#7c3852}
.dmb .last{stroke:#fff;stroke-width:.7;stroke-opacity:.9}
.dmb .sel{fill:#fff;fill-opacity:.35;stroke:#fff;stroke-width:.7;pointer-events:none}.dmb .dot{fill:#fff;stroke:#0d3a4a;stroke-width:.4;pointer-events:none}.dmb .hit{fill:none;stroke:#e5322d;stroke-width:1.1;pointer-events:none}
.dmb .tap{fill:transparent;cursor:pointer;outline:none}.dmb .tap:focus-visible{stroke:#fff;stroke-width:.9}@media (hover:hover){.dmb .tap:hover{fill:#fff;fill-opacity:.14}}
.dmb .pc{pointer-events:none}.dmb .pc circle{stroke-width:.7}.dmb .pc.a circle{fill:#ffb52e;stroke:#a86400}.dmb .pc.b circle{fill:#7a54d8;stroke:#3f2494}
.dmb .pc.kg circle{stroke:#fff;stroke-width:1.1}.dmb .e{font-size:5.4px}.dmb .cr{font-size:3.2px}.dmb .gh{opacity:.6}
.dmb .thr circle{stroke:#e5322d;stroke-width:1.3;animation:dmthr .6s ease-in-out infinite alternate}@keyframes dmthr{to{stroke-opacity:.3}}
.dmb .ar{stroke:#fff;stroke-width:1.1;stroke-dasharray:1.6 1.2;pointer-events:none}.dmb .ae{fill:none;stroke:#fff;stroke-width:1;pointer-events:none}
.dmb .bad{stroke:#e5322d;stroke-dasharray:none}.dmb .good{stroke:#19b26b;stroke-dasharray:none;stroke-width:1.5}
${[0,1,2,3].map(i=>`.dmb .mv.z${i}{animation:dmmv${i} .42s cubic-bezier(.3,1.2,.5,1) both}@keyframes dmmv${i}{from{transform:translate(var(--dx),var(--dy))}}.dmb .gone.z${i}{animation:dmgo${i} .5s .24s ease both}@keyframes dmgo${i}{to{opacity:0;transform:translateY(4px)}}.dmb .dp.z${i}{animation:dmdp${i} .45s cubic-bezier(.3,1.4,.5,1) both}@keyframes dmdp${i}{from{opacity:0;transform:translateY(-9px)}}`).join('')}
.dmm{max-width:400px;margin:4px auto}.dmbar{display:flex;align-items:center;gap:8px;max-width:400px;margin:0 auto;padding:5px 10px;border-radius:12px;border:2px solid transparent;min-height:38px}
.dmbar.on{border-color:var(--gold,#e8a33a);background:color-mix(in srgb,var(--gold,#e8a33a) 12%,transparent)}.dmbar .dot{display:none}
.dmd{width:14px;height:14px;border-radius:50%;flex:none;border:2px solid}.dmd.a{background:#ffb52e;border-color:#a86400}.dmd.b{background:#7a54d8;border-color:#3f2494}
.dmn{display:inline-flex;align-items:center;gap:6px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dmgr{font-style:normal;font-size:15px}
.dmok{margin-inline-start:auto;color:#2aa36b;font-weight:900}.dmck{font:600 20px Fredoka,Nunito,sans-serif;font-variant-numeric:tabular-nums;min-width:54px;text-align:end}.dmck.low{color:var(--bad,#d9534f)}
.dmh{display:flex;justify-content:center;gap:7px;flex-wrap:wrap}.dmm .dmh.a{min-height:46px;align-items:center;margin-top:6px}.dmm .dmh.b{min-height:28px;align-items:center;margin-bottom:4px}
.gw .dmhp{position:relative;display:grid;place-items:center;border-radius:50%;width:25px;height:25px;padding:0;margin:0;font-size:13px;line-height:1;box-shadow:none;min-width:0;min-height:0}.dmhp i{font-style:normal}.gw .dmh.a .dmhp{background:#ffb52e;border:2px solid #a86400}.gw .dmh.b .dmhp{background:#7a54d8;border:2px solid #3f2494}
.dmhp b{position:absolute;inset-inline-end:-6px;bottom:-5px;background:#fff;color:#123;border-radius:99px;font:800 10px/1.4 Nunito,sans-serif;padding:0 4px}
.gw button.dmhp{width:42px;height:42px;font-size:22px;cursor:pointer}.gw button.dmhp.sel{outline:3px solid #fff;box-shadow:0 0 0 6px var(--gold,#e8a33a)}
.dmmsg{min-height:21px;margin:5px 0 7px;font:700 14.5px Nunito,sans-serif}.dmmsg.al{color:var(--bad,#d9534f)}
.dmbt{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}.dmbt button{padding:6px 14px;font-size:13.5px;border-radius:99px}
.dmo{display:flex;align-items:center;gap:12px;max-width:400px;margin:12px auto 0;padding:8px;border-radius:14px;background:var(--paper2);text-align:start}.dmos{width:46%;flex:none}.dmoi{min-width:0;display:grid;gap:3px}.dmoi small{color:var(--mut);font-size:12.5px;line-height:1.25}.dmoh{display:grid;gap:5px;justify-items:start;margin-top:4px}
.dmres{font:600 18px Fredoka,Nunito,sans-serif;margin:0 0 8px}.dmy{font:600 14px Nunito,sans-serif;color:var(--mut)}
.dmgp{display:flex;align-items:center;gap:10px;max-width:400px;margin:10px auto;padding:8px 12px;border-radius:14px;background:var(--paper2);text-align:start}.dmgp>div{flex:1;min-width:0}.dmgi{font-size:28px}.dmgp em{color:#2aa36b;font:800 12px Nunito,sans-serif}
.dmgb{display:block;height:8px;border-radius:9px;margin-top:4px;overflow:hidden;background:color-mix(in srgb,var(--mut) 25%,transparent)}.dmgb i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#2fa894,#ffb52e)}.dmde{font:600 18px Fredoka,Nunito,sans-serif;color:#2aa36b}.dmde.n{color:var(--bad,#d9534f)}
.dmkm{max-width:400px;margin:8px auto;padding:10px 12px;border-radius:14px;border:2px dashed var(--edge2)}.dmkm h4{margin:0 0 4px;font:600 16px Fredoka,Nunito,sans-serif}.dmkm p{margin:2px 0 8px;font-size:14px}.dmkb{width:min(230px,70%);margin:0 auto}.dmkm .dmkl{font-size:12.5px;margin:6px 0 0}.dmkl .bad{color:#e5322d}.dmkl .good{color:#19b26b;margin-inline-start:10px}
.dmls{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:12px 0;max-height:150px;overflow:auto;padding:3px}.dmls button{font:600 13px Nunito,sans-serif;padding:6px 10px;border-radius:10px;opacity:.65}.dmls button.lv{opacity:1}.dmls .w{font-weight:900}.dmls .w::after{content:' 🏆'}
.dmrk{display:grid;gap:5px;max-height:380px;overflow:auto}.dmrr,.dmpr{display:flex;align-items:center;gap:8px;padding:5px 10px;border-radius:12px;background:var(--paper2);text-align:start}.dmrr.me,.dmpr.me{outline:2px solid var(--gold,#e8a33a);outline-offset:-2px}
.dmrr .gmdl{width:28px;height:28px;flex:none}.dmrr>b{font:600 18px Fredoka,Nunito,sans-serif;min-width:28px;text-align:end}.dmrd{margin-inline-start:auto;display:flex;gap:4px}.dmrd i{width:10px;height:10px;border-radius:50%;background:var(--mut);opacity:.45}.dmrd .w{background:#2aa36b;opacity:1}.dmrd .l{background:#d9534f;opacity:1}
.dmpf{display:grid;gap:6px;margin-top:14px;max-height:460px;overflow:auto}.dmpe{font-size:26px}.dmpx{flex:1;min-width:0;display:grid}.dmpx small{font-size:12.5px;color:var(--mut);line-height:1.3}.dmpx small b{color:var(--txt)}.dmpn{font:700 12.5px Nunito,sans-serif;white-space:nowrap}.dmlg{font-size:12px;margin-top:6px}
@media (max-width:430px){.dmc{padding-inline:8px}}
@media (prefers-reduced-motion:reduce){.dmb *{animation:none!important}.dmb .gone{display:none}}
`;document.head.appendChild(c)}
})();
