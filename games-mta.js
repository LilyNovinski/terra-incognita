/* =====================================================================
   🐚 MÉTAMARÉE — fiche (duel de stratégie pure, tournoi de 2 à 30 personnes)
   Information complète, zéro hasard pendant la partie, rien à deviner.
   Mer en hexagones, rayon 4 (61 cases). Chaque camp : 1 perle 🐚 et 6 créatures. Prendre la perle adverse = gagné.
     🦀 crabe : 1 case · 🐬 dauphin : saute à 2 cases exactement, par-dessus tout · 🦈 requin : ligne droite sans limite ·
     🐚 perle : 1 case. On prend en arrivant sur la case.
   LA MUE : toute créature qui bouge se transforme, 🦀 → 🐬 → 🦈 → 🦀. La force d'une pièce est donc un cycle : on prévoit ce
     que ses pièces vont DEVENIR, pas seulement où elles vont.
   LA MARÉE : après T0 coups (les deux camps comptés) l'anneau du bord coule avec tout ce qu'il porte, puis un anneau tous les
     TE coups. Une partie finit toujours ; une perle noyée = perdu (les deux d'un coup : le camp le plus nombreux gagne).
   Pas d'ouvertures : départ tiré au sort à chaque duel, symétrie centrale parfaite, aucune pièce attaquée au 1er coup.
   Tournoi : tout le monde joue EN MÊME TEMPS, par duels à la pendule (3 min 30 + 4 s par coup, × réglage de l'hôte). On
     rencontre des gens qui ont un score proche, sans revanche tant que possible ; chacun commence aussi souvent que possible.
     Nombre impair : la personne au score le plus bas qui ne l'a pas encore affronté joue contre 🦑 le Kraken (IA).
     Victoire 10, nulle 5, défaite = 1 par prise (5 max). 2 personnes : deux manches gagnantes.
   SIM (.sim/mta.js, IA de profondeur 1/2/3, 120 à 480 duels par ligne) : hasard perd 100 % ; un coup d'avance de plus gagne 85 % puis 78 %
     des duels (le niveau décide) ; le camp qui commence gagne 49 à 52 % ; 44 coups en moyenne (31-62), 9 prises, 2 % de nulles ;
     environ 35 coups possibles à chaque tour (comme aux échecs).
   ===================================================================== */
(function(){
const W=typeof window!='undefined'?window:globalThis,GAMES=W.GAMES,GI18N=W.GI18N,GT=W.GT,GTn=W.GTn,X=W.GKit;if(!GAMES||!X)return;
const {gWait,gWt,gJn,gs,meN,DT,dl,GV,gMedal,TU,TUH,tuHex}=X;
/* ---------- textes ---------- */
const TX={
fr:{n_mta:`Métamarée`,d_mta:`Duels de stratégie : chaque pièce se transforme dès qu'elle bouge`,
r_mta:`Prends la perle 🐚 adverse. 🦀 avance d'une case, 🐬 saute à deux cases, 🦈 file en ligne droite. Chaque créature qui bouge se transforme : 🦀 → 🐬 → 🦈 → 🦀. Attention, le bord coule peu à peu 🌊.`,
mta1T:`🐚 Format`,mta1:`Un seul duel (≈ 7 min)`,mta1D:`Sinon : un tournoi de 3 à 5 duels selon le nombre, tout le monde joue en même temps.`,mta10:`Tournoi`,
mtaK:`Kraken`,mtaTd:`Le bord coule dans {v} coup|Le bord coule dans {v} coups`,mtaCp:`prises`,mtaLw:`victoires`,mtaLq:`justesse des coups`,
mtaM0:`avance d'une case`,mtaM1:`saute à deux cases`,mtaM2:`file en ligne droite`,mtaM3:`avance d'une case, ne se transforme pas`,
mtaGo:`Touche une pièce pour voir ses coups.`,mtaYou:`À toi de jouer`,mtaWait:`{n} réfléchit…`,mtaPd:`Ta perle est menacée !`,mtaWp:`Ta perle va couler, rentre-la !`,
mtaTh:`Menaces`,mtaQ:`Abandonner`,mtaQa:`Abandonner ce duel ?`,mtaLv:`{v} duel en cours|{v} duels en cours`,
mtaR_w:`🏆 Gagné !`,mtaR_l:`Perdu`,mtaR_d:`Égalité : les deux perles ont coulé`,mtaY_p:`perle capturée`,mtaY_m:`perle engloutie par la marée`,mtaY_t:`temps écoulé`,mtaY_q:`abandon`,mtaY_b:`plus aucun coup possible`,mtaY_f:`départ en cours de duel`,
mtaSt:`Classement après le duel {a} / {b}`,mtaNx:`Prochain duel : contre quelqu'un de ton niveau.`,
mtaP_up:`Remontée : a gagné un duel presque perdu`,mtaP_br:`Vision : voit loin et se trompe rarement`,mtaP_fa:`Instinct : décide très vite`,mtaP_at:`Offensive : attaque sans arrêt`,mtaP_pl:`Méthode : avance coup après coup, solide`,mtaP_ex:`Aventure : tente des chemins surprenants`,
tu_mta1:`🦀 avance d'une case. 🐬 saute à deux cases, par-dessus tout. 🦈 file en ligne droite.`,tu_mta2:`Chaque créature qui bouge se transforme. Prévois ce qu'elle va devenir !`,tu_mta3:`On prend une pièce en arrivant dessus. Prends la perle 🐚 adverse : c'est gagné.`,tu_mta4:`Le bord coule peu à peu, avec tout ce qu'il porte. Rentre ta perle à temps.`,tu_mta5:`Tout le monde joue en même temps. Victoire : 10 points. Défaite : 1 point par prise, 5 au maximum.`,
lg_mtaU:`{a} a gagné un duel de Métamarée presque perdu`,lg_mtaP:`{a} a gagné tous ses duels de Métamarée`},
en:{n_mta:`Metatide`,d_mta:`Strategy duels: every piece transforms as soon as it moves`,
r_mta:`Capture the other pearl 🐚. 🦀 moves one space, 🐬 jumps exactly two, 🦈 glides in a straight line. Every creature that moves transforms: 🦀 → 🐬 → 🦈 → 🦀. Careful, the edge slowly sinks 🌊.`,
mta1T:`🐚 Format`,mta1:`A single duel (≈ 7 min)`,mta1D:`Otherwise: a tournament of 3 to 5 duels depending on group size, everyone plays at once.`,mta10:`Tournament`,
mtaK:`Kraken`,mtaTd:`The edge sinks in {v} move|The edge sinks in {v} moves`,mtaCp:`captures`,mtaLw:`wins`,mtaLq:`move accuracy`,
mtaM0:`moves one space`,mtaM1:`jumps exactly two spaces`,mtaM2:`glides in a straight line`,mtaM3:`moves one space, never transforms`,
mtaGo:`Tap a piece to see its moves.`,mtaYou:`Your move`,mtaWait:`{n} is thinking…`,mtaPd:`Your pearl is under attack!`,mtaWp:`Your pearl is about to sink, bring it in!`,
mtaTh:`Threats`,mtaQ:`Resign`,mtaQa:`Resign this duel?`,mtaLv:`{v} duel still going|{v} duels still going`,
mtaR_w:`🏆 You won!`,mtaR_l:`You lost`,mtaR_d:`Draw: both pearls sank`,mtaY_p:`pearl captured`,mtaY_m:`pearl swallowed by the tide`,mtaY_t:`out of time`,mtaY_q:`resignation`,mtaY_b:`no move left`,mtaY_f:`left during the duel`,
mtaSt:`Standings after duel {a} / {b}`,mtaNx:`Next duel: against someone at your level.`,
mtaP_up:`Comeback: won a duel that looked lost`,mtaP_br:`Vision: sees far, rarely wrong`,mtaP_fa:`Instinct: decides very fast`,mtaP_at:`Attack: never stops striking`,mtaP_pl:`Method: solid, one move at a time`,mtaP_ex:`Adventure: tries surprising paths`,
tu_mta1:`🦀 moves one space. 🐬 jumps two spaces, over anything. 🦈 glides in a straight line.`,tu_mta2:`Every creature that moves transforms. Plan what it will become!`,tu_mta3:`Land on a piece to capture it. Capture the other pearl 🐚 and you win.`,tu_mta4:`The edge slowly sinks, with everything on it. Bring your pearl in on time.`,tu_mta5:`Everyone plays at the same time. Win: 10 points. Loss: 1 point per capture, 5 at most.`,
lg_mtaU:`{a} won a Metatide duel that looked lost`,lg_mtaP:`{a} won every Metatide duel`},
es:{n_mta:`Metamarea`,d_mta:`Duelos de estrategia: cada pieza se transforma en cuanto se mueve`,
r_mta:`Captura la perla 🐚 rival. 🦀 avanza una casilla, 🐬 salta a dos casillas, 🦈 va en línea recta. Cada criatura que se mueve se transforma: 🦀 → 🐬 → 🦈 → 🦀. Cuidado, el borde se hunde poco a poco 🌊.`,
mta1T:`🐚 Formato`,mta1:`Un solo duelo (≈ 7 min)`,mta1D:`Si no: un torneo de 3 a 5 duelos según el grupo, todo el mundo juega a la vez.`,mta10:`Torneo`,
mtaK:`Kraken`,mtaTd:`El borde se hunde en {v} jugada|El borde se hunde en {v} jugadas`,mtaCp:`capturas`,mtaLw:`victorias`,mtaLq:`precisión de las jugadas`,
mtaM0:`avanza una casilla`,mtaM1:`salta a dos casillas`,mtaM2:`va en línea recta`,mtaM3:`avanza una casilla, no se transforma`,
mtaGo:`Toca una pieza para ver sus jugadas.`,mtaYou:`Te toca`,mtaWait:`{n} está pensando…`,mtaPd:`¡Tu perla está amenazada!`,mtaWp:`¡Tu perla se va a hundir, métela!`,
mtaTh:`Amenazas`,mtaQ:`Abandonar`,mtaQa:`¿Abandonar este duelo?`,mtaLv:`{v} duelo en curso|{v} duelos en curso`,
mtaR_w:`🏆 ¡Victoria!`,mtaR_l:`Derrota`,mtaR_d:`Empate: las dos perlas se han hundido`,mtaY_p:`perla capturada`,mtaY_m:`perla tragada por la marea`,mtaY_t:`tiempo agotado`,mtaY_q:`abandono`,mtaY_b:`sin jugadas posibles`,mtaY_f:`salida durante el duelo`,
mtaSt:`Clasificación tras el duelo {a} / {b}`,mtaNx:`Próximo duelo: contra alguien de tu nivel.`,
mtaP_up:`Remontada: ganó un duelo casi perdido`,mtaP_br:`Visión: ve lejos y casi no falla`,mtaP_fa:`Instinto: decide muy rápido`,mtaP_at:`Ataque: no para de golpear`,mtaP_pl:`Método: juego sólido, paso a paso`,mtaP_ex:`Aventura: prueba caminos sorprendentes`,
tu_mta1:`🦀 avanza una casilla. 🐬 salta a dos casillas, por encima de todo. 🦈 va en línea recta.`,tu_mta2:`Cada criatura que se mueve se transforma. ¡Prevé en qué se convertirá!`,tu_mta3:`Se captura una pieza cayendo encima. Captura la perla 🐚 rival y ganas.`,tu_mta4:`El borde se hunde poco a poco con todo lo que lleva. Mete tu perla a tiempo.`,tu_mta5:`Todo el mundo juega a la vez. Victoria: 10 puntos. Derrota: 1 punto por captura, 5 como máximo.`,
lg_mtaU:`{a} ganó un duelo de Metamarea casi perdido`,lg_mtaP:`{a} ganó todos sus duelos de Metamarea`},
it:{n_mta:`Metamarea`,d_mta:`Duelli di strategia: ogni pezzo si trasforma appena si muove`,
r_mta:`Cattura la perla 🐚 avversaria. 🦀 avanza di una casella, 🐬 salta a due caselle, 🦈 fila in linea retta. Ogni creatura che si muove si trasforma: 🦀 → 🐬 → 🦈 → 🦀. Attenzione, il bordo affonda a poco a poco 🌊.`,
mta1T:`🐚 Formato`,mta1:`Un solo duello (≈ 7 min)`,mta1D:`Altrimenti: un torneo da 3 a 5 duelli secondo il gruppo, si gioca tutti insieme.`,mta10:`Torneo`,
mtaK:`Kraken`,mtaTd:`Il bordo affonda tra {v} mossa|Il bordo affonda tra {v} mosse`,mtaCp:`catture`,mtaLw:`vittorie`,mtaLq:`precisione delle mosse`,
mtaM0:`avanza di una casella`,mtaM1:`salta a due caselle`,mtaM2:`fila in linea retta`,mtaM3:`avanza di una casella, non si trasforma`,
mtaGo:`Tocca un pezzo per vedere le sue mosse.`,mtaYou:`Tocca a te`,mtaWait:`{n} sta pensando…`,mtaPd:`La tua perla è minacciata!`,mtaWp:`La tua perla sta per affondare, portala dentro!`,
mtaTh:`Minacce`,mtaQ:`Abbandona`,mtaQa:`Abbandonare questo duello?`,mtaLv:`{v} duello in corso|{v} duelli in corso`,
mtaR_w:`🏆 Vittoria!`,mtaR_l:`Sconfitta`,mtaR_d:`Pareggio: entrambe le perle sono affondate`,mtaY_p:`perla catturata`,mtaY_m:`perla inghiottita dalla marea`,mtaY_t:`tempo scaduto`,mtaY_q:`abbandono`,mtaY_b:`nessuna mossa possibile`,mtaY_f:`uscita durante il duello`,
mtaSt:`Classifica dopo il duello {a} / {b}`,mtaNx:`Prossimo duello: contro qualcuno del tuo livello.`,
mtaP_up:`Rimonta: ha vinto un duello quasi perso`,mtaP_br:`Visione: vede lontano e sbaglia di rado`,mtaP_fa:`Istinto: decide in un lampo`,mtaP_at:`Attacco: colpisce senza sosta`,mtaP_pl:`Metodo: solido, una mossa alla volta`,mtaP_ex:`Avventura: tenta strade sorprendenti`,
tu_mta1:`🦀 avanza di una casella. 🐬 salta a due caselle, sopra a tutto. 🦈 fila in linea retta.`,tu_mta2:`Ogni creatura che si muove si trasforma. Prevedi cosa diventerà!`,tu_mta3:`Si cattura un pezzo arrivandoci sopra. Cattura la perla 🐚 avversaria e hai vinto.`,tu_mta4:`Il bordo affonda a poco a poco, con tutto ciò che porta. Porta dentro la perla in tempo.`,tu_mta5:`Si gioca tutti insieme. Vittoria: 10 punti. Sconfitta: 1 punto per cattura, 5 al massimo.`,
lg_mtaU:`{a} ha vinto un duello di Metamarea quasi perso`,lg_mtaP:`{a} ha vinto tutti i duelli di Metamarea`},
de:{n_mta:`Metaflut`,d_mta:`Strategie-Duelle: Jede Figur verwandelt sich, sobald sie zieht`,
r_mta:`Schlag die gegnerische Perle 🐚. 🦀 zieht ein Feld, 🐬 springt genau zwei Felder, 🦈 gleitet geradeaus. Jedes Tier, das zieht, verwandelt sich: 🦀 → 🐬 → 🦈 → 🦀. Achtung, der Rand versinkt nach und nach 🌊.`,
mta1T:`🐚 Format`,mta1:`Nur ein Duell (≈ 7 Min.)`,mta1D:`Sonst: ein Turnier mit 3 bis 5 Duellen je nach Gruppe, alle spielen gleichzeitig.`,mta10:`Turnier`,
mtaK:`Krake`,mtaTd:`Der Rand versinkt in {v} Zug|Der Rand versinkt in {v} Zügen`,mtaCp:`geschlagen`,mtaLw:`Siege`,mtaLq:`Genauigkeit der Züge`,
mtaM0:`zieht ein Feld`,mtaM1:`springt genau zwei Felder`,mtaM2:`gleitet geradeaus`,mtaM3:`zieht ein Feld, verwandelt sich nie`,
mtaGo:`Tippe auf eine Figur, um ihre Züge zu sehen.`,mtaYou:`Du bist am Zug`,mtaWait:`{n} überlegt…`,mtaPd:`Deine Perle wird bedroht!`,mtaWp:`Deine Perle versinkt gleich, hol sie rein!`,
mtaTh:`Bedrohungen`,mtaQ:`Aufgeben`,mtaQa:`Dieses Duell aufgeben?`,mtaLv:`{v} Duell läuft noch|{v} Duelle laufen noch`,
mtaR_w:`🏆 Gewonnen!`,mtaR_l:`Verloren`,mtaR_d:`Unentschieden: beide Perlen sind versunken`,mtaY_p:`Perle geschlagen`,mtaY_m:`Perle von der Flut verschluckt`,mtaY_t:`Zeit abgelaufen`,mtaY_q:`aufgegeben`,mtaY_b:`kein Zug mehr möglich`,mtaY_f:`Duell verlassen`,
mtaSt:`Stand nach Duell {a} / {b}`,mtaNx:`Nächstes Duell: gegen jemanden auf deinem Niveau.`,
mtaP_up:`Comeback: ein fast verlorenes Duell gewonnen`,mtaP_br:`Weitblick: sieht weit und irrt selten`,mtaP_fa:`Instinkt: entscheidet blitzschnell`,mtaP_at:`Angriff: schlägt ständig zu`,mtaP_pl:`Methode: solide, Zug um Zug`,mtaP_ex:`Abenteuer: geht überraschende Wege`,
tu_mta1:`🦀 zieht ein Feld. 🐬 springt zwei Felder weit, über alles hinweg. 🦈 gleitet geradeaus.`,tu_mta2:`Jedes Tier, das zieht, verwandelt sich. Plane, was daraus wird!`,tu_mta3:`Du schlägst eine Figur, indem du auf ihr landest. Schlag die gegnerische Perle 🐚 und du gewinnst.`,tu_mta4:`Der Rand versinkt nach und nach, mit allem darauf. Hol deine Perle rechtzeitig rein.`,tu_mta5:`Alle spielen gleichzeitig. Sieg: 10 Punkte. Niederlage: 1 Punkt pro geschlagener Figur, höchstens 5.`,
lg_mtaU:`{a} hat ein fast verlorenes Metaflut-Duell gewonnen`,lg_mtaP:`{a} hat jedes Metaflut-Duell gewonnen`},
ru:{n_mta:`Метаприлив`,d_mta:`Стратегические дуэли: каждая фигура меняется, как только сходит`,
r_mta:`Захвати жемчужину 🐚 соперника. 🦀 ходит на одну клетку, 🐬 прыгает ровно на две, 🦈 скользит по прямой. Каждое существо после хода превращается: 🦀 → 🐬 → 🦈 → 🦀. Осторожно, край постепенно тонет 🌊.`,
mta1T:`🐚 Формат`,mta1:`Одна дуэль (≈ 7 мин)`,mta1D:`Иначе: турнир из 3–5 дуэлей в зависимости от числа людей, все играют одновременно.`,mta10:`Турнир`,
mtaK:`Кракен`,mtaTd:`Край утонет через {v} ход|Край утонет через {v} хода|Край утонет через {v} ходов`,mtaCp:`взятия`,mtaLw:`победы`,mtaLq:`точность ходов`,
mtaM0:`ходит на одну клетку`,mtaM1:`прыгает ровно на две клетки`,mtaM2:`скользит по прямой`,mtaM3:`ходит на одну клетку, не превращается`,
mtaGo:`Нажми на фигуру, чтобы увидеть её ходы.`,mtaYou:`Твой ход`,mtaWait:`{n} думает…`,mtaPd:`Твоя жемчужина под угрозой!`,mtaWp:`Твоя жемчужина вот-вот утонет, уводи её!`,
mtaTh:`Угрозы`,mtaQ:`Сдаться`,mtaQa:`Сдаться в этой дуэли?`,mtaLv:`Идёт {v} дуэль|Идут {v} дуэли|Идут {v} дуэлей`,
mtaR_w:`🏆 Победа!`,mtaR_l:`Поражение`,mtaR_d:`Ничья: обе жемчужины утонули`,mtaY_p:`жемчужина захвачена`,mtaY_m:`жемчужину поглотил прилив`,mtaY_t:`время вышло`,mtaY_q:`сдача`,mtaY_b:`ходов больше нет`,mtaY_f:`выход во время дуэли`,
mtaSt:`Таблица после дуэли {a} / {b}`,mtaNx:`Следующая дуэль: с кем-то твоего уровня.`,
mtaP_up:`Камбэк: победа в почти проигранной дуэли`,mtaP_br:`Дальновидность: видит далеко, редко ошибается`,mtaP_fa:`Инстинкт: решает мгновенно`,mtaP_at:`Атака: бьёт без остановки`,mtaP_pl:`Метод: надёжно, ход за ходом`,mtaP_ex:`Приключение: идёт неожиданными путями`,
tu_mta1:`🦀 ходит на одну клетку. 🐬 прыгает на две клетки через всё. 🦈 скользит по прямой.`,tu_mta2:`Каждое существо после хода превращается. Продумай, кем оно станет!`,tu_mta3:`Фигуру берут, встав на её клетку. Захвати жемчужину 🐚 соперника, и победа твоя.`,tu_mta4:`Край постепенно тонет со всем, что на нём. Уведи жемчужину вовремя.`,tu_mta5:`Все играют одновременно. Победа: 10 очков. Поражение: 1 очко за взятие, максимум 5.`,
lg_mtaU:`{a}: победа в почти проигранной дуэли Метаприлива`,lg_mtaP:`{a}: победа во всех дуэлях Метаприлива`},
zh:{n_mta:`蜕变之潮`,d_mta:`策略对决：每个棋子一移动就会变身`,
r_mta:`吃掉对手的珍珠 🐚。🦀 走一格，🐬 正好跳两格，🦈 沿直线滑行。每个生物移动后都会变身：🦀 → 🐬 → 🦈 → 🦀。小心，边缘会逐渐沉没 🌊。`,
mta1T:`🐚 赛制`,mta1:`只打一局（约 7 分钟）`,mta1D:`否则：按人数进行 3 到 5 局的锦标赛，所有人同时进行。`,mta10:`锦标赛`,
mtaK:`海怪`,mtaTd:`再过 {v} 步边缘沉没`,mtaCp:`吃子`,mtaLw:`胜局`,mtaLq:`走子准确度`,
mtaM0:`走一格`,mtaM1:`正好跳两格`,mtaM2:`沿直线滑行`,mtaM3:`走一格，不会变身`,
mtaGo:`点一个棋子查看它的走法。`,mtaYou:`轮到你了`,mtaWait:`{n} 正在思考…`,mtaPd:`你的珍珠受到威胁！`,mtaWp:`你的珍珠快沉了，快移进来！`,
mtaTh:`威胁`,mtaQ:`认输`,mtaQa:`这一局认输吗？`,mtaLv:`还有 {v} 局进行中`,
mtaR_w:`🏆 你赢了！`,mtaR_l:`你输了`,mtaR_d:`平局：两颗珍珠都沉了`,mtaY_p:`珍珠被吃`,mtaY_m:`珍珠被潮水吞没`,mtaY_t:`时间用完`,mtaY_q:`认输`,mtaY_b:`无棋可走`,mtaY_f:`中途离开`,
mtaSt:`第 {a} / {b} 局后的排名`,mtaNx:`下一局：对手与你水平相近。`,
mtaP_up:`逆转：赢下了几乎输掉的一局`,mtaP_br:`远见：看得远，很少出错`,mtaP_fa:`直觉：决定飞快`,mtaP_at:`进攻：不停出击`,mtaP_pl:`稳健：一步一个脚印`,mtaP_ex:`冒险：走出意想不到的路`,
tu_mta1:`🦀 走一格。🐬 越过一切跳两格。🦈 沿直线滑行。`,tu_mta2:`每个生物移动后都会变身。想好它会变成什么！`,tu_mta3:`落在棋子上就能吃掉它。吃掉对手的珍珠 🐚 就赢了。`,tu_mta4:`边缘会带着上面的一切逐渐沉没。及时把珍珠移进来。`,tu_mta5:`所有人同时对局。胜：10 分。负：每吃一子 1 分，最多 5 分。`,
lg_mtaU:`{a} 赢下了一局几乎输掉的蜕变之潮`,lg_mtaP:`{a} 赢下了蜕变之潮的每一局`},
he:{n_mta:`מטא-גאות`,d_mta:`דו-קרב אסטרטגי: כל כלי משתנה ברגע שהוא זז`,
r_mta:`לתפוס את הפנינה 🐚 של הצד השני. 🦀 זז משבצת אחת, 🐬 קופץ בדיוק שתיים, 🦈 מחליק בקו ישר. כל יצור שזז משתנה לפי הסדר: סרטן, דולפין, כריש, ושוב סרטן. זהירות, השוליים שוקעים לאט לאט 🌊.`,
mta1T:`🐚 מבנה`,mta1:`דו-קרב אחד (≈ 7 דקות)`,mta1D:`אחרת: טורניר של 3 עד 5 דו-קרבות לפי גודל הקבוצה, כולם משחקים בו-זמנית.`,mta10:`טורניר`,
mtaK:`קראקן`,mtaTd:`השוליים שוקעים בעוד מהלך {v}|השוליים שוקעים בעוד {v} מהלכים`,mtaCp:`תפיסות`,mtaLw:`ניצחונות`,mtaLq:`דיוק המהלכים`,
mtaM0:`זז משבצת אחת`,mtaM1:`קופץ בדיוק שתי משבצות`,mtaM2:`מחליק בקו ישר`,mtaM3:`זזה משבצת אחת, לא משתנה`,
mtaGo:`נגיעה בכלי מראה את המהלכים שלו.`,mtaYou:`תורך`,mtaWait:`{n} במחשבות…`,mtaPd:`הפנינה שלך מאוימת!`,mtaWp:`הפנינה שלך עומדת לשקוע, להכניס אותה!`,
mtaTh:`איומים`,mtaQ:`כניעה`,mtaQa:`להיכנע בדו-קרב הזה?`,mtaLv:`דו-קרב {v} עדיין נמשך|{v} דו-קרבות עדיין נמשכים`,
mtaR_w:`🏆 ניצחון!`,mtaR_l:`הפסד`,mtaR_d:`תיקו: שתי הפנינים שקעו`,mtaY_p:`הפנינה נתפסה`,mtaY_m:`הפנינה נבלעה בגאות`,mtaY_t:`נגמר הזמן`,mtaY_q:`כניעה`,mtaY_b:`אין מהלך אפשרי`,mtaY_f:`יציאה באמצע הדו-קרב`,
mtaSt:`הדירוג אחרי דו-קרב {a} / {b}`,mtaNx:`הדו-קרב הבא: מול מישהו ברמה שלך.`,
mtaP_up:`מהפך: ניצחון בדו-קרב כמעט אבוד`,mtaP_br:`ראייה: רואה רחוק, כמעט בלי טעויות`,mtaP_fa:`אינסטינקט: החלטות מהירות מאוד`,mtaP_at:`התקפה: מכות בלי הפסקה`,mtaP_pl:`שיטה: יציבות, מהלך אחר מהלך`,mtaP_ex:`הרפתקה: דרכים מפתיעות`,
tu_mta1:`🦀 זז משבצת אחת. 🐬 קופץ שתי משבצות, מעל הכול. 🦈 מחליק בקו ישר.`,tu_mta2:`כל יצור שזז משתנה. כדאי לתכנן למה הוא יהפוך!`,tu_mta3:`תופסים כלי כשנוחתים עליו. תפיסת הפנינה 🐚 של הצד השני היא ניצחון.`,tu_mta4:`השוליים שוקעים לאט לאט עם כל מה שעליהם. להכניס את הפנינה בזמן.`,tu_mta5:`כולם משחקים בו-זמנית. ניצחון: 10 נקודות. הפסד: נקודה לכל תפיסה, עד 5.`,
lg_mtaU:`{a}: ניצחון בדו-קרב מטא-גאות כמעט אבוד`,lg_mtaP:`{a}: ניצחון בכל הדו-קרבות של מטא-גאות`},
pt:{n_mta:`Metamaré`,d_mta:`Duelos de estratégia: cada peça se transforma assim que se move`,
r_mta:`Capture a pérola 🐚 adversária. 🦀 anda uma casa, 🐬 salta exatamente duas, 🦈 desliza em linha reta. Cada criatura que se move se transforma: 🦀 → 🐬 → 🦈 → 🦀. Cuidado, a borda afunda aos poucos 🌊.`,
mta1T:`🐚 Formato`,mta1:`Um único duelo (≈ 7 min)`,mta1D:`Senão: um torneio de 3 a 5 duelos conforme o grupo, todo mundo joga ao mesmo tempo.`,mta10:`Torneio`,
mtaK:`Kraken`,mtaTd:`A borda afunda em {v} jogada|A borda afunda em {v} jogadas`,mtaCp:`capturas`,mtaLw:`vitórias`,mtaLq:`precisão das jogadas`,
mtaM0:`anda uma casa`,mtaM1:`salta exatamente duas casas`,mtaM2:`desliza em linha reta`,mtaM3:`anda uma casa, não se transforma`,
mtaGo:`Toque numa peça para ver as jogadas dela.`,mtaYou:`Sua vez`,mtaWait:`{n} está pensando…`,mtaPd:`Sua pérola está ameaçada!`,mtaWp:`Sua pérola vai afundar, traga-a para dentro!`,
mtaTh:`Ameaças`,mtaQ:`Desistir`,mtaQa:`Desistir deste duelo?`,mtaLv:`{v} duelo em andamento|{v} duelos em andamento`,
mtaR_w:`🏆 Vitória!`,mtaR_l:`Derrota`,mtaR_d:`Empate: as duas pérolas afundaram`,mtaY_p:`pérola capturada`,mtaY_m:`pérola engolida pela maré`,mtaY_t:`tempo esgotado`,mtaY_q:`desistência`,mtaY_b:`nenhuma jogada possível`,mtaY_f:`saída durante o duelo`,
mtaSt:`Classificação após o duelo {a} / {b}`,mtaNx:`Próximo duelo: contra alguém do seu nível.`,
mtaP_up:`Virada: ganhou um duelo quase perdido`,mtaP_br:`Visão: enxerga longe e quase não erra`,mtaP_fa:`Instinto: decide muito rápido`,mtaP_at:`Ataque: não para de atacar`,mtaP_pl:`Método: jogo sólido, passo a passo`,mtaP_ex:`Aventura: tenta caminhos surpreendentes`,
tu_mta1:`🦀 anda uma casa. 🐬 salta duas casas, por cima de tudo. 🦈 desliza em linha reta.`,tu_mta2:`Cada criatura que se move se transforma. Preveja no que ela vai virar!`,tu_mta3:`Captura-se uma peça caindo em cima dela. Capture a pérola 🐚 adversária e você ganha.`,tu_mta4:`A borda afunda aos poucos, com tudo o que está nela. Traga sua pérola a tempo.`,tu_mta5:`Todo mundo joga ao mesmo tempo. Vitória: 10 pontos. Derrota: 1 ponto por captura, no máximo 5.`,
lg_mtaU:`{a} ganhou um duelo de Metamaré quase perdido`,lg_mtaP:`{a} ganhou todos os duelos de Metamaré`}};
for(const l in TX)if(GI18N[l])Object.assign(GI18N[l].ui,TX[l]);
/* ---------- règles pures (sans DOM) ---------- */
const R0=4,D6=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]],C=[],IX={};
for(let r=-R0;r<=R0;r++)for(let q=-R0;q<=R0;q++)if(Math.abs(q+r)<=R0){IX[q+','+r]=C.length;C.push([q,r])}
const N=C.length,at=(q,r)=>IX[q+','+r]??-1,ring=C.map(([q,r])=>Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r))),
 N1=C.map(([q,r])=>D6.map(([a,b])=>at(q+a,r+b)).filter(x=>x>=0)),
 N2=C.map(([q,r],i)=>C.map((c,j)=>j).filter(j=>{const a=C[j][0]-q,b=C[j][1]-r;return Math.max(Math.abs(a),Math.abs(b),Math.abs(a+b))==2})),
 RAY=C.map(([q,r])=>D6.map(([a,b])=>{const o=[];for(let k=1,j;(j=at(q+a*k,r+b*k))>=0;k++)o.push(j);return o})),OPP=C.map(([q,r])=>at(-q,-r));
/* case : 0 vide, sinon camp*4+type+1 ; types : 0 crabe, 1 dauphin, 2 requin, 3 perle */
const sd=v=>v>4?1:0,ty=v=>(v-1)&3,mk=(s,t)=>s*4+t+1,nx=t=>t==3?3:(t+1)%3;
const T0=31,TE=15;/* première marée après T0 coups (total), puis toutes les TE */
const lvl=ply=>ply<T0?R0:Math.max(0,R0-1-Math.floor((ply-T0)/TE));/* rayon encore à flot */
const toTide=ply=>ply<T0?T0-ply:TE-(ply-T0)%TE;
function dests(b,i,L){const v=b[i],s=sd(v),t=ty(v),o=[];
 if(t==2){for(const ray of RAY[i])for(const j of ray){if(ring[j]>L)break;if(b[j]){if(sd(b[j])!=s)o.push(j);break}o.push(j)}}
 else for(const j of t==1?N2[i]:N1[i])if(ring[j]<=L&&!(b[j]&&sd(b[j])==s))o.push(j);
 return o}
function moves(b,s,L){const o=[];for(let i=0;i<N;i++)if(b[i]&&sd(b[i])==s)for(const j of dests(b,i,L))o.push([i,j]);return o}
/* joue : renvoie {b,cap,w} ; w = null | 0 | 1 | .5 (nulle) */
function play(b,ply,m){const n=b.slice(),v=n[m[0]],s=sd(v),c=n[m[1]];n[m[1]]=mk(s,nx(ty(v)));n[m[0]]=0;
 if(c&&ty(c)==3)return{b:n,cap:c,w:s,sunk:[]};const L0=lvl(ply),L=lvl(ply+1),sunk=[];
 if(L<L0)for(let i=0;i<N;i++)if(ring[i]>L&&n[i]){sunk.push([i,n[i]]);n[i]=0}
 let w=null;if(sunk.length){const d=[0,0];sunk.forEach(x=>{if(ty(x[1])==3)d[sd(x[1])]=1});if(d[0]&&d[1]){const k=[0,0];n.forEach(x=>{if(x)k[sd(x)]++});w=k[0]>k[1]?0:k[1]>k[0]?1:.5}else if(d[0])w=1;else if(d[1])w=0}
 return{b:n,cap:c,w,sunk}}
const attacked=(b,i,by,L)=>{for(let k=0;k<N;k++)if(b[k]&&sd(b[k])==by&&dests(b,k,L).includes(i))return true;return false};
/* départ : tiré au sort, symétrie centrale parfaite, rien n'est attaqué au premier coup */
function setup(){const low=C.map((c,i)=>i).filter(i=>C[i][1]>=2),back=low.filter(i=>C[i][1]==4);
 for(let t=0;t<500;t++){const b=Array(N).fill(0),p=back[Math.floor(Math.random()*back.length)],r=shuf(low.filter(i=>i!=p&&C[i][1]<4)).slice(0,6);
  b[p]=4;r.forEach((i,k)=>b[i]=mk(0,k%3));for(let i=0;i<N;i++)if(b[i]&&!sd(b[i]))b[OPP[i]]=mk(1,ty(b[i]));
  if(!moves(b,0,R0).some(m=>b[m[1]]))return b;if(t==499)return b}}
/* ---------- IA ---------- */
const VAL=[300,430,480];let NOD=0;
function evalB(b,s,ply){const L=lvl(ply),d=toTide(ply),dn=d<=6?(7-d)*(L>0?1:0):0;let v=0;
 for(let i=0;i<N;i++){const x=b[i];if(!x)continue;const t=ty(x),k=sd(x)==s?1:-1;let e=t==3?0:VAL[t]+.12*VAL[nx(t)];
  if(ring[i]==L)e-=(t==3?26:13)*dn;e+=(t==3?-2:5)*(4-ring[i]);let m=0;
  if(t==2){for(const ray of RAY[i])for(const j of ray){if(ring[j]>L)break;m++;if(b[j])break}}else for(const j of t==1?N2[i]:N1[i])if(ring[j]<=L)m++;
  e+=t==3?1.5*m:2.2*m;v+=k*e}
 return v}
function nega(b,s,ply,d,al,be,q){NOD++;const L=lvl(ply);
 if(d<=0){const e=evalB(b,s,ply);if(q<=0||e>=be)return e;al=Math.max(al,e)}
 let M=moves(b,s,L);if(!M.length)return d<=0?al:-9000+ply;if(d<=0)M=M.filter(m=>b[m[1]]);
 M.forEach(m=>m[2]=b[m[1]]?(ty(b[m[1]])==3?1e5:VAL[ty(b[m[1]])]*4-(ty(b[m[0]])==3?0:VAL[ty(b[m[0]])])):-ring[m[1]]);M.sort((x,y)=>y[2]-x[2]);
 let best=d<=0?al:-1e9;for(const m of M){const r=play(b,ply,m);let v;
  if(r.w!=null)v=r.w==.5?0:(r.w==s?9000-ply:-9000+ply);else v=-nega(r.b,1-s,ply+1,d-1,-be,-al,d<=0?q-1:q);
  if(v>best)best=v;if(v>al)al=v;if(al>=be)break}
 return best}
/* classe les coups ; nz = bruit (niveau) */
function rank(b,s,ply,d,nz,ms){const t=Date.now(),M=moves(b,s,lvl(ply));let R=M.map(m=>({m,v:0}));
 for(let k=1;k<=d;k++){const Q=[];let cut=false;for(const {m} of R){const r=play(b,ply,m);let v;if(r.w!=null)v=r.w==.5?0:(r.w==s?9000-ply:-9000+ply);else v=-nega(r.b,1-s,ply+1,k-1,-1e9,1e9,3);Q.push({m,v});if(ms&&Date.now()-t>ms){cut=true;break}}
  if(cut&&k>1)break;Q.sort((x,y)=>y.v-x.v);R=Q;if(cut)break}
 if(nz)R.forEach(x=>x.v+=(Math.random()-.5)*nz);return R.sort((x,y)=>y.v-x.v)}
const best=(b,s,ply,d,nz,ms)=>{const R=rank(b,s,ply,d,nz,ms);return R.length?R[0].m:null};
/* ---------- tournoi ---------- */
const BOT='~k',EM=['🦀','🐬','🦈','🐚'],BASE=210,INC=4;
const gTF=()=>{try{return typeof st!='undefined'&&st?+(st.timer??1):1}catch(e){return 1}};
const live=t=>t.w==null,bIdx=(g,n)=>(g.tb||[]).findIndex(t=>t.p.includes(n)),turn=t=>t.ply&1;
const left=(g,t,k,now)=>Math.max(0,t.t[k]-(live(t)&&turn(t)==k?Math.max(0,now-g.t0-t.at):0));
function due(g){const now=Date.now();if(!g.ck)return now+12000;let d=now+6e5;g.tb.forEach(t=>{if(!live(t))return;d=Math.min(d,g.t0+t.at+t.t[turn(t)]+250);const p=P(t.p[turn(t)]);if(p&&p.online===false)d=Math.min(d,now+6000)});return d}
function end(s,t,w,y){const g=s.game;t.w=w;t.y=y;t.p.forEach((p,k)=>{if(p==BOT)return;g.done[p]=1;const z=g.ss[p];if(!z)return;const v=w==.5?5:w==k?10:Math.min(5,t.c[k]);
  z.r.push(w==.5?'d':w==k?'w':'l');if(w==k)z.w++;z.c+=t.c[k];if(w==k&&t.lo[k]<-330)z.up=1;if(g.sc[p]!=null)g.sc[p]+=v;t.g[k]=v})}
function doMove(s,t,m){const g=s.game,k=turn(t),now=Date.now(),r=play(t.b,t.ply,m),v=t.b[m[0]];
 if(g.ck)t.t[k]=left(g,t,k,now)+INC*1000*g.ck;t.b=r.b;t.L=[...(t.L||[]),{f:m[0],t:m[1],v,c:r.cap,s:r.sunk,n:t.ply}].slice(-2);if(r.cap)t.c[k]++;t.ply++;t.at=now-g.t0;
 if(r.w!=null){end(s,t,r.w,r.cap&&ty(r.cap)==3?'p':r.w==.5?'d':'m');return}
 if(!moves(t.b,turn(t),lvl(t.ply)).length)end(s,t,1-turn(t),'b')}
function botGo(s,t){if(live(t)&&t.p[turn(t)]==BOT){const m=best(t.b,turn(t),t.ply,2,150,260);if(m)doMove(s,t,m)}}
function pair(s){const g=s.game,P=shuf(s.order).sort((a,b)=>(g.sc[b]||0)-(g.sc[a]||0)),met=(a,b)=>(g.ss[a].o||[]).includes(b),out=[];
 if(P.length%2){let i=P.length-1;while(i>0&&met(P[i],BOT))i--;if(met(P[i],BOT))i=P.length-1;out.push([P.splice(i,1)[0],BOT])}
 let bud=4000;const go=L=>{if(!L.length)return[];const a=L[0];for(let i=1;i<L.length;i++){if(met(a,L[i])||bud--<0)continue;const r=go(L.filter((x,j)=>j&&j!=i));if(r)return[[a,L[i]],...r]}return null};
 const r=go(P)||P.reduce((o,x,i)=>(i%2?o[o.length-1].push(x):o.push([x]),o),[]);
 return r.concat(out).map(([a,b])=>{const d=(g.ss[a].f||0)-(b==BOT?9:g.ss[b].f||0);return d>0||(d==0&&Math.random()<.5)?[b,a]:[a,b]})}
function fresh(s){s.order.forEach(p=>{if(!s.game.ss[p])s.game.ss[p]={w:0,c:0,r:[],o:[],f:0,q:0,n:0,ms:0}})}

GAMES.mta={icon:'🐚',min:2,max:30,dur:20,tags:['skill'],opts:['mta1'],clk:g=>g.st=='d',join:1,core:{play,moves,lvl,best,rank},
 init(s){const g=s.game,n=s.order.length;g.n=(s.gopt||{}).mta1?1:n<=8?3:n<=16?4:5;g.ss={};g.ck=gTF();this.duel(s)},
 duel(s){const g=s.game,now=Date.now();fresh(s);gWait(g,600,'d');g.t0=now;const t=Math.round(BASE*1000*(g.ck||1)),gr=g.r?5000:15000;
  g.tb=pair(s).map(p=>{p.forEach((x,k)=>{if(x==BOT)return;g.ss[x].o.push(p[1-k]);if(!k)g.ss[x].f++});return{p,b:setup(),ply:0,t:[t,t],at:gr,L:[],c:[0,0],g:[0,0],lo:[0,0],w:null}});
  g.tb.forEach(t=>botGo(s,t));g.dl=due(g)},
 act(s,from,a){const g=s.game;if(g.st!='d')return;const i=bIdx(g,from),t=g.tb[i];if(!t||!live(t))return;const k=t.p.indexOf(from);
  /* nouvel hôte après une coupure : sa copie des autres duels peut dater ; chaque table renvoie la sienne si elle est plus récente */
  if(a.sy){const y=a.sy;let ok=false;try{ok=st.epoch>0&&Date.now()-hostSince<45000}catch(e){}
   if(!ok||!y||!(y.ply>t.ply)||y.w!=null||String(y.p)!==String(t.p)||!Array.isArray(y.b)||y.b.length!=N||!y.b.every(x=>x>=0&&x<=8)||!Array.isArray(y.t))return;
   Object.assign(t,{b:y.b,ply:y.ply,t:y.t.map(x=>+x||0),c:y.c,L:y.L||[],at:Date.now()-g.t0});botGo(s,t);g.dl=due(g);return t.p}
  if(a.q){end(s,t,1-k,'q');g.dl=due(g);return true}
  if(!Array.isArray(a.m)||turn(t)!=k||a.n!==t.ply)return;const m=[+a.m[0],+a.m[1]];if(!(t.b[m[0]]&&sd(t.b[m[0]])==k&&dests(t.b,m[0],lvl(t.ply)).includes(m[1])))return;
  /* justesse du coup : comparé au meilleur coup que voit l'IA (2 coups d'avance) */
  const z=g.ss[from];try{const R=rank(t.b,k,t.ply,2,0,50),x=R.find(x=>x.m[0]==m[0]&&x.m[1]==m[1]);if(x&&R.length>1){z.q+=1/(1+Math.max(0,Math.min(3000,R[0].v-x.v))/260);z.n++;z.ms+=Math.max(0,Date.now()-g.t0-t.at);if(t.ply>7)t.lo[k]=Math.min(t.lo[k],Math.max(-3000,R[0].v))}}catch(e){}
  doMove(s,t,m);botGo(s,t);g.dl=due(g);
  return live(t)?[...t.p,...s.players.map(p=>p.name).filter(n=>{const j=bIdx(g,n);return j<0||!live(g.tb[j])})]:true},
 /* quelqu'un quitte la partie : son duel est gagné par l'autre */
 out(s,n){const g=s.game;if(g.st!='d')return;const t=g.tb[bIdx(g,n)];if(t&&live(t)){end(s,t,1-t.p.indexOf(n),'f');g.dl=due(g)}},
 next(s){const g=s.game;
  if(g.st=='h'){g.r++;if(s.gjoin&&s.gjoin.length){gJn(s)}this.duel(s);return}
  const now=Date.now(),on=gWt(s);let idle=on.every(n=>g.done[n]);
  g.tb.forEach(t=>{if(!live(t))return;const k=turn(t);
   if(g.ck&&left(g,t,k,now)<=0){end(s,t,1-k,'t');return}
   if(idle){const v=evalB(t.b,0,t.ply);end(s,t,v>0?0:v<0?1:.5,'f');return}
   /* une personne déconnectée depuis plus d'une minute laisse le Kraken jouer à sa place (elle reprend la main en revenant) */
   if(t.p[k]!=BOT&&!on.includes(t.p[k])){const m=best(t.b,k,t.ply,2,150,200);if(m)doMove(s,t,m);botGo(s,t)}});
  if(g.tb.some(live)){g.dl=due(g);return}
  g.hv=g.tb.map(t=>({p:t.p,w:t.w,y:t.y,g:t.g}));
  const two=s.order.length==2&&s.order.some(p=>(g.ss[p]||{}).w>g.n/2);
  if(g.r+1>=g.n||two){g.over=1;return}gWait(g,25,'h',1)},
 /* rien n'est caché (information complète) ; tous les plateaux voyagent, pour que la partie survive si l'hôte disparaît */
 hide(g){return g.st=='d'?{...g,tb:g.tb.map(t=>({...t,lo:[0,0]}))}:g},
 fin(s){return{pts:s.game.sc}},
 log(s){const g=s.game,L=[];s.order.forEach(p=>{const z=g.ss[p];if(!z)return;if(z.up)L.push({k:'mtaU',n:[p]});if(z.w>=3&&z.w==z.r.length)L.push({k:'mtaP',n:[p]})});return L},

 /* ---------- vue ---------- */
 nm(p){return p==BOT?`<b class="mtkn">🦑 ${esc(GT('mtaK'))}</b>`:`${DT(p)}<b>${p==meN()?esc(GT('me')):esc(p)}</b>`},
 svg(g,t,v,o){/* v : camp vu en bas ; o : {on, sel, dst, thr} */const S=10,q3=Math.sqrt(3),L=lvl(t.ply),tt=toTide(t.ply),f=x=>+x.toFixed(2);
  const P=i=>v?OPP[i]:i,X=i=>S*q3*(C[P(i)][0]+C[P(i)][1]/2),Y=i=>S*1.5*C[P(i)][1];
  const hx=(i,k)=>[0,1,2,3,4,5].map(a=>{a=Math.PI/180*(60*a-30);return f(X(i)+S*k*Math.cos(a))+','+f(Y(i)+S*k*Math.sin(a))}).join(' ');
  const W=f(S*q3*(R0+.5)+1.5),H=f(S*(1.5*R0+1)+1.5),ls=t.L[t.L.length-1],an=t.ply%4;
  let h=`<svg class="mtb" viewBox="${-W} ${-H} ${2*W} ${2*H}" role="group" aria-label="${esc(GT('n_mta'))}">`;
  const sunk=ls&&ls.s.length?new Set(ls.s.map(x=>x[0])):null,just=ls&&lvl(ls.n)>L;
  for(let i=0;i<N;i++){const d=ring[i]>L,w=!d&&ring[i]==L&&tt<=6;h+=`<polygon class="c r${ring[i]}${d?' dead':''}${w?' wet':''}${!d&&ls&&(ls.f==i||ls.t==i)?' last':''}" points="${hx(i,.96)}"/>`;
   if(d&&just&&ring[i]==lvl(ls.n))h+=`<polygon class="c sink s${an}" points="${hx(i,.96)}"/>`}
  if(o.sel!=null)h+=`<polygon class="sel" points="${hx(o.sel,.9)}"/>`;
  const pc=(i,x,c,st)=>{const T=ty(x),me=sd(x)==v,a=X(i),b=Y(i);return `<g class="pc ${me?'a':'b'}${T==3?' pl':''} ${c||''}"${st?` style="${st}"`:''}><circle cx="${f(a)}" cy="${f(b)}" r="6.9"/><text class="e" x="${f(a)}" y="${f(b+.3)}">${EM[T]}</text>${T<3?`<circle class="nx" cx="${f(a+5)}" cy="${f(b+4.7)}" r="3.1"/><text class="n" x="${f(a+5)}" y="${f(b+4.9)}">${EM[nx(T)]}</text>`:''}</g>`};
  if(ls&&ls.c)h+=pc(ls.t,ls.c,'gone s'+an);if(sunk)ls.s.forEach(([i,x])=>h+=pc(i,x,'gone s'+an));
  const B=t.b;for(let i=0;i<N;i++)if(B[i]){const mv=t.L.find(l=>l.t==i&&l===(t.L.filter(z=>z.t==i).pop()));h+=pc(i,B[i],(mv?`mv m${an}`:'')+(o.thr&&o.thr.has(i)?' thr':''),mv?`--dx:${f(X(mv.f)-X(i))}px;--dy:${f(Y(mv.f)-Y(i))}px`:'')}
  (o.dst||[]).forEach(i=>h+=B[i]?`<polygon class="hit" points="${hx(i,.86)}"/>`:`<circle class="dot" cx="${f(X(i))}" cy="${f(Y(i))}" r="2.5"/>`);
  if(o.on)for(let i=0;i<N;i++){const own=B[i]&&sd(B[i])==v,ds=(o.dst||[]).includes(i);if(own||ds||B[i])h+=`<polygon class="tap" points="${hx(i,1)}" data-mt="${i}" role="button" tabindex="0" aria-label="${B[i]?EM[ty(B[i])]+(own?'':' ⚔️'):'→'} ${C[P(i)].join(',')}"/>`}
  return h+'</svg>'},
 bar(g,t,k,me){const now=nowH(),ms=left(g,t,k,now),act=live(t)&&turn(t)==k;return `<div class="mtbar ${act?'on':''} ${me?'me':''}"><i class="mtd ${me?'a':'b'}"></i><span class="mtn">${this.nm(t.p[k])}</span><span class="mtcp" aria-label="${esc(GT('mtaCp'))}">${t.c[k]?'⚔️ '+t.c[k]:''}</span>${g.ck&&t.p[k]!=BOT?`<b class="mtck ${ms<3e4?'low':''}" dir="ltr" ${act?`data-mck="${ms-(Math.max(0,g.t0+t.at-now))*0}" data-mcw="${Math.max(0,g.t0+t.at-now)}"`:''}>${clkT(ms)}</b>`:''}</div>`},
 tide(t){const n=toTide(t.ply),L=lvl(t.ply);return `<p class="mttd ${n<=6?'soon':''}">🌊 ${GTn('mtaTd',n)}</p>`},
 board(g,t,v,o){return `${this.bar(g,t,1-v,false)}${this.svg(g,t,v,o)}${this.bar(g,t,v,true)}${live(t)?this.tide(t):''}`},
 why(t,m){const k=t.p.indexOf(m),w=t.w==.5?'d':k<0?'x':t.w==k?'w':'l';return `<p class="mtres ${w}">${w=='x'?`🏆 ${this.nm(t.p[t.w])}`:GT('mtaR_'+w)}${t.y=='d'?'':` · <span>${GT('mtaY_'+t.y)}</span>`}${k>=0?` <b class="tpt" dir="ltr">+${t.g[k]}</b>`:''}</p>`},
 rk(s){const g=s.game,L=[...s.order].sort((a,b)=>(g.sc[b]||0)-(g.sc[a]||0)||(g.ss[b]||{}).c-(g.ss[a]||{}).c);let r=0,pv=null;return L.map((p,i)=>{if(g.sc[p]!==pv){r=i;pv=g.sc[p]}return[p,r]})},
 view(s){const g=s.game,m=meN(),R=this;
  if(g.st=='h'){const T=R.rk(s);return{html:`<div class="card c"><h3>${GT('mtaSt',{a:g.r+1,b:g.n})}</h3><div class="mtrk">${T.map(([p,r],i)=>`<div class="mtrr ga ${p==m?'me':''}" ${dl(Math.min(i,12),.1)}>${gMedal(r)}<span class="mtn">${R.nm(p)}</span><span class="mtrd">${(g.ss[p]||{r:[]}).r.map(x=>`<i class="${x}"></i>`).join('')}</span><b>${g.sc[p]||0}</b></div>`).join('')}</div><p class="gnote">${GT('mtaNx')}</p></div>`,bind(){const b=$('.mtrk'),e=$('.mtrr.me');if(b&&e&&GV.mtsc!==g.k){GV.mtsc=g.k;b.scrollTop=e.offsetTop-b.offsetTop-b.clientHeight/2}}}}
  const mi=bIdx(g,m),mt=g.tb[mi],pl=mt&&live(mt);
  if(pl){const v=mt.p.indexOf(m),L=lvl(mt.ply),my=turn(mt)==v,key=g.k+'.'+mt.ply;const my0=GV.mty;if(my0&&my0.k==g.k&&my0.gid==s.gid&&my0.t.ply>mt.ply&&String(my0.t.p)==String(mt.p)){if(my0.n!==s.epoch+'.'+s.v){my0.n=s.epoch+'.'+s.v;const c=my0.t;setTimeout(()=>{try{gs({sy:c})}catch(e){}},400)}}else GV.mty={k:g.k,gid:s.gid,t:JSON.parse(JSON.stringify(mt))};
   if(GV.mtk!==key){GV.mtk=key;GV.mts=null}
   const sel=GV.mts!=null&&mt.b[GV.mts]?GV.mts:null,dst=sel!=null?dests(mt.b,sel,L):[],mine=sel!=null&&sd(mt.b[sel])==v,thr=new Set();let pd=false;
   for(let i=0;i<N;i++)if(mt.b[i]&&sd(mt.b[i])==v){const pe=ty(mt.b[i])==3;if((GV.mtt||pe)&&attacked(mt.b,i,1-v,L)){thr.add(i);if(pe)pd=true}}
   const wt=toTide(mt.ply)<=2&&mt.b.some((x,i)=>x&&sd(x)==v&&ty(x)==3&&ring[i]==L);
   const msg=wt?`🌊 ${GT('mtaWp')}`:pd?`🐚 ${GT('mtaPd')}`:sel!=null&&ty(mt.b[sel])<3?`${EM[ty(mt.b[sel])]} ${GT('mtaM'+ty(mt.b[sel]))} → ${EM[nx(ty(mt.b[sel]))]}`:sel!=null?`🐚 ${GT('mtaM3')}`:my?GT('mtaGo'):'';
   return{html:`<div class="card c mtc">${R.board(g,mt,v,{on:true,sel,dst,thr})}<p class="mtmsg ${wt||pd?'al':''}" aria-live="polite">${msg}</p><div class="mtbt"><button class="ghost ${GV.mtt?'sel':''}" id="mtth" aria-pressed="${!!GV.mtt}">⚠️ ${GT('mtaTh')}</button><button class="ghost" id="mtq">🏳️ ${GT('mtaQ')}</button></div></div>`,
    hint:my?GT('mtaYou'):GT('mtaWait',{n:mt.p[1-v]==BOT?`<b>🦑 ${GT('mtaK')}</b>`:B(mt.p[1-v])}),mine:my,
    bind(){if(GV.mtsn!==key){const f=GV.mtsn==null;GV.mtsn=key;const ls=mt.L[mt.L.length-1];if(!f&&ls)try{ftone(ls.s.length?[[180,0,.3],[130,.1,.4]]:ls.c?[[300,0,.07],[200,.07,.12]]:my?[[523,0,.05],[660,.05,.07]]:[[440,0,.04]])}catch(e){}}
     const tap=i=>{if(my&&mine&&dst.includes(i)){GV.mts=null;gs({m:[sel,i],n:mt.ply});return}GV.mts=GV.mts===i||!mt.b[i]?null:i;render()};
     $$('[data-mt]').forEach(e=>{e.onclick=()=>tap(+e.dataset.mt);e.onkeydown=x=>{if(x.key=='Enter'||x.key==' '){x.preventDefault();tap(+e.dataset.mt)}}});
     $('#mtth').onclick=()=>{GV.mtt=GV.mtt?0:1;render()};$('#mtq').onclick=()=>ask(GT('mtaQa'),'🏳️ '+GT('mtaQ')).then(v=>v&&gs({q:1}))}}}
  /* duel fini, ou spectateur : on regarde les autres */
  const lv=g.tb.map((t,i)=>i).filter(i=>live(g.tb[i]));let w=GV.mtw&&GV.mtw[0]==g.k&&g.tb[GV.mtw[1]]?GV.mtw[1]:null;if(w==null)w=mt&&!GV['mtx'+g.k]?mi:lv[0]??0;
  const t=g.tb[w],v=t.p.includes(m)?t.p.indexOf(m):0;
  return{html:`<div class="card c mtc">${live(t)?'':R.why(t,m)}${t.b?R.board(g,t,v,{}):''}${g.tb.length>1?`<div class="mtls">${g.tb.map((x,i)=>`<button class="${i==w?'sel':''} ${live(x)?'lv':''}" data-mw="${i}">${x.p.map((p,k)=>`<span class="${x.w==k?'w':''}">${p==BOT?'🦑':DT(p)+esc(p)}</span>`).join(' ⚔️ ')}</button>`).join('')}</div>`:''}</div>`,
   hint:lv.length?GTn('mtaLv',lv.length):'…',mine:false,bind(){$$('[data-mw]').forEach(b=>b.onclick=()=>{GV.mtw=[g.k,+b.dataset.mw];render()})}}},
 /* portrait : ce que les duels ont montré */
 port(z){const q=z.n?z.q/z.n:0,s=z.n?z.ms/z.n/1000:99;return z.up?'up':q>=.9?'br':s<7?'fa':z.c>=4*z.r.length?'at':q>=.62?'pl':'ex'},
 endView(s){const g=s.game,R=this,m=meN(),hd=`<p class="mut mtlg">🏆 ${GT('mtaLw')} · ⚔️ ${GT('mtaCp')} · 🎯 ${GT('mtaLq')}</p>`,PE={up:'🔥',br:'🧠',fa:'⚡',at:'🗡️',pl:'♟️',ex:'🧭'};
  return `<div class="mtpf">${R.rk(s).filter(([p])=>g.ss[p]&&g.ss[p].r.length).map(([p],i)=>{const z=g.ss[p],k=R.port(z);return `<div class="mtpr ga ${p==m?'me':''}" ${dl(Math.min(i,10),.4)}><span class="mtpe">${PE[k]}</span><span class="mtpx"><span class="mtn">${R.nm(p)}</span><small>${GT('mtaP_'+k)}</small></span><span class="mtpn" dir="ltr">🏆 ${z.w} · ⚔️ ${z.c}${z.n?` · 🎯 ${Math.round(100*z.q/z.n)}%`:''}</span></div>`}).join('')}</div>${hd}`}};
/* heure de l'hôte vue d'ici ; pendules tenues à jour sans redessiner */
const nowH=()=>{try{return (st.updatedAt||Date.now())+(Date.now()-(isHost?st.updatedAt||Date.now():RCV||Date.now()))}catch(e){return Date.now()}};
const clkT=ms=>{const s=Math.ceil(ms/1000);return ms<1e4?(ms/1000).toFixed(1):Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
if(typeof document!='undefined')setInterval(()=>{document.querySelectorAll('[data-mck]').forEach(e=>{if(e._t==null){e._t=performance.now()}const ms=Math.max(0,+e.dataset.mck-Math.max(0,performance.now()-e._t-(+e.dataset.mcw||0))),x=clkT(ms);if(e.textContent!==x){e.textContent=x;e.classList.toggle('low',ms<3e4)}})},200);

/* ---------- guide animé ---------- */
const th=(i,h,d,c,x)=>TU.e(TUH[i][0],TUH[i][1],h,d,c||'p big',x);
GAMES.mta.tut=[
 {k:'tu_mta1',d:7,s:()=>tuHex()+th(0,'🦀',.1)+[1,2,3,4,5,6].map(i=>th(i,TU.cd('●'),.6+.06*i,'p o','--o:2.2s')).join('')+TU.e(40,40,'🐬',2.6,'p big')+TU.e(40,74,TU.cd('⤴ 2'),2.9,'p')+TU.e(262,40,'🦈',3.6,'p big')+TU.e(262,74,TU.cd('⟶⟶'),3.9,'p')},
 {k:'tu_mta2',d:7,s:()=>tuHex()+TU.mv(...TUH[4],...TUH[0],'🦀',.5,'o big','--o:1.5s')+th(0,'🐬',1.5,'p big o','--o:3.6s')+th(0,'🦈',3.6,'p big o','--o:5.2s')+th(0,'🦀',5.2)+TU.e(150,168,TU.cd('🦀 → 🐬 → 🦈 → 🦀','ok'),.2,'a')},
 {k:'tu_mta3',d:6,s:()=>tuHex()+th(1,'🐚',.1,'a big o','--o:2s')+TU.mv(...TUH[4],...TUH[1],'🦈',1.2,'o big','--o:2.6s')+th(1,'🦀',2.6)+TU.e(150,24,'🏆',3,'p big')},
 {k:'tu_mta4',d:6,s:()=>tuHex(0)+th(5,'🦈',0,'a big o','--o:2s')+th(0,'🐚',0,'a big')+TU.e(150,24,TU.cd('🌊 3'),.1,'a o','--o:1s')+TU.e(150,24,TU.cd('🌊 1','no'),1,'p o','--o:2s')+th(5,'🌊',2)+th(6,'🌊',2.1)+th(4,'🌊',2.2)+th(1,'🌊',2.3)},
 {k:'tu_mta5',d:6,s:()=>[0,1].map(i=>TU.e(60,50+80*i,TU.av(i*2),.1)+TU.e(150,50+80*i,'⚔️',.3,'p big')+TU.e(240,50+80*i,TU.av(i*2+1),.1)).join('')+TU.e(60,22,TU.pt('+10'),1.6,'p')+TU.e(240,102,TU.pt('+10'),2.2,'p')}];

if(typeof document!='undefined'){const c=document.createElement('style');c.id='mta-css';c.textContent=`
.mtc{--ma:#ffb52e;--ma2:#fff0c4;--mae:#a86400;--mb:#7a54d8;--mb2:#e0d3ff;--mbe:#3f2494}
.mtb{display:block;width:100%;max-width:520px;margin:6px auto;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;overflow:visible}
.mtb text{text-anchor:middle;dominant-baseline:central;pointer-events:none}
.mtb .c{stroke:var(--paper);stroke-width:.8;stroke-linejoin:round}
.mtb .r0{fill:#2f8ea6}.mtb .r1{fill:#469fb4}.mtb .r2{fill:#62b2c3}.mtb .r3{fill:#84c6d2}.mtb .r4{fill:#a9dae1}
[data-theme=dark] .mtb .r0{fill:#3d94ab}[data-theme=dark] .mtb .r1{fill:#2f8096}[data-theme=dark] .mtb .r2{fill:#266c82}[data-theme=dark] .mtb .r3{fill:#1f596d}[data-theme=dark] .mtb .r4{fill:#1a4859}
.mtb .dead{fill:var(--mut);fill-opacity:.08;stroke:var(--mut);stroke-opacity:.35;stroke-width:.4;stroke-dasharray:1.4 1.4}
.mtb .sink{fill:#2f78b8;pointer-events:none}
.mtb .last{stroke:#fff;stroke-width:1.2}
.mtb .wet{animation:mtwet 1.1s ease-in-out infinite alternate}@keyframes mtwet{to{fill:#1d4f86}}
.mtb .sel{fill:#fff;fill-opacity:.35;stroke:#fff;stroke-width:1.4;pointer-events:none}
.mtb .dot{fill:#fff;stroke:#0d4555;stroke-width:.6;pointer-events:none}
.mtb .hit{fill:none;stroke:#e5322d;stroke-width:1.9;stroke-linejoin:round;pointer-events:none}
.mtb .tap{fill:transparent;cursor:pointer;outline:none}.mtb .tap:focus-visible{stroke:#fff;stroke-width:1.6}
@media (hover:hover){.mtb .tap:hover{fill:#fff;fill-opacity:.16}}
.mtb .pc{pointer-events:none}
.mtb .pc circle{stroke-width:1.1}.mtb .pc.a circle{fill:var(--ma2);stroke:var(--mae)}.mtb .pc.b circle{fill:var(--mb);stroke:var(--mbe)}
.mtb .pc.a>circle:first-child{fill:var(--ma)}
.mtb .pc .nx{stroke-width:.5}.mtb .pc.b .nx{fill:var(--mb2)}
.mtb .pc.pl>circle:first-child{stroke-width:1.9;stroke:#fff;filter:drop-shadow(0 0 1px #0d3a4a)}
.mtb .e{font-size:8.6px}.mtb .n{font-size:4.1px}
.mtb .thr>circle:first-child{stroke:#e5322d;stroke-width:2;animation:mtthr .6s ease-in-out infinite alternate}@keyframes mtthr{to{stroke-opacity:.35}}
${[0,1,2,3].map(i=>`.mtb .mv.m${i}{animation:mtmv${i} .42s cubic-bezier(.3,1.2,.5,1) both}@keyframes mtmv${i}{from{transform:translate(var(--dx),var(--dy))}}.mtb .gone.s${i}{animation:mtgo${i} .55s .22s ease both}@keyframes mtgo${i}{to{opacity:0;transform:translateY(5px)}}.mtb .sink.s${i}{animation:mtsk${i} 1.1s ease both}@keyframes mtsk${i}{to{opacity:0}}`).join('')}
.mtbar{display:flex;align-items:center;gap:8px;max-width:520px;margin:0 auto;padding:6px 10px;border-radius:12px;border:2px solid transparent;min-height:42px}
.mtbar.on{border-color:var(--gold,#e8a33a);background:color-mix(in srgb,var(--gold,#e8a33a) 12%,transparent)}
.mtd{width:14px;height:14px;border-radius:50%;flex:none;border:2px solid}.mtd.a{background:var(--ma);border-color:var(--mae)}.mtd.b{background:var(--mb);border-color:var(--mbe)}
.mtbar .mtn .dot{display:none}
.mtn{display:inline-flex;align-items:center;gap:6px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mtcp{margin-inline-start:auto;font:700 13px Nunito,sans-serif;color:var(--mut);white-space:nowrap}
.mtck{font:600 20px Fredoka,Nunito,sans-serif;font-variant-numeric:tabular-nums;min-width:56px;text-align:end}.mtck.low{color:var(--bad,#d9534f)}
.mttd{margin:4px 0 0;font:700 13px Nunito,sans-serif;color:var(--mut)}.mttd.soon{color:#2277b8}[data-theme=dark] .mttd.soon{color:#7cc8ff}
.mtmsg{min-height:22px;margin:4px 0 8px;font:700 14.5px Nunito,sans-serif}.mtmsg.al{color:var(--bad,#d9534f)}
.mtbt{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}.mtbt button{padding:7px 14px;font-size:13.5px;border-radius:99px}
.mtres{font:600 18px Fredoka,Nunito,sans-serif;margin:0 0 6px}.mtres span:not(.mtn):not(.dot){font:600 14px Nunito,sans-serif;color:var(--mut)}
.mtls{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:12px;max-height:210px;overflow:auto;padding:3px}
.mtls button{font:600 13px Nunito,sans-serif;padding:6px 10px;border-radius:10px;opacity:.65}.mtls button.lv{opacity:1}.mtls .w{font-weight:900}.mtls .w::after{content:' 🏆'}
.mtrk{display:grid;gap:5px;max-height:420px;overflow:auto}
.mtrr,.mtpr{display:flex;align-items:center;gap:8px;padding:5px 10px;border-radius:12px;background:var(--paper2);text-align:start}.mtrr.me,.mtpr.me{outline:2px solid var(--gold,#e8a33a);outline-offset:-2px}
.mtrr .gmdl{width:28px;height:28px;flex:none}.mtrr>b{font:600 18px Fredoka,Nunito,sans-serif;min-width:28px;text-align:end}
.mtrd{margin-inline-start:auto;display:flex;gap:4px}.mtrd i{width:10px;height:10px;border-radius:50%;background:var(--mut);opacity:.45}.mtrd .w{background:#2aa36b;opacity:1}.mtrd .l{background:#d9534f;opacity:1}
.mtpf{display:grid;gap:6px;margin-top:14px;max-height:460px;overflow:auto}.mtpe{font-size:24px}.mtpx{flex:1;min-width:0;display:grid}.mtpx small{font-size:12.5px;color:var(--mut);line-height:1.25}
.mtpn{font:700 12.5px Nunito,sans-serif;white-space:nowrap}.mtlg{font-size:12px;margin-top:6px}
@media (max-width:430px){.mtc{padding-inline:8px}.mtpr{flex-wrap:wrap}.mtpn{width:100%;text-align:end}}
@media (prefers-reduced-motion:reduce){.mtb *{animation:none!important}.mtb .gone,.mtb .sink{display:none}}
`;document.head.appendChild(c)}
})();
