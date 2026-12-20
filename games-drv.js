/* =====================================================================
   🖍️ LA DÉRIVE — fiche (dessin et téléphone sans fil, 2 à 8, ~12 min)
   Autant d'albums que de personnes ; tout le monde joue en même temps, chacun sur un album, puis on les fait tourner.
   Écrire une phrase → la dessiner → décrire le dessin → dessiner la description… (7 pages : on finit sur une phrase).
   LA MER : à chaque dessin (dès le 1er à deux ; à partir du 2e dessin de l'album sinon) un détail secret s'ajoute à la
     phrase, vu seulement par qui dessine. C'est ce qui rend le jeu possible À DEUX : on ne sait jamais ce qui a changé.
   Page manquante (absence, temps écoulé) : sautée, la personne suivante reprend la dernière page existante.
   Dévoilement album par album, dessin rejoué trait par trait ; ❤️ une page par album (pas la sienne) : +1 à qui l'a faite.
   Fin : le musée (page préférée), relecture, album gardé en image.
   Réseau : chacun ne reçoit que sa page à traiter (hide) ; les pages vues sont gardées en mémoire et rendues au nouvel
     hôte s'il change (act.sy).
   ===================================================================== */
(function(){
const W=window,GAMES=W.GAMES,GI18N=W.GI18N,GT=W.GT,X=W.GKit;if(!GAMES||!X)return;
const {gWait,gs,meN,dl,GV,TU,gRem,gPool,GC}=X;
/* ---------- textes ---------- */
/* réserves : une ligne = fr ¦ en ¦ es ¦ it ¦ de ¦ ru ¦ zh ¦ he ¦ pt. Phrase de départ = sujet + action (combinables à l'infini). */
const LGS=['fr','en','es','it','de','ru','zh','he','pt'];
const PL=(k,t)=>{const R=t.trim().split('\n').map(x=>x.split('¦').map(y=>y.trim()));LGS.forEach((l,i)=>{if(GI18N[l])GI18N[l][k]=R.map(r=>r[i]||r[1]).join('|')})};
PL('drvs',`
Un requin ¦ A shark ¦ Un tiburón ¦ Uno squalo ¦ Ein Hai ¦ Акула ¦ 一条鲨鱼 ¦ כריש ¦ Um tubarão
Une grand-mère ¦ A grandma ¦ Una abuela ¦ Una nonna ¦ Eine Oma ¦ Бабушка ¦ 一位老奶奶 ¦ סבא ¦ Uma avó
Un pirate ¦ A pirate ¦ Un pirata ¦ Un pirata ¦ Ein Pirat ¦ Пират ¦ 一个海盗 ¦ פיראט ¦ Um pirata
Un pingouin ¦ A penguin ¦ Un pingüino ¦ Un pinguino ¦ Ein Pinguin ¦ Пингвин ¦ 一只企鹅 ¦ פינגווין ¦ Um pinguim
Un fantôme ¦ A ghost ¦ Un fantasma ¦ Un fantasma ¦ Ein Gespenst ¦ Привидение ¦ 一个幽灵 ¦ רוח רפאים זכר ¦ Um fantasma
Un dinosaure ¦ A dinosaur ¦ Un dinosaurio ¦ Un dinosauro ¦ Ein Dinosaurier ¦ Динозавр ¦ 一只恐龙 ¦ דינוזאור ¦ Um dinossauro
Un cactus ¦ A cactus ¦ Un cactus ¦ Un cactus ¦ Ein Kaktus ¦ Кактус ¦ 一株仙人掌 ¦ קקטוס ¦ Um cacto
Une patate ¦ A potato ¦ Una patata ¦ Una patata ¦ Eine Kartoffel ¦ Картошка ¦ 一个土豆 ¦ תפוח אדמה ¦ Uma batata
Un vampire ¦ A vampire ¦ Un vampiro ¦ Un vampiro ¦ Ein Vampir ¦ Вампир ¦ 一个吸血鬼 ¦ ערפד ¦ Um vampiro
Une pieuvre ¦ An octopus ¦ Un pulpo ¦ Un polpo ¦ Ein Oktopus ¦ Осьминог ¦ 一只章鱼 ¦ תמנון ¦ Um polvo
Un extraterrestre ¦ An alien ¦ Un extraterrestre ¦ Un alieno ¦ Ein Alien ¦ Инопланетянин ¦ 一个外星人 ¦ חייזר ¦ Um extraterrestre
Un chat ¦ A cat ¦ Un gato ¦ Un gatto ¦ Eine Katze ¦ Кот ¦ 一只猫 ¦ חתול ¦ Um gato
Un facteur ¦ A postman ¦ Un cartero ¦ Un postino ¦ Ein Briefträger ¦ Почтальон ¦ 一个邮递员 ¦ דוור ¦ Um carteiro
Un escargot ¦ A snail ¦ Un caracol ¦ Una lumaca ¦ Eine Schnecke ¦ Улитка ¦ 一只蜗牛 ¦ חילזון ¦ Um caracol
Un dragon ¦ A dragon ¦ Un dragón ¦ Un drago ¦ Ein Drache ¦ Дракон ¦ 一条龙 ¦ דרקון ¦ Um dragão
Un robot ¦ A robot ¦ Un robot ¦ Un robot ¦ Ein Roboter ¦ Робот ¦ 一个机器人 ¦ רובוט ¦ Um robô
Une girafe ¦ A giraffe ¦ Una jirafa ¦ Una giraffa ¦ Eine Giraffe ¦ Жираф ¦ 一只长颈鹿 ¦ פיל ¦ Uma girafa
Un bonhomme de neige ¦ A snowman ¦ Un muñeco de nieve ¦ Un pupazzo di neve ¦ Ein Schneemann ¦ Снеговик ¦ 一个雪人 ¦ איש שלג ¦ Um boneco de neve
Un chevalier ¦ A knight ¦ Un caballero ¦ Un cavaliere ¦ Ein Ritter ¦ Рыцарь ¦ 一名骑士 ¦ אביר ¦ Um cavaleiro
Une licorne ¦ A unicorn ¦ Un unicornio ¦ Un unicorno ¦ Ein Einhorn ¦ Единорог ¦ 一只独角兽 ¦ חד־קרן ¦ Um unicórnio
Un crabe ¦ A crab ¦ Un cangrejo ¦ Un granchio ¦ Eine Krabbe ¦ Краб ¦ 一只螃蟹 ¦ סרטן ים ¦ Um caranguejo
Un sumo ¦ A sumo wrestler ¦ Un luchador de sumo ¦ Un lottatore di sumo ¦ Ein Sumoringer ¦ Сумоист ¦ 一名相扑手 ¦ מתאבק סומו ¦ Um lutador de sumô
Une momie ¦ A mummy ¦ Una momia ¦ Una mummia ¦ Eine Mumie ¦ Мумия ¦ 一具木乃伊 ¦ שלד ¦ Uma múmia
Un pigeon ¦ A pigeon ¦ Una paloma ¦ Un piccione ¦ Eine Taube ¦ Голубь ¦ 一只鸽子 ¦ תרנגול ¦ Um pombo
Un magicien ¦ A magician ¦ Un mago ¦ Un mago ¦ Ein Zauberer ¦ Фокусник ¦ 一个魔术师 ¦ קוסם ¦ Um mágico
Un hot-dog ¦ A hot dog ¦ Un perrito caliente ¦ Un hot dog ¦ Ein Hotdog ¦ Хот-дог ¦ 一根热狗 ¦ נקניקיה עם שפם ¦ Um cachorro-quente
Un yéti ¦ A yeti ¦ Un yeti ¦ Uno yeti ¦ Ein Yeti ¦ Йети ¦ 一个雪怪 ¦ יטי ¦ Um iéti
Un astronaute ¦ An astronaut ¦ Un astronauta ¦ Un astronauta ¦ Ein Astronaut ¦ Космонавт ¦ 一名宇航员 ¦ אסטרונאוט ¦ Um astronauta
Un avocat (le fruit) ¦ An avocado ¦ Un aguacate ¦ Un avocado ¦ Eine Avocado ¦ Авокадо ¦ 一个牛油果 ¦ אבוקדו ¦ Um abacate
Un roi ¦ A king ¦ Un rey ¦ Un re ¦ Ein König ¦ Король ¦ 一位国王 ¦ מלך ¦ Um rei
Une baleine ¦ A whale ¦ Una ballena ¦ Una balena ¦ Ein Wal ¦ Кит ¦ 一头鲸鱼 ¦ לווייתן ¦ Uma baleia
Un ninja ¦ A ninja ¦ Un ninja ¦ Un ninja ¦ Ein Ninja ¦ Ниндзя ¦ 一个忍者 ¦ נינג'ה ¦ Um ninja
Un canapé ¦ A sofa ¦ Un sofá ¦ Un divano ¦ Ein Sofa ¦ Диван ¦ 一张沙发 ¦ כיסא ¦ Um sofá
Un chef cuisinier ¦ A chef ¦ Un chef ¦ Uno chef ¦ Ein Koch ¦ Повар ¦ 一位大厨 ¦ שף ¦ Um chef
Une tortue ¦ A turtle ¦ Una tortuga ¦ Una tartaruga ¦ Eine Schildkröte ¦ Черепаха ¦ 一只乌龟 ¦ צב ¦ Uma tartaruga
Un détective ¦ A detective ¦ Un detective ¦ Un detective ¦ Ein Detektiv ¦ Детектив ¦ 一名侦探 ¦ בלש ¦ Um detetive
`);
PL('drva',`
qui apprend à danser ¦ learning to dance ¦ que aprende a bailar ¦ che impara a ballare ¦ beim Tanzenlernen ¦ учится танцевать ¦ 在学跳舞 ¦ לומד לרקוד ¦ que aprende a dançar
qui rate son bus ¦ missing the bus ¦ que pierde el autobús ¦ che perde l'autobus ¦ beim Busverpassen ¦ опаздывает на автобус ¦ 没赶上公交车 ¦ מפספס את האוטובוס ¦ que perde o ônibus
qui fait du yoga ¦ doing yoga ¦ que hace yoga ¦ che fa yoga ¦ beim Yoga ¦ занимается йогой ¦ 在做瑜伽 ¦ עושה יוגה ¦ que faz ioga
qui vole une pizza ¦ stealing a pizza ¦ que roba una pizza ¦ che ruba una pizza ¦ beim Pizzaklauen ¦ крадёт пиццу ¦ 在偷披萨 ¦ גונב פיצה ¦ que rouba uma pizza
chez le coiffeur ¦ at the hairdresser's ¦ en la peluquería ¦ dal parrucchiere ¦ beim Friseur ¦ в парикмахерской ¦ 在理发店 ¦ אצל הספר ¦ no cabeleireiro
qui a peur d'une souris ¦ scared of a mouse ¦ que tiene miedo de un ratón ¦ che ha paura di un topo ¦ mit Angst vor einer Maus ¦ боится мышки ¦ 被老鼠吓坏了 ¦ מפחד מעכבר ¦ que tem medo de um rato
qui passe son permis ¦ taking a driving test ¦ que se saca el carné de conducir ¦ che fa l'esame di guida ¦ bei der Fahrprüfung ¦ сдаёт на права ¦ 在考驾照 ¦ עושה טסט נהיגה ¦ que faz a prova de direção
qui chante sous la douche ¦ singing in the shower ¦ que canta en la ducha ¦ che canta sotto la doccia ¦ beim Singen unter der Dusche ¦ поёт в душе ¦ 在浴室里唱歌 ¦ שר במקלחת ¦ que canta no chuveiro
qui prend un selfie ¦ taking a selfie ¦ que se hace un selfi ¦ che si fa un selfie ¦ beim Selfie ¦ делает селфи ¦ 在自拍 ¦ מצלם סלפי ¦ que tira uma selfie
coincé dans un ascenseur ¦ stuck in a lift ¦ dentro de un ascensor averiado ¦ dentro un ascensore guasto ¦ im Aufzug gefangen ¦ в сломанном лифте ¦ 被困在电梯里 ¦ תקוע במעלית ¦ dentro de um elevador quebrado
qui fait la sieste ¦ taking a nap ¦ que duerme la siesta ¦ che fa un pisolino ¦ beim Mittagsschlaf ¦ дремлет после обеда ¦ 在睡午觉 ¦ עושה שנ״צ ¦ que tira uma soneca
qui gagne au loto ¦ winning the lottery ¦ que gana la lotería ¦ che vince la lotteria ¦ beim Lottogewinn ¦ выигрывает в лотерею ¦ 中了彩票 ¦ זוכה בלוטו ¦ que ganha na loteria
en plein entretien d'embauche ¦ at a job interview ¦ en una entrevista de trabajo ¦ a un colloquio di lavoro ¦ beim Vorstellungsgespräch ¦ на собеседовании ¦ 在参加面试 ¦ בראיון עבודה ¦ numa entrevista de emprego
qui promène son chien ¦ walking a dog ¦ que pasea al perro ¦ che porta a spasso il cane ¦ beim Gassigehen ¦ выгуливает собаку ¦ 在遛狗 ¦ מטייל עם כלב ¦ que passeia com o cachorro
qui cuisine des crêpes ¦ making pancakes ¦ que hace tortitas ¦ che prepara le crêpe ¦ beim Pfannkuchenbacken ¦ печёт блины ¦ 在煎薄饼 ¦ מכין פנקייקים ¦ que faz panquecas
qui joue de la guitare ¦ playing guitar ¦ que toca la guitarra ¦ che suona la chitarra ¦ beim Gitarrespielen ¦ играет на гитаре ¦ 在弹吉他 ¦ מנגן בגיטרה ¦ que toca violão
perdu chez IKEA ¦ lost in a furniture store ¦ en un laberinto de muebles ¦ in un labirinto di mobili ¦ verirrt im Möbelhaus ¦ в лабиринте мебельного магазина ¦ 在家具城迷路了 ¦ אבוד בחנות רהיטים ¦ num labirinto de móveis
qui fait du surf ¦ surfing ¦ que hace surf ¦ che fa surf ¦ beim Surfen ¦ катается на сёрфе ¦ 在冲浪 ¦ גולש על גלים ¦ que surfa
qui se bat contre un moustique ¦ fighting a mosquito ¦ que lucha contra un mosquito ¦ che combatte una zanzara ¦ im Kampf gegen eine Mücke ¦ сражается с комаром ¦ 在和蚊子搏斗 ¦ נלחם ביתוש ¦ que luta contra um mosquito
qui demande quelqu'un en mariage ¦ proposing marriage ¦ que pide matrimonio ¦ che fa una proposta di matrimonio ¦ beim Heiratsantrag ¦ делает предложение руки и сердца ¦ 在求婚 ¦ מציע נישואים ¦ que pede alguém em casamento
qui mange une glace trop grande ¦ eating a huge ice cream ¦ que come un helado gigante ¦ che mangia un gelato gigante ¦ mit einem riesigen Eis ¦ ест огромное мороженое ¦ 在吃超大冰淇淋 ¦ אוכל גלידה ענקית ¦ que come um sorvete gigante
qui rate un château de sable ¦ failing at a sandcastle ¦ ante un castillo de arena derrumbado ¦ davanti a un castello di sabbia crollato ¦ vor einer eingestürzten Sandburg ¦ строит кривой замок из песка ¦ 把沙堡堆塌了 ¦ ליד ארמון חול שקרס ¦ diante de um castelo de areia caído
chez le dentiste ¦ at the dentist's ¦ en el dentista ¦ dal dentista ¦ beim Zahnarzt ¦ у стоматолога ¦ 在看牙医 ¦ אצל רופא השיניים ¦ no dentista
qui cache un trésor ¦ hiding a treasure ¦ que esconde un tesoro ¦ che nasconde un tesoro ¦ beim Schatzverstecken ¦ прячет сокровище ¦ 在藏宝藏 ¦ מחביא אוצר ¦ que esconde um tesouro
qui fait un bras de fer ¦ arm wrestling ¦ que echa un pulso ¦ che fa braccio di ferro ¦ beim Armdrücken ¦ борется на руках ¦ 在掰手腕 ¦ עושה הורדת ידיים ¦ que faz queda de braço
qui regarde un film triste ¦ watching a sad movie ¦ que ve una película triste ¦ che guarda un film triste ¦ bei einem traurigen Film ¦ смотрит грустный фильм ¦ 在看催泪电影 ¦ רואה סרט עצוב ¦ que vê um filme triste
qui fait du camping ¦ camping ¦ de acampada ¦ in campeggio ¦ beim Camping ¦ живёт в палатке ¦ 在露营 ¦ עושה קמפינג ¦ num acampamento
qui apprend à faire du vélo ¦ learning to ride a bike ¦ que aprende a montar en bici ¦ che impara ad andare in bici ¦ beim Radfahrenlernen ¦ учится ездить на велосипеде ¦ 在学骑自行车 ¦ לומד לרכוב על אופניים ¦ que aprende a andar de bicicleta
qui fait la queue aux toilettes ¦ queueing for the toilet ¦ en la cola del baño ¦ in fila per il bagno ¦ in der Klo-Warteschlange ¦ стоит в очереди в туалет ¦ 在排队上厕所 ¦ עומד בתור לשירותים ¦ na fila do banheiro
qui soulève des haltères ¦ lifting weights ¦ que levanta pesas ¦ che solleva pesi ¦ beim Gewichtheben ¦ поднимает штангу ¦ 在举重 ¦ מרים משקולות ¦ que levanta pesos
qui vend des tapis volants ¦ selling flying carpets ¦ que vende alfombras voladoras ¦ che vende tappeti volanti ¦ als Verkäufer fliegender Teppiche ¦ продаёт ковры-самолёты ¦ 在卖飞毯 ¦ מוכר שטיחים מעופפים ¦ que vende tapetes voadores
qui se regarde dans le miroir ¦ looking in the mirror ¦ ante el espejo ¦ davanti allo specchio ¦ vor dem Spiegel ¦ смотрится в зеркало ¦ 在照镜子 ¦ מסתכל במראה ¦ diante do espelho
qui joue aux échecs tout seul ¦ playing chess alone ¦ que juega al ajedrez a solas ¦ che gioca a scacchi in solitaria ¦ beim Schach gegen sich selbst ¦ играет в шахматы без соперника ¦ 独自下棋 ¦ משחק שחמט לבד ¦ que joga xadrez sem ninguém
qui tond la pelouse ¦ mowing the lawn ¦ que corta el césped ¦ che taglia l'erba ¦ beim Rasenmähen ¦ косит газон ¦ 在割草 ¦ מכסח דשא ¦ que corta a grama
sur des montagnes russes ¦ on a roller coaster ¦ en una montaña rusa ¦ sulle montagne russe ¦ auf der Achterbahn ¦ на американских горках ¦ 在坐过山车 ¦ על רכבת הרים ¦ numa montanha-russa
qui ouvre un cadeau décevant ¦ opening a disappointing gift ¦ ante un regalo decepcionante ¦ davanti a un regalo deludente ¦ mit einem enttäuschenden Geschenk ¦ открывает неудачный подарок ¦ 拆开一份失望的礼物 ¦ פותח מתנה מאכזבת ¦ diante de um presente decepcionante
qui sauve le monde ¦ saving the world ¦ que salva el mundo ¦ che salva il mondo ¦ beim Weltretten ¦ спасает мир ¦ 在拯救世界 ¦ מציל את העולם ¦ que salva o mundo
qui fait un exposé ¦ giving a speech ¦ que da un discurso ¦ che tiene un discorso ¦ beim Redenhalten ¦ выступает с речью ¦ 在做演讲 ¦ נושא נאום ¦ que faz um discurso
qui pêche une chaussure ¦ fishing up a shoe ¦ que pesca un zapato ¦ che pesca una scarpa ¦ beim Angeln eines Schuhs ¦ вылавливает ботинок ¦ 钓上一只鞋 ¦ דג נעל ¦ que pesca um sapato
qui souffle ses bougies ¦ blowing out birthday candles ¦ que sopla las velas ¦ che spegne le candeline ¦ beim Kerzenausblasen ¦ задувает свечи на торте ¦ 在吹生日蜡烛 ¦ מכבה נרות יום הולדת ¦ que sopra as velinhas
`);
PL('drva1',`
à son premier rendez-vous ¦ on a first date ¦ en su primera cita ¦ al primo appuntamento ¦ beim ersten Date ¦ на первом свидании ¦ 第一次约会 ¦ בדייט ראשון ¦ no primeiro encontro
qui drague au bar ¦ flirting at the bar ¦ que liga en el bar ¦ che rimorchia al bar ¦ beim Flirten an der Bar ¦ флиртует в баре ¦ 在酒吧搭讪 ¦ מפלרטט בבר ¦ que paquera no bar
qui envoie un texto coquin à la mauvaise personne ¦ sending a flirty text to the wrong person ¦ que manda un mensaje picante a la persona equivocada ¦ che manda un messaggio piccante alla persona sbagliata ¦ mit einer heißen Nachricht an die falsche Person ¦ шлёт пикантное сообщение не тому человеку ¦ 把撩人短信发错了人 ¦ שולח הודעה נועזת לאדם הלא נכון ¦ que manda uma mensagem picante para a pessoa errada
en peignoir avec une rose entre les dents ¦ in a bathrobe with a rose between the teeth ¦ en albornoz con una rosa entre los dientes ¦ in accappatoio con una rosa tra i denti ¦ im Bademantel mit Rose zwischen den Zähnen ¦ в халате с розой в зубах ¦ 穿着浴袍叼着玫瑰 ¦ בחלוק עם ורד בין השיניים ¦ de roupão com uma rosa entre os dentes
qui tente un massage romantique ¦ attempting a romantic massage ¦ que intenta un masaje romántico ¦ che tenta un massaggio romantico ¦ beim Versuch einer romantischen Massage ¦ пробует делать романтический массаж ¦ 尝试浪漫按摩 ¦ מנסה עיסוי רומנטי ¦ que tenta uma massagem romântica
qui se cache dans un placard ¦ hiding in a wardrobe ¦ que se esconde en un armario ¦ che si nasconde in un armadio ¦ im Kleiderschrank versteckt ¦ прячется в шкафу ¦ 躲在衣柜里 ¦ מתחבא בארון ¦ que se esconde num armário
qui rate son bisou ¦ missing a kiss ¦ que falla un beso ¦ che sbaglia un bacio ¦ beim danebengegangenen Kuss ¦ промахивается с поцелуем ¦ 亲吻亲歪了 ¦ מפספס נשיקה ¦ que erra o beijo
qui prépare un dîner aux chandelles ¦ preparing a candlelit dinner ¦ que prepara una cena con velas ¦ che prepara una cena a lume di candela ¦ beim Candle-Light-Dinner ¦ готовит ужин при свечах ¦ 在准备烛光晚餐 ¦ מכין ארוחה לאור נרות ¦ que prepara um jantar à luz de velas
en caleçon à cœurs ¦ in heart-print underwear ¦ en calzoncillos de corazones ¦ in mutande a cuori ¦ in Herzchen-Unterwäsche ¦ в трусах с сердечками ¦ 穿着爱心内裤 ¦ בתחתוני לבבות ¦ de cueca de corações
qui danse un slow collé-serré ¦ slow dancing very close ¦ que baila muy arrimado ¦ che balla un lento strettissimo ¦ beim engen Schmusetanz ¦ танцует медляк в обнимку ¦ 在贴身慢舞 ¦ רוקד סלואו צמוד ¦ que dança bem coladinho
dans un jacuzzi ¦ in a hot tub ¦ en un jacuzzi ¦ in una vasca idromassaggio ¦ im Whirlpool ¦ в джакузи ¦ 在泡按摩浴缸 ¦ בג'קוזי ¦ numa jacuzzi
qui lit un roman torride ¦ reading a steamy novel ¦ que lee una novela tórrida ¦ che legge un romanzo bollente ¦ mit einem heißen Roman ¦ читает страстный роман ¦ 在看火辣小说 ¦ קורא רומן לוהט ¦ que lê um romance quente
qui fait un strip-tease raté ¦ doing a failed striptease ¦ que hace un striptease fallido ¦ che fa uno strip-tease disastroso ¦ beim missglückten Striptease ¦ проваливает стриптиз ¦ 脱衣舞跳砸了 ¦ עושה סטריפטיז כושל ¦ que faz um strip-tease desastroso
qui perd son maillot dans une vague ¦ losing a swimsuit in a wave ¦ que pierde el bañador en una ola ¦ che perde il costume in un'onda ¦ ohne Badehose nach einer Welle ¦ теряет плавки в волне ¦ 泳裤被浪卷走 ¦ מאבד בגד ים בגל ¦ que perde o maiô numa onda
qui swipe en pleine réunion ¦ swiping during a meeting ¦ que liga por una app en plena reunión ¦ che usa un'app di incontri in riunione ¦ beim Swipen im Meeting ¦ листает анкеты на совещании ¦ 开会时刷交友软件 ¦ מחליק באפליקציית היכרויות בישיבה ¦ que usa app de namoro numa reunião
qui se fait dessiner nu par un artiste ¦ posing nude for an artist ¦ que posa desnudo para un artista ¦ che posa nudo per un artista ¦ als Aktmodell ¦ позирует художнику в стиле ню ¦ 给画家当裸体模特 ¦ דוגמן עירום לצייר ¦ que posa nu para um artista
avec une trace de rouge à lèvres ¦ with a lipstick mark ¦ con una marca de pintalabios ¦ con una macchia di rossetto ¦ mit Lippenstiftabdruck ¦ со следом помады ¦ 脸上有口红印 ¦ עם סימן שפתון ¦ com marca de batom
qui fait le mur pour un rendez-vous ¦ climbing out of a window for a date ¦ que sale por la ventana para una cita ¦ che scappa dalla finestra per un appuntamento ¦ auf der Flucht durchs Fenster zum Date ¦ лезет в окно на свидание ¦ 翻窗去约会 ¦ יוצא מהחלון לדייט ¦ que sai pela janela para um encontro
qui joue au strip-poker et perd ¦ losing at strip poker ¦ que pierde al strip póker ¦ che perde a strip poker ¦ beim Verlieren im Strip-Poker ¦ проигрывает в стрип-покер ¦ 玩脱衣扑克输了 ¦ מפסיד בסטריפ פוקר ¦ que perde no strip pôquer
qui croise son ex au supermarché ¦ bumping into an ex at the supermarket ¦ que se cruza con su ex en el súper ¦ che incontra l'ex al supermercato ¦ beim Treffen mit dem Ex im Supermarkt ¦ встречает бывшую любовь в супермаркете ¦ 在超市撞见前任 ¦ פוגש אקס בסופר ¦ que encontra o ex no supermercado
`);
PL('drva2',`
avec une gueule de bois monumentale ¦ with a monumental hangover ¦ con una resaca monumental ¦ con una sbornia colossale ¦ mit einem Mordskater ¦ с чудовищным похмельем ¦ 宿醉到怀疑人生 ¦ עם הנגאובר מפלצתי ¦ com uma ressaca monumental
qui pète dans un ascenseur ¦ farting in a lift ¦ que se tira un pedo en el ascensor ¦ che scorreggia in ascensore ¦ beim Furzen im Aufzug ¦ пукает в лифте ¦ 在电梯里放屁 ¦ מפליץ במעלית ¦ que peida no elevador
qui vomit des paillettes ¦ puking glitter ¦ que vomita purpurina ¦ che vomita glitter ¦ beim Glitzerkotzen ¦ блюёт блёстками ¦ 狂吐亮片 ¦ מקיא נצנצים ¦ que vomita purpurina
sans papier toilette ¦ with no toilet paper left ¦ sin papel higiénico ¦ senza carta igienica ¦ ohne Klopapier ¦ без туалетной бумаги ¦ 上厕所没纸了 ¦ בלי נייר טואלט ¦ sem papel higiênico
qui court tout nu dans la rue ¦ streaking down the street ¦ que corre en pelotas por la calle ¦ che corre nudo per strada ¦ beim Nacktlauf durch die Stadt ¦ бежит голышом по улице ¦ 在街上裸奔 ¦ רץ עירום ברחוב ¦ que corre pelado pela rua
qui pisse sur une clôture électrique ¦ peeing on an electric fence ¦ que mea en una valla eléctrica ¦ che piscia su una recinzione elettrica ¦ beim Pinkeln an den Elektrozaun ¦ писает на электрический забор ¦ 尿在电网上 ¦ משתין על גדר חשמלית ¦ que mija numa cerca elétrica
qui se réveille dans la baignoire d'un inconnu ¦ waking up in a stranger's bathtub ¦ que despierta en la bañera de un desconocido ¦ che si sveglia nella vasca di uno sconosciuto ¦ morgens in einer fremden Badewanne ¦ просыпается в чужой ванне ¦ 在陌生人的浴缸里醒来 ¦ מתעורר באמבטיה של זר ¦ que acorda na banheira de um estranho
qui bouche les toilettes de sa belle-mère ¦ clogging the mother-in-law's toilet ¦ que atasca el váter de su suegra ¦ che intasa il bagno della suocera ¦ vor dem verstopften Klo der Schwiegermutter ¦ засоряет унитаз у тёщи ¦ 堵了岳母家的马桶 ¦ סותם את האסלה של חמותו ¦ que entope a privada da sogra
qui twerke à un enterrement ¦ twerking at a funeral ¦ que perrea en un funeral ¦ che twerka a un funerale ¦ beim Twerken auf einer Beerdigung ¦ тверкает на похоронах ¦ 在葬礼上跳电臀舞 ¦ עושה טוורקינג בהלוויה ¦ que rebola num velório
avec un tatouage raté sur les fesses ¦ with a botched bum tattoo ¦ con un tatuaje fallido en el culo ¦ con un tatuaggio sbagliato sul sedere ¦ mit misslungenem Arsch-Tattoo ¦ с неудачной татуировкой на заднице ¦ 屁股上有失败纹身 ¦ עם קעקוע כושל על הישבן ¦ com uma tatuagem malfeita na bunda
qui rote l'hymne national ¦ burping the national anthem ¦ que eructa el himno nacional ¦ che rutta l'inno nazionale ¦ beim Rülpsen der Nationalhymne ¦ рыгает гимн ¦ 打嗝唱国歌 ¦ מגרפס את ההמנון ¦ que arrota o hino nacional
avec la braguette ouverte au tribunal ¦ with an open fly in court ¦ con la bragueta abierta en un juicio ¦ con la patta aperta in tribunale ¦ mit offenem Hosenstall vor Gericht ¦ с расстёгнутой ширинкой в суде ¦ 在法庭上没拉拉链 ¦ עם ריצ'רץ' פתוח בבית המשפט ¦ com o zíper aberto no tribunal
qui se bat avec un distributeur ¦ fist-fighting a vending machine ¦ que se pega con una máquina expendedora ¦ che fa a botte con un distributore ¦ bei der Schlägerei mit einem Automaten ¦ дерётся с торговым автоматом ¦ 在和自动贩卖机打架 ¦ הולך מכות עם מכונת חטיפים ¦ que briga com uma máquina de lanches
qui danse sur le bar sans pantalon ¦ dancing on the bar with no trousers ¦ que baila en la barra sin pantalones ¦ che balla sul bancone senza pantaloni ¦ ohne Hose auf der Theke ¦ танцует на барной стойке без штанов ¦ 没穿裤子在吧台上跳舞 ¦ רוקד על הבר בלי מכנסיים ¦ que dança no balcão sem calças
avec des morpions célèbres ¦ with celebrity fleas ¦ con pulgas famosas ¦ con pulci famose ¦ mit berühmten Flöhen ¦ со знаменитыми блохами ¦ 身上有名人跳蚤 ¦ עם פרעושים מפורסמים ¦ com pulgas famosas
qui mange un kebab à 5 h du matin ¦ eating a kebab at 5 a.m. ¦ que come un kebab a las 5 de la mañana ¦ che mangia un kebab alle 5 del mattino ¦ mit Döner um 5 Uhr morgens ¦ ест шаурму в 5 утра ¦ 凌晨五点吃烤肉卷 ¦ אוכל קבב ב־5 בבוקר ¦ que come um kebab às 5 da manhã
qui insulte un GPS ¦ swearing at a GPS ¦ que insulta al GPS ¦ che insulta il navigatore ¦ beim Beschimpfen des Navis ¦ ругается матом на навигатор ¦ 对着导航破口大骂 ¦ מקלל את הווייז ¦ que xinga o GPS
qui se gratte les fesses sur une photo de mariage ¦ scratching its bum in a wedding photo ¦ que se rasca el culo en una foto de boda ¦ che si gratta il sedere in una foto di nozze ¦ beim Hinternkratzen auf dem Hochzeitsfoto ¦ чешет зад на свадебном фото ¦ 在婚礼照里挠屁股 ¦ מגרד בישבן בתמונת חתונה ¦ que coça a bunda numa foto de casamento
qui se fait virer d'un buffet à volonté ¦ getting kicked out of an all-you-can-eat buffet ¦ que acaba fuera de un bufé libre ¦ che viene cacciato da un all you can eat ¦ beim Rauswurf aus dem All-you-can-eat ¦ вылетает со шведского стола ¦ 被自助餐厅赶出来 ¦ נזרק מבופה חופשי ¦ que é expulso de um rodízio
qui confond shampoing et mayonnaise ¦ mixing up shampoo and mayonnaise ¦ que confunde el champú con la mayonesa ¦ che confonde lo shampoo con la maionese ¦ mit Mayo statt Shampoo im Haar ¦ моет голову майонезом ¦ 用蛋黄酱洗头 ¦ חופף עם מיונז ¦ que confunde xampu com maionese
`);
PL('drvt',`
…en plein mariage ¦ …at a wedding ¦ …en plena boda ¦ …a un matrimonio ¦ …auf einer Hochzeit ¦ …на свадьбе ¦ …在婚礼上 ¦ …באמצע חתונה ¦ …no meio de um casamento
…mais c'est minuscule ¦ …but it's tiny ¦ …pero es minúsculo ¦ …ma è minuscolo ¦ …aber winzig klein ¦ …но всё крошечное ¦ …但是超级小 ¦ …אבל זה זעיר ¦ …mas é minúsculo
…sous l'eau ¦ …underwater ¦ …bajo el agua ¦ …sott'acqua ¦ …unter Wasser ¦ …под водой ¦ …在水下 ¦ …מתחת למים ¦ …debaixo d'água
…et tout est en feu ¦ …and everything's on fire ¦ …y todo está en llamas ¦ …e tutto va a fuoco ¦ …und alles brennt ¦ …и всё горит ¦ …而且到处着火 ¦ …והכול עולה באש ¦ …e tudo está pegando fogo
…dans l'espace ¦ …in space ¦ …en el espacio ¦ …nello spazio ¦ …im Weltall ¦ …в космосе ¦ …在太空中 ¦ …בחלל ¦ …no espaço
…avec une énorme moustache ¦ …with a huge moustache ¦ …con un bigote enorme ¦ …con dei baffi enormi ¦ …mit riesigem Schnurrbart ¦ …с огромными усами ¦ …留着大胡子 ¦ …עם שפם ענקי ¦ …com um bigode enorme
…et un canard regarde ¦ …while a duck watches ¦ …y un pato mira ¦ …e un'anatra guarda ¦ …und eine Ente schaut zu ¦ …а утка смотрит ¦ …旁边有只鸭子看着 ¦ …וברווז מסתכל ¦ …e um pato observa
…il y a 10 000 ans ¦ …10,000 years ago ¦ …hace 10 000 años ¦ …10 000 anni fa ¦ …vor 10.000 Jahren ¦ …10 000 лет назад ¦ …在一万年前 ¦ …לפני 10,000 שנה ¦ …há 10 mil anos
…la tête en bas ¦ …upside down ¦ …boca abajo ¦ …a testa in giù ¦ …kopfüber ¦ …вверх ногами ¦ …头朝下 ¦ …הפוך ¦ …de cabeça para baixo
…en pleine tempête de neige ¦ …in a snowstorm ¦ …en plena nevada ¦ …in una bufera di neve ¦ …im Schneesturm ¦ …в метель ¦ …在暴风雪中 ¦ …בסופת שלג ¦ …numa nevasca
…avec trop de bras ¦ …with too many arms ¦ …con demasiados brazos ¦ …con troppe braccia ¦ …mit zu vielen Armen ¦ …с лишними руками ¦ …手臂太多了 ¦ …עם יותר מדי ידיים ¦ …com braços demais
…dans un musée ¦ …in a museum ¦ …en un museo ¦ …in un museo ¦ …im Museum ¦ …в музее ¦ …在博物馆里 ¦ …במוזיאון ¦ …num museu
…et c'est l'anniversaire de quelqu'un ¦ …and it's somebody's birthday ¦ …y es el cumpleaños de alguien ¦ …ed è il compleanno di qualcuno ¦ …und jemand hat Geburtstag ¦ …и у кого-то день рождения ¦ …而且有人过生日 ¦ …ולמישהו יש יום הולדת ¦ …e é aniversário de alguém
…poursuivi par des abeilles ¦ …chased by bees ¦ …con abejas detrás ¦ …con le api alle calcagna ¦ …verfolgt von Bienen ¦ …а за ними гонятся пчёлы ¦ …被蜜蜂追赶 ¦ …עם דבורים בעקבותיו ¦ …com abelhas atrás
…sur un volcan ¦ …on a volcano ¦ …sobre un volcán ¦ …su un vulcano ¦ …auf einem Vulkan ¦ …на вулкане ¦ …在火山上 ¦ …על הר געש ¦ …em cima de um vulcão
…déguisé en banane ¦ …in a banana costume ¦ …con disfraz de plátano ¦ …con un costume da banana ¦ …im Bananenkostüm ¦ …в костюме банана ¦ …穿着香蕉装 ¦ …בתחפושת בננה ¦ …com fantasia de banana
…dans un bocal à poissons ¦ …in a fishbowl ¦ …en una pecera ¦ …in una boccia per pesci ¦ …im Goldfischglas ¦ …в аквариуме ¦ …在鱼缸里 ¦ …בתוך אקווריום ¦ …num aquário
…et la police arrive ¦ …and the police show up ¦ …y llega la policía ¦ …e arriva la polizia ¦ …und die Polizei kommt ¦ …и едет полиция ¦ …警察来了 ¦ …והמשטרה מגיעה ¦ …e a polícia chega
…avec des lunettes de soleil ¦ …wearing sunglasses ¦ …con gafas de sol ¦ …con gli occhiali da sole ¦ …mit Sonnenbrille ¦ …в тёмных очках ¦ …戴着墨镜 ¦ …עם משקפי שמש ¦ …de óculos escuros
…sur une île déserte ¦ …on a desert island ¦ …en una isla desierta ¦ …su un'isola deserta ¦ …auf einer einsamen Insel ¦ …на необитаемом острове ¦ …在荒岛上 ¦ …על אי בודד ¦ …numa ilha deserta
…devant un public immense ¦ …in front of a huge crowd ¦ …ante un público enorme ¦ …davanti a un pubblico enorme ¦ …vor riesigem Publikum ¦ …перед огромной толпой ¦ …在人山人海前 ¦ …מול קהל עצום ¦ …diante de uma multidão
…et il pleut des spaghettis ¦ …and it's raining spaghetti ¦ …y llueven espaguetis ¦ …e piovono spaghetti ¦ …und es regnet Spaghetti ¦ …и с неба падают спагетти ¦ …天上下着意面 ¦ …ויורד גשם של ספגטי ¦ …e chove espaguete
…mais en version géante ¦ …but gigantic ¦ …pero en versión gigante ¦ …ma in versione gigante ¦ …aber riesengroß ¦ …но гигантских размеров ¦ …但是巨大无比 ¦ …אבל בגרסה ענקית ¦ …mas em versão gigante
…avec un chapeau ridicule ¦ …with a ridiculous hat ¦ …con un sombrero ridículo ¦ …con un cappello ridicolo ¦ …mit albernem Hut ¦ …в нелепой шляпе ¦ …戴着滑稽的帽子 ¦ …עם כובע מגוחך ¦ …com um chapéu ridículo
…au bord d'une falaise ¦ …on a cliff edge ¦ …al borde de un precipicio ¦ …sull'orlo di un precipizio ¦ …am Rand einer Klippe ¦ …на краю обрыва ¦ …在悬崖边 ¦ …על שפת צוק ¦ …à beira de um precipício
…et tout le monde pleure ¦ …and everybody's crying ¦ …y todo el mundo llora ¦ …e piangono tutti ¦ …und alle weinen ¦ …и все плачут ¦ …所有人都在哭 ¦ …וכולם בוכים ¦ …e todo mundo chora
…dans un supermarché ¦ …in a supermarket ¦ …en un supermercado ¦ …in un supermercato ¦ …im Supermarkt ¦ …в супермаркете ¦ …在超市里 ¦ …בסופרמרקט ¦ …num supermercado
…à cheval ¦ …on horseback ¦ …a caballo ¦ …a cavallo ¦ …zu Pferd ¦ …верхом на коне ¦ …骑着马 ¦ …על סוס ¦ …a cavalo
…pendant une éclipse ¦ …during an eclipse ¦ …durante un eclipse ¦ …durante un'eclissi ¦ …während einer Sonnenfinsternis ¦ …во время затмения ¦ …在日食时 ¦ …בזמן ליקוי חמה ¦ …durante um eclipse
…et un fantôme photobombe ¦ …with a ghost photobombing ¦ …y un fantasma se cuela en la foto ¦ …e un fantasma si infila nella foto ¦ …und ein Geist drängt sich ins Bild ¦ …и привидение лезет в кадр ¦ …还有幽灵抢镜 ¦ …ורוח רפאים מתפרצת לתמונה ¦ …e um fantasma aparece na foto
…dans une assiette de soupe ¦ …in a bowl of soup ¦ …en un plato de sopa ¦ …in un piatto di minestra ¦ …in einem Teller Suppe ¦ …в тарелке супа ¦ …在一碗汤里 ¦ …בתוך צלחת מרק ¦ …num prato de sopa
…au sommet d'une tour ¦ …on top of a tower ¦ …en lo alto de una torre ¦ …in cima a una torre ¦ …auf einem Turm ¦ …на вершине башни ¦ …在塔顶上 ¦ …בראש מגדל ¦ …no alto de uma torre
…mais en 2 exemplaires ¦ …but there are two of them ¦ …pero por duplicado ¦ …ma in doppia copia ¦ …aber gleich zweimal ¦ …но в двух экземплярах ¦ …但是有两个 ¦ …אבל בשני עותקים ¦ …mas em dose dupla
…avec des ailes ¦ …with wings ¦ …con alas ¦ …con le ali ¦ …mit Flügeln ¦ …с крыльями ¦ …长着翅膀 ¦ …עם כנפיים ¦ …com asas
…et une baleine passe dans le ciel ¦ …and a whale flies past ¦ …y una ballena cruza el cielo ¦ …e una balena passa in cielo ¦ …und ein Wal fliegt vorbei ¦ …а по небу плывёт кит ¦ …天上飞过一头鲸鱼 ¦ …ולווייתן חולף בשמיים ¦ …e uma baleia passa no céu
…en prison ¦ …in jail ¦ …en la cárcel ¦ …in prigione ¦ …im Gefängnis ¦ …в тюрьме ¦ …在监狱里 ¦ …בכלא ¦ …na cadeia
…sur le dos d'une tortue ¦ …riding a turtle ¦ …sobre una tortuga ¦ …in groppa a una tartaruga ¦ …auf einer Schildkröte ¦ …на спине черепахи ¦ …骑在乌龟背上 ¦ …על גב של צב ¦ …nas costas de uma tartaruga
…le soir d'Halloween ¦ …on Halloween night ¦ …la noche de Halloween ¦ …la notte di Halloween ¦ …in der Halloweennacht ¦ …в ночь на Хэллоуин ¦ …在万圣节夜晚 ¦ …בליל כל הקדושים ¦ …na noite de Halloween
…dans un embouteillage ¦ …in a traffic jam ¦ …en un atasco ¦ …in un ingorgo ¦ …im Stau ¦ …в пробке ¦ …堵在路上 ¦ …בפקק תנועה ¦ …num engarrafamento
…et le sol, c'est de la lave ¦ …and the floor is lava ¦ …y el suelo es lava ¦ …e il pavimento è lava ¦ …und der Boden ist Lava ¦ …а пол — это лава ¦ …地板是岩浆 ¦ …והרצפה היא לבה ¦ …e o chão é lava
`);
const KS='n_drv d_drv r_drv dvW dvWp dvI dvRe dvD dvDh dvTw dvS dvSh dvSp dvDone dvOk dvU dvR dvC dvE dvBg dvAl dvBy dvSea dvAuto dvLost dvH dvH0 dvFrom dvTo dvMus dvTop dvKeep dvSee dvSkip dvNo0 lg_drvH tu_dv1 tu_dv2 tu_dv3 tu_dv4'.split(' ');
const TX={
fr:`La Dérive
Écris, dessine, devine… et la mer ajoute son grain de sel. Dès 2 !
Écris une phrase folle. Quelqu'un la dessine, quelqu'un d'autre décrit le dessin, et ainsi de suite. À chaque dessin, la mer 🌊 glisse un détail en secret. À la fin, regardez jusqu'où tout a dérivé.
Lance une phrase à la mer
Un pingouin qui…
Besoin d'une idée ?
D'autres idées
Dessine
ce dessin
La mer ajoute
Que vois-tu ?
Décris la scène en une phrase.
Je crois que c'est…
C'est parti avec le courant…
Envoyer
Annuler
Refaire
Tout effacer
Gomme
Couleur du fond
Album {a} / {b}
par {n}
la mer a ajouté
phrase venue de la mer
emporté par la mer
Touche ❤️ sur ta page préférée
Ton coup de cœur
Au départ
À l'arrivée
Le musée de la soirée
Chef-d'œuvre
Garder l'album
Voir l'album
Tout voir
Dessine quelque chose d'abord !
{a} a signé le chef-d'œuvre de La Dérive
Écris une phrase folle, ou prends une idée 💡.
Quelqu'un la dessine. La mer 🌊 y ajoute un détail secret !
Un autre décrit ce qu'il voit, sans connaître la phrase. Et ça repart…
À la fin, l'album se rejoue trait par trait. Donne ton ❤️ à ta page préférée : +1 pour qui l'a faite.`,
en:`The Drift
Write, draw, guess… and the sea adds its twist. From 2 players!
Write a silly sentence. Someone draws it, someone else describes the drawing, and so on. With each drawing, the sea 🌊 secretly slips in a detail. At the end, see how far it all drifted.
Cast a sentence into the sea
A penguin who…
Need an idea?
More ideas
Draw
this drawing
The sea adds
What do you see?
Describe the scene in one sentence.
I think it's…
Off it goes with the current…
Send
Undo
Redo
Clear all
Eraser
Background colour
Album {a} / {b}
by {n}
the sea added
sentence from the sea
lost at sea
Tap ❤️ on your favourite page
Your favourite
It started as
It ended as
Tonight's museum
Masterpiece
Save the album
View the album
Show all
Draw something first!
{a} made the masterpiece of The Drift
Write a silly sentence, or grab an idea 💡.
Someone draws it. The sea 🌊 adds a secret detail!
Someone else describes what they see, without knowing the sentence. And off it goes again…
At the end, the album replays stroke by stroke. Give your ❤️ to your favourite page: +1 for its author.`,
es:`La Deriva
Escribe, dibuja, adivina… y el mar añade su toque. ¡Desde 2!
Escribe una frase loca. Alguien la dibuja, otra persona describe el dibujo, y así sucesivamente. En cada dibujo, el mar 🌊 añade un detalle en secreto. Al final, mirad hasta dónde ha derivado todo.
Lanza una frase al mar
Un pingüino que…
¿Necesitas una idea?
Más ideas
Dibuja
este dibujo
El mar añade
¿Qué ves?
Describe la escena en una frase.
Creo que es…
Se va con la corriente…
Enviar
Deshacer
Rehacer
Borrar todo
Goma
Color de fondo
Álbum {a} / {b}
por {n}
el mar añadió
frase llegada del mar
se lo llevó el mar
Toca ❤️ en tu página favorita
Tu favorita
Al principio
Al final
El museo de la noche
Obra maestra
Guardar el álbum
Ver el álbum
Ver todo
¡Dibuja algo primero!
{a} firmó la obra maestra de La Deriva
Escribe una frase loca o elige una idea 💡.
Alguien la dibuja. ¡El mar 🌊 añade un detalle secreto!
Otra persona describe lo que ve, sin conocer la frase. Y vuelta a empezar…
Al final, el álbum se repite trazo a trazo. Da tu ❤️ a tu página favorita: +1 para quien la hizo.`,
it:`La Deriva
Scrivi, disegna, indovina… e il mare ci mette del suo. Da 2 in su!
Scrivi una frase folle. Qualcuno la disegna, qualcun altro descrive il disegno, e così via. A ogni disegno il mare 🌊 aggiunge un dettaglio in segreto. Alla fine, guardate fin dove è andato alla deriva.
Lancia una frase in mare
Un pinguino che…
Serve un'idea?
Altre idee
Disegna
questo disegno
Il mare aggiunge
Cosa vedi?
Descrivi la scena in una frase.
Secondo me è…
Via con la corrente…
Invia
Annulla
Ripristina
Cancella tutto
Gomma
Colore dello sfondo
Album {a} / {b}
di {n}
il mare ha aggiunto
frase arrivata dal mare
portato via dal mare
Tocca ❤️ sulla tua pagina preferita
La tua preferita
In partenza
All'arrivo
Il museo della serata
Capolavoro
Salva l'album
Guarda l'album
Mostra tutto
Prima disegna qualcosa!
{a} ha firmato il capolavoro di La Deriva
Scrivi una frase folle, o prendi un'idea 💡.
Qualcuno la disegna. Il mare 🌊 aggiunge un dettaglio segreto!
Un'altra persona descrive ciò che vede, senza conoscere la frase. E si riparte…
Alla fine l'album si ripete tratto dopo tratto. Dai il tuo ❤️ alla pagina preferita: +1 a chi l'ha fatta.`,
de:`Die Drift
Schreiben, zeichnen, raten… und das Meer mischt mit. Ab 2!
Schreib einen verrückten Satz. Jemand zeichnet ihn, jemand anderes beschreibt die Zeichnung, und so weiter. Bei jeder Zeichnung schmuggelt das Meer 🌊 heimlich ein Detail hinein. Am Ende seht ihr, wie weit alles abgedriftet ist.
Wirf einen Satz ins Meer
Ein Pinguin, der…
Brauchst du eine Idee?
Andere Ideen
Zeichne
diese Zeichnung
Das Meer fügt hinzu
Was siehst du?
Beschreib die Szene in einem Satz.
Ich glaube, das ist…
Weg mit der Strömung…
Senden
Rückgängig
Wiederholen
Alles löschen
Radierer
Hintergrundfarbe
Album {a} / {b}
von {n}
das Meer fügte hinzu
Satz aus dem Meer
vom Meer verschluckt
Tippe ❤️ auf deiner Lieblingsseite
Dein Favorit
Am Anfang
Am Ende
Das Museum des Abends
Meisterwerk
Album speichern
Album ansehen
Alles zeigen
Zeichne zuerst etwas!
Meisterwerk von Die Drift: {a}
Schreib einen verrückten Satz oder nimm eine Idee 💡.
Jemand zeichnet ihn. Das Meer 🌊 fügt ein geheimes Detail hinzu!
Jemand anderes beschreibt, was zu sehen ist, ohne den Satz zu kennen. Und weiter geht's…
Am Ende läuft das Album Strich für Strich ab. Gib deiner Lieblingsseite dein ❤️: +1 für die Person dahinter.`,
ru:`Дрейф
Пиши, рисуй, угадывай… а море добавит своё. От 2 игроков!
Придумай безумную фразу. Кто-то её нарисует, кто-то другой опишет рисунок, и так далее. К каждому рисунку море 🌊 тайком добавляет деталь. В конце посмотрите, как далеко всё уплыло.
Брось фразу в море
Пингвин, который…
Нужна идея?
Другие идеи
Нарисуй
этот рисунок
Море добавляет
Что ты видишь?
Опиши сцену одной фразой.
Кажется, это…
Уплыло по течению…
Отправить
Отменить
Вернуть
Стереть всё
Ластик
Цвет фона
Альбом {a} / {b}
автор: {n}
море добавило
фраза из моря
унесено морем
Нажми ❤️ на любимой странице
Твой выбор
В начале
В конце
Музей вечера
Шедевр
Сохранить альбом
Открыть альбом
Показать всё
Сначала что-нибудь нарисуй!
Шедевр «Дрейфа»: {a}
Придумай безумную фразу или возьми идею 💡.
Кто-то её рисует. Море 🌊 добавляет тайную деталь!
Другой описывает, что видит, не зная фразы. И всё по новой…
В конце альбом оживает штрих за штрихом. Отдай ❤️ любимой странице: +1 её автору.`,
zh:`漂流画
写、画、猜……大海还会添上一笔。2 人就能玩！
写一句疯狂的话。有人把它画出来，另一个人描述这幅画，如此循环。每次作画，大海 🌊 都会偷偷加一个细节。最后看看一切漂到了哪里。
把一句话丢进大海
一只企鹅……
需要灵感吗？
换一批
画出来
这幅画
大海添加了
你看到了什么？
用一句话描述画面。
我觉得这是……
随着洋流漂走了……
发送
撤销
重做
全部清除
橡皮擦
背景颜色
画册 {a} / {b}
作者：{n}
大海添加了
来自大海的句子
被大海带走了
在最喜欢的一页点 ❤️
你的最爱
最开始
到最后
今晚的博物馆
杰作
保存画册
看画册
全部显示
先画点什么吧！
{a} 创作了漂流画的杰作
写一句疯狂的话，或者选个灵感 💡。
有人把它画出来。大海 🌊 会添上一个秘密细节！
另一个人不知道原句，只描述看到的。然后继续……
最后画册一笔一笔重播。把 ❤️ 送给最喜欢的一页：作者 +1 分。`,
he:`הסחף
כותבים, מציירים, מנחשים… והים מוסיף משהו משלו. כבר מ־2!
כותבים משפט משוגע. מישהו מצייר אותו, מישהו אחר מתאר את הציור, וכן הלאה. בכל ציור הים 🌊 מגניב פרט סודי. בסוף רואים כמה רחוק הכול נסחף.
לזרוק משפט לים
פינגווין ש…
צריך רעיון?
עוד רעיונות
לצייר
הציור הזה
הים מוסיף
מה רואים כאן?
לתאר את התמונה במשפט אחד.
נראה לי שזה…
הפליג עם הזרם…
שליחה
ביטול
שחזור
למחוק הכול
מחק
צבע הרקע
אלבום {a} / {b}
מאת {n}
הים הוסיף
משפט שהגיע מהים
נסחף בים
לגעת ב־❤️ בעמוד האהוב
הבחירה שלך
בהתחלה
בסוף
המוזיאון של הערב
יצירת מופת
לשמור את האלבום
לצפות באלבום
להציג הכול
קודם צריך לצייר משהו!
יצירת המופת של הסחף: {a}
כותבים משפט משוגע, או לוקחים רעיון 💡.
מישהו מצייר אותו. הים 🌊 מוסיף פרט סודי!
מישהו אחר מתאר מה שרואים, בלי להכיר את המשפט. ושוב מהתחלה…
בסוף האלבום מתנגן קו אחרי קו. נותנים ❤️ לעמוד האהוב: ‎+1 למי שיצר אותו.`,
pt:`A Deriva
Escreva, desenhe, adivinhe… e o mar dá o toque dele. A partir de 2!
Escreva uma frase maluca. Alguém desenha, outra pessoa descreve o desenho, e assim por diante. A cada desenho, o mar 🌊 acrescenta um detalhe em segredo. No fim, vejam até onde tudo derivou.
Jogue uma frase no mar
Um pinguim que…
Precisa de uma ideia?
Outras ideias
Desenhe
este desenho
O mar acrescenta
O que você vê?
Descreva a cena em uma frase.
Acho que é…
Foi com a correnteza…
Enviar
Desfazer
Refazer
Apagar tudo
Borracha
Cor de fundo
Álbum {a} / {b}
por {n}
o mar acrescentou
frase vinda do mar
levado pelo mar
Toque ❤️ na sua página favorita
Sua favorita
No começo
No final
O museu da noite
Obra-prima
Guardar o álbum
Ver o álbum
Mostrar tudo
Desenhe alguma coisa primeiro!
{a} assinou a obra-prima de A Deriva
Escreva uma frase maluca, ou pegue uma ideia 💡.
Alguém desenha. O mar 🌊 acrescenta um detalhe secreto!
Outra pessoa descreve o que vê, sem conhecer a frase. E começa de novo…
No fim, o álbum se repete traço a traço. Dê seu ❤️ à página favorita: +1 para quem fez.`};
for(const l in TX)if(GI18N[l])TX[l].split('\n').forEach((v,i)=>GI18N[l].ui[KS[i]]=v);
const K2='dvtP dvtS dvtF dvtI dvtL dvtR dvtQ dvtO dvtU dvtM dvtZ dvtW dvtA dvtC dvFul dvAT dvA dvAD dvA0'.split(' ');
const T2={
fr:'Crayon|Pinceau doux|Pot de peinture|Pipette|Ligne|Rectangle|Rectangle plein|Cercle|Cercle plein|Miroir|Plein écran|Taille|Opacité|Autre couleur|Ce dessin est déjà plein à craquer !|🎨 Temps de dessin|Mode artiste|5 min 30 par dessin au lieu de 2 min 30, pour les chefs-d’œuvre.|2 min 30 par dessin',
en:'Pencil|Soft brush|Paint bucket|Eyedropper|Line|Rectangle|Filled rectangle|Circle|Filled circle|Mirror|Full screen|Size|Opacity|Custom colour|This drawing is full to the brim!|🎨 Drawing time|Artist mode|5:30 per drawing instead of 2:30, for true masterpieces.|2:30 per drawing',
es:'Lápiz|Pincel suave|Bote de pintura|Cuentagotas|Línea|Rectángulo|Rectángulo relleno|Círculo|Círculo relleno|Espejo|Pantalla completa|Tamaño|Opacidad|Otro color|¡Este dibujo ya está hasta arriba!|🎨 Tiempo de dibujo|Modo artista|5 min 30 por dibujo en vez de 2 min 30, para obras maestras.|2 min 30 por dibujo',
it:'Matita|Pennello morbido|Secchiello|Contagocce|Linea|Rettangolo|Rettangolo pieno|Cerchio|Cerchio pieno|Specchio|Schermo intero|Dimensione|Opacità|Altro colore|Questo disegno è pieno fino all’orlo!|🎨 Tempo per disegnare|Modalità artista|5 min 30 per disegno invece di 2 min 30, per i capolavori.|2 min 30 per disegno',
de:'Stift|Weicher Pinsel|Farbeimer|Pipette|Linie|Rechteck|Gefülltes Rechteck|Kreis|Gefüllter Kreis|Spiegel|Vollbild|Größe|Deckkraft|Andere Farbe|Diese Zeichnung ist randvoll!|🎨 Zeichenzeit|Künstlermodus|5:30 Min. pro Zeichnung statt 2:30, für Meisterwerke.|2:30 Min. pro Zeichnung',
ru:'Карандаш|Мягкая кисть|Заливка|Пипетка|Линия|Прямоугольник|Залитый прямоугольник|Круг|Залитый круг|Зеркало|Во весь экран|Размер|Непрозрачность|Другой цвет|Этот рисунок уже полон до краёв!|🎨 Время на рисунок|Режим художника|5:30 на рисунок вместо 2:30, для шедевров.|2:30 на рисунок',
zh:'铅笔|柔软画笔|油漆桶|吸管|直线|矩形|实心矩形|圆形|实心圆|镜像|全屏|大小|不透明度|其他颜色|这幅画已经满满当当了！|🎨 作画时间|艺术家模式|每幅画 5 分 30 秒，而不是 2 分 30 秒，适合创作杰作。|每幅画 2 分 30 秒',
he:'עיפרון|מכחול רך|דלי צבע|טפטפת|קו|מלבן|מלבן מלא|עיגול|עיגול מלא|מראה|מסך מלא|גודל|אטימות|צבע אחר|הציור הזה כבר מלא עד הסוף!|🎨 זמן ציור|מצב אמנות|5:30 דקות לציור במקום 2:30, ליצירות מופת.|2:30 דקות לציור',
pt:'Lápis|Pincel macio|Balde de tinta|Conta-gotas|Linha|Retângulo|Retângulo cheio|Círculo|Círculo cheio|Espelho|Tela cheia|Tamanho|Opacidade|Outra cor|Este desenho já está lotado!|🎨 Tempo de desenho|Modo artista|5 min 30 por desenho em vez de 2 min 30, para obras-primas.|2 min 30 por desenho'};
for(const l in T2)if(GI18N[l])T2[l].split('|').forEach((v,i)=>GI18N[l].ui[K2[i]]=v);
/* ---------- règles (hôte) ---------- */
const DV={TW:38,TD:150,TL:330,RX:13};
const steps=()=>7;/* pages par album : 4 phrases, 3 dessins ; on finit toujours sur une phrase (la chute) */
const RM=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}};
const seatOf=(g,n)=>g.seat.indexOf(n),albOf=(g,n)=>{const p=seatOf(g,n),L=g.seat.length;return p<0?-1:((p-g.off[g.r])%L+L)%L},whoAt=(g,i)=>g.seat[(i+g.off[g.r])%g.seat.length];
const prevP=(g,i)=>{for(let j=g.r-1;j>=0;j--){const p=g.al[i][j];if(p&&p.t!='x')return p}return null};
const taskOf=(g,i)=>{const p=prevP(g,i);return p&&p.t=='w'?'d':'w'};
const pTx=p=>p?p.i?GC('drvs',p.i[0])+((typeof LANG!='undefined'&&LANG=='zh')?'':' ')+GC('drva',p.i[1]):p.x||'':'';
const dur=A=>A.reduce((a,p)=>a+(p.t=='d'?7:p.t=='w'?3.2:0),0);
GAMES.drv={icon:'🖍️',min:2,max:8,dur:12,tags:['fun'],tone:true,opts:['dvA'],
 init(s){const g=s.game,n=s.order.length;g.seat=shuf([...s.order]);g.S=steps(n);g.n=g.S;g.al=g.seat.map(()=>[]);
  /* décalages : à chaque étape l'album change de main, et jamais deux fois de suite depuis la même place */
  g.off=[0];while(g.off.length<g.S){const b=shuf([...Array(n).keys()]);if(b[0]==g.off[g.off.length-1])b.push(b.shift());g.off.push(...b)}g.off.length=g.S;
  const T=gPool({tone:0},'drvt',g.S*n);g.tp=T;const A=gPool(s,'drva',n*6),B=[];while(B.length<n*6)B.push(...gPool({tone:0},'drvs',Math.min(36,n*6)));
  g.ip={};g.seat.forEach((x,i)=>g.ip[x]=[0,1,2,3,4,5].map(j=>[B[(i*6+j)%B.length],A[(i*6+j)%A.length]]));this.go(s)},
 go(s){const g=s.game;g.tw={};let w=0;g.al.forEach((A,i)=>{if(!s.order.includes(whoAt(g,i)))return;if(taskOf(g,i)=='d'){w=1;if((g.seat.length==2||A.some(p=>p&&p.t=='d'))&&g.tp.length)g.tw[i]=g.tp.pop()}});
  gWait(g,w?(s.gopt||{}).dvA?DV.TL:DV.TD:g.r?DV.TW:50,'p')},
 act(s,from,a){const g=s.game;/* accusé de réception : une page reçue n'est plus renvoyée (les grands dessins pèsent lourd) */if(a.got){(g.got=g.got||{})[from]={...(g.got[from]||{}),[String(a.got).slice(0,8)]:1};return false}
  const ok=x=>x&&x.t=='d'?okD(x.d):!!x&&x.t=='w'&&typeof x.x=='string';
  /* reprise après changement d'hôte : chacun rend les pages qu'il a en mémoire */
  if(Array.isArray(a.sy)){a.sy.slice(0,40).forEach(q=>{const p=Array.isArray(q)&&g.al[q[0]]&&g.al[q[0]][q[1]],y=Array.isArray(q)&&q[2];if(p&&p.z&&ok(y)&&p.t==y.t){if(y.t=='d')p.d=y.d;else p.x=tidy(y.x).slice(0,140);delete p.z}});return false}
  if(g.st=='p'){const i=albOf(g,from);if(i<0)return;let p=null;
   if(taskOf(g,i)=='d'){if(okD(a.d)&&a.d.length>1){p={t:'d',by:from,d:a.d};if(g.tw[i])p.tw=g.tw[i]}}
   else if(typeof a.w=='string'){const x=tidy(a.w).slice(0,140);if(x)p={t:'w',by:from,x}}
   else if(Array.isArray(a.i)&&!g.r){const q=(g.ip[from]||[]).find(y=>JSON.stringify(y)==JSON.stringify(a.i));if(q)p={t:'w',by:from,i:q}}
   if(!p)return;g.al[i][g.r]=p;g.done[from]=1;return[from,...Object.keys(g.done)]}
  if(g.st=='r'&&a.h!=null){const p=g.al[g.ai][+a.h],H=g.ht[g.ai]=g.ht[g.ai]||{};if(!p||p.t=='x'||p.by==from||!p.by)return;if(H[from]===+a.h)delete H[from];else H[from]=+a.h;return true}},
 next(s){const g=s.game;
  if(g.st=='p'){g.al.forEach((A,i)=>{if(!A[g.r])A[g.r]=g.r?{t:'x'}:{t:'w',by:null,i:(g.ip[whoAt(g,i)]||[[[0,0],[0,0]]])[0]}});g.r++;
   if(g.r<g.S&&!g.al.every(A=>A[g.r]))return this.go(s);
   g.al=g.al.map(A=>A.filter(p=>p.t!='x'));delete g.ip;delete g.tp;g.tw={};g.ht={};g.ai=0;g.r=0;g.n=g.al.length;return gWait(g,dur(g.al[0])+DV.RX,'r',1)}
  if(g.st=='r'){const A=g.al[g.ai],H=g.ht[g.ai]||{};for(const n in H){const p=A[H[n]];if(p&&p.by&&g.sc[p.by]!=null)g.sc[p.by]++}
   g.ai++;if(g.ai>=g.al.length){g.over=1;return}g.r=g.ai;gWait(g,dur(g.al[g.ai])+DV.RX,'r',1)}},
 /* chacun ne reçoit que ce qu'il doit voir : secret, et léger sur le réseau */
 hide(g,n){const gt=(g.got||{})[n]||{},stub=p=>p.t=='x'?p:{t:p.t,by:g.st=='r'?p.by:null,z:1},lite=p=>{if(p.t!='d')return p;const q={...p,z:1};delete q.d;return q};
  if(g.st=='r')return{...g,got:0,al:g.al.map((A,i)=>i==g.ai?gt['r'+i]?A.map(lite):A:A.map(stub))};
  const i=albOf(g,n),inp=i>=0?prevP(g,i):null;return{...g,got:0,ip:g.ip?{[n]:g.ip[n]}:{},tp:g.tp,tw:i>=0&&g.tw[i]?{[i]:g.tw[i]}:{},
   al:g.al.map((A,k)=>A.map((p,j)=>{if(k!=i||(p!==inp&&j!=g.r))return stub(p);const q=p===inp?{...p,tw:undefined,by:null}:p;return gt['p'+g.k]||p!==inp?lite(q):q}))}},
 /* fin : les dessins déjà reçus ne repartent pas */
 hideE(g,n){const gt=(g.got||{})[n]||{};return{...g,got:0,al:g.al.map((A,i)=>gt['r'+i]?A.map(p=>{if(p.t!='d')return p;const q={...p,z:1};delete q.d;return q}):A)}},
 fin(s){const g=s.game;return{pts:g.sc}},
 log(s){const t=topOf(s.game,'d');return t&&t.p.by?[{k:'drvH',n:[t.p.by]}]:[]},
 tut:[
  {k:'tu_dv1',s:()=>TU.e(60,70,TU.av(0),0,'p')+TU.e(185,62,'<i class="dvtb">🐧 💃🏻 🍕 ?!</i>',.5,'p')+TU.e(185,122,'💡',1.4,'p')},
  {k:'tu_dv2',s:()=>TU.e(45,80,TU.av(1),0,'p')+TU.e(160,84,`<svg class="dvts" viewBox="0 0 120 90"><rect width="120" height="90" rx="8" fill="#fff"/><path d="M40 70c-8-40 2-56 18-56s26 16 18 56z" fill="none" stroke="#2b2233" stroke-width="5" pathLength="1" class="dvtp"/><path d="M76 40l22-12M40 42L20 30" stroke="#2b2233" stroke-width="5" stroke-linecap="round" pathLength="1" class="dvtp b"/><path d="M52 34l8 6 8-6" stroke="#ff8a3d" stroke-width="5" fill="none" pathLength="1" class="dvtp c"/></svg>`,.2,'p')+TU.mv(285,10,252,60,'🌊',2.2,'p')+TU.e(252,104,TU.cd('🎩','ok'),2.8,'p')},
  {k:'tu_dv3',s:()=>TU.e(50,50,TU.av(2),0,'p')+TU.e(180,50,'<i class="dvtb">🐧🎩 …🤔</i>',.6,'p')+TU.e(250,130,TU.av(3),1.5,'p')+TU.mv(180,60,130,132,'🖍️',1.9,'p')},
  {k:'tu_dv4',s:()=>[0,1,2,3].map(i=>TU.e(48+i*68,74,`<i class="dvtc">${['💬','🖼️','💬','🖼️'][i]}</i>`,.3+i*.55,'p')).join('')+TU.e(252,124,'❤️',2.8,'p')+TU.e(252,150,TU.pt('+1'),3.2,'p')}]};
/* page la plus aimée d'un type (t) : {p,i,j,h} ; égalité = la première de la soirée */
function topOf(g,t){let b=null;(g.al||[]).forEach((A,i)=>{const H=Object.values((g.ht||{})[i]||{});A.forEach((p,j)=>{if(p.t!=t||!p.by)return;const h=H.filter(x=>x===j).length;if(h&&(!b||h>b.h))b={p,i,j,h}})});return b}
/* ---------- 🖌️ moteur de dessin ---------- */
/* Un dessin = suite d'opérations « ;op;op… » : type + couleur (4) + opacité (1) + taille (1) + options (1) + données.
   Types : P crayon · S pinceau doux · E gomme · L ligne · R/O rectangle/ellipse (contour) · Q/U pleins · F pot de peinture · C tout effacer.
   Options : 1 = miroir, 2 = pression du stylet. Points : absolu (4) puis écarts (2 caractères, ou « . » + absolu).
   Opacité : tout le trait est composé d'un bloc sur ce qui est dessous → les couleurs se mélangent (nuances), sans taches.
   Pot de peinture : c'est la zone remplie qui est transmise (lignes de pixels compressées), pas l'ordre de remplir → le
   dessin est identique au pixel près sur tous les appareils. */
const DW=1200,DH=900,DMAX=400000,A64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-',I64={};[...A64].forEach((c,i)=>I64[c]=i);
const n2=v=>A64[v>>6]+A64[v&63],DRE=/^(;[PSELRQOU][\w-]{7}[\w.-]+|;F[\w-]{9}[\w.-]+|;C)+$/;
const okD=d=>typeof d=='string'&&d.length<=DMAX&&DRE.test(d);
const hx2=h=>{const v=parseInt(h.slice(1),16)||0;return A64[v>>18]+A64[v>>12&63]+A64[v>>6&63]+A64[v&63]},x2h=s=>'#'+(((I64[s[0]]<<18)|(I64[s[1]]<<12)|(I64[s[2]]<<6)|I64[s[3]])>>>0&0xffffff).toString(16).padStart(6,'0');
const szW=v=>1.6*Math.pow(105,v/63),opA=v=>(v+1)/64;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function enc(o){if(o.t=='C')return'C';const hd=o.t+hx2(o.c)+A64[o.a]+A64[o.w]+A64[o.f||0];if(o.t=='F')return hd+o.m;let s=hd,px=null,py;const P=o.P,k=o.f&2?3:2;
 for(let i=0;i<P.length;i+=k){const x=Math.max(0,Math.min(2400,Math.round(P[i]*2)))+800,y=Math.max(0,Math.min(1800,Math.round(P[i+1]*2)))+800;/* marge : jamais négatif */
  const a=x-px,b=y-py;s+=px!=null&&Math.abs(a)<32&&Math.abs(b)<32?A64[a+31]+A64[b+31]:(px==null?'':'.')+n2(x)+n2(y);if(k==3)s+=A64[Math.round(P[i+2]*63)];px=x;py=y}return s}
function dec(s){if(s=='C')return{t:'C'};const o={t:s[0],c:x2h(s.slice(1,5)),a:I64[s[5]],w:I64[s[6]],f:I64[s[7]]};if(o.t=='F'){o.m=s.slice(8);return o}
 const P=o.P=[],k=o.f&2;let i=8,x=0,y=0,first=true;while(i<s.length){if(first||s[i]=='.'){if(!first)i++;if(i+4>s.length)break;x=I64[s[i]]*64+I64[s[i+1]];y=I64[s[i+2]]*64+I64[s[i+3]];i+=4;first=false}else{if(i+2>s.length)break;x+=I64[s[i]]-31;y+=I64[s[i+1]]-31;i+=2}
  if(!(x>=0&&y>=0))break;P.push((x-800)/2,(y-800)/2);if(k){P.push((I64[s[i]]??63)/63);i++}}return o}
const decAll=d=>d.split(';').slice(1).map(dec);

/* trait en cours de construction sur un calque (sert au direct ET au rejeu) */
class Stk{constructor(l,o){this.x=l;this.o=o;this.n=0;this.W=o.t=='E'?Math.max(4,szW(o.w)*1.25):szW(o.w);this.car=0;l.globalCompositeOperation='source-over';l.globalAlpha=1;l.clearRect(0,0,DW,DH);l.lineCap=l.lineJoin='round';l.strokeStyle=l.fillStyle=o.t=='E'?'#ffffff':o.c;if(o.t=='S')this.st=Stk.stamp(o.c)}
 static stamp(c){let s=Stk.S.get(c);if(!s){s=mk(128,128);const x=s.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64),v=parseInt(c.slice(1),16),q=`${v>>16},${v>>8&255},${v&255}`;[[0,.34],[.35,.24],[.7,.07],[1,0]].forEach(([p,a])=>g.addColorStop(p,`rgba(${q},${a})`));x.fillStyle=g;x.fillRect(0,0,128,128);Stk.S.set(c,s);if(Stk.S.size>40)Stk.S.delete(Stk.S.keys().next().value)}return s}
 mir(f){f(0);if(this.o.f&1){const x=this.x;x.save();x.translate(DW,0);x.scale(-1,1);f(1);x.restore()}}
 /* ajoute les points jusqu'à N (exclu) ; end = dernier morceau */
 to(N,end){const o=this.o,k=o.f&2?3:2,P=o.P,X=i=>P[i*k],Y=i=>P[i*k+1],p=i=>k==3?.25+.95*P[i*k+2]:1,x=this.x;N=Math.min(N,P.length/k);
  if('LRQOU'.includes(o.t)){if(N<2)return;const a=X(0),b=Y(0),c=X(N-1),d=Y(N-1);x.clearRect(0,0,DW,DH);x.lineWidth=this.W;this.mir(()=>{x.beginPath();if(o.t=='L'){x.moveTo(a,b);x.lineTo(c,d)}else if(o.t=='R'||o.t=='Q')x.rect(Math.min(a,c),Math.min(b,d),Math.abs(c-a),Math.abs(d-b));else x.ellipse((a+c)/2,(b+d)/2,Math.abs(c-a)/2,Math.abs(d-b)/2,0,0,7);o.t=='Q'||o.t=='U'?x.fill():x.stroke()});return}
  if(o.t=='S'){const w=this.W*1.5,sp=Math.max(1,w*.07);for(let i=this.n;i<N;i++){const dab=(u,v,q)=>this.mir(()=>x.drawImage(this.st,u-w*q/2,v-w*q/2,w*q,w*q));if(!i){dab(X(0),Y(0),p(0));continue}const dx=X(i)-X(i-1),dy=Y(i)-Y(i-1),L=Math.hypot(dx,dy);let t=sp-this.car;while(t<=L){const r=t/L;dab(X(i-1)+dx*r,Y(i-1)+dy*r,p(i-1)+(p(i)-p(i-1))*r);t+=sp}this.car=L-(t-sp)}this.n=N;return}
  for(let i=this.n;i<N;i++)this.mir(()=>{const w=this.W*p(i);x.lineWidth=w;x.beginPath();if(!i){x.arc(X(0),Y(0),w/2,0,7);x.fill();return}if(i==1){x.moveTo(X(0),Y(0));x.lineTo((X(0)+X(1))/2,(Y(0)+Y(1))/2)}else{x.moveTo((X(i-2)+X(i-1))/2,(Y(i-2)+Y(i-1))/2);x.quadraticCurveTo(X(i-1),Y(i-1),(X(i-1)+X(i))/2,(Y(i-1)+Y(i))/2)}x.stroke()});
  this.n=N;if(end&&N>1)this.mir(()=>{x.lineWidth=this.W*p(N-1);x.beginPath();x.moveTo((X(N-2)+X(N-1))/2,(Y(N-2)+Y(N-1))/2);x.lineTo(X(N-1),Y(N-1));x.stroke()})}}
Stk.S=new Map();

/* remplissage : zone contiguë proche de la couleur touchée, élargie d'un pixel (passe sous le bord adouci des traits) */
function flood(x,sx,sy){sx|=0;sy|=0;if(sx<0||sy<0||sx>=DW||sy>=DH)return null;const D=new Uint32Array(x.getImageData(0,0,DW,DH).data.buffer),S=D[sy*DW+sx],r=S&255,g=S>>8&255,b=S>>16&255,M=new Uint8Array(DW*DH),ok=i=>{const v=D[i];if(v===S)return true;const a=(v&255)-r,c=(v>>8&255)-g,d=(v>>16&255)-b;return a*a+c*c+d*d<4000};
 const q=[sx,sy];let y0=sy,y1=sy;while(q.length){const y=q.pop(),x0=q.pop(),R=y*DW;if(M[R+x0]||!ok(R+x0))continue;let l=x0,e=x0;while(l>0&&!M[R+l-1]&&ok(R+l-1))l--;while(e<DW-1&&!M[R+e+1]&&ok(R+e+1))e++;M.fill(1,R+l,R+e+1);if(y<y0)y0=y;if(y>y1)y1=y;
  for(const yy of[y-1,y+1]){if(yy<0||yy>=DH)continue;const T=yy*DW;let on=false;for(let i=l;i<=e;i++){const v=!M[T+i]&&ok(T+i);if(v&&!on)q.push(i,yy);on=v}}}
 const a=Math.max(0,y0-1),z=Math.min(DH-1,y1+1);let out=n2(a),pr=null,rep=0;const fl=()=>{while(rep>0){const k=Math.min(63,rep);out+='-'+A64[k];rep-=k}};
 for(let y=a;y<=z;y++){const s=[];let o=-1;const R=y*DW,at=i=>M[R+i]||(i>0&&M[R+i-1])||(i<DW-1&&M[R+i+1])||(y>0&&M[R-DW+i])||(y<DH-1&&M[R+DW+i]);for(let i=0;i<DW;i++){if(at(i)){if(o<0)o=i}else if(o>=0){s.push(o,i-1);o=-1}}if(o>=0)s.push(o,DW-1);
  if(pr&&pr.length==s.length){let m=0;for(let i=0;i<s.length;i++)m=Math.max(m,Math.abs(s[i]-pr[i]));if(!m){rep++;pr=s;continue}if(m<32){fl();out+='.';for(let i=0;i<s.length;i++)out+=A64[s[i]-pr[i]+31];pr=s;continue}}
  fl();const c=Math.min(61,s.length/2);out+=A64[c];s.length=c*2;for(const v of s)out+=n2(v);pr=s}
 fl();return out}
/* repeint la zone ; A64[62]='_' jamais utilisé, '-' = répéter la ligne précédente, '.' = écarts */
function fillM(x,m){let y=I64[m[0]]*64+I64[m[1]],i=2,pr=[],g=0;const dr=()=>{for(let k=0;k<pr.length;k+=2)if(pr[k+1]>=pr[k])x.rect(pr[k],y,pr[k+1]-pr[k]+1,1);y++};x.beginPath();
 while(i<m.length&&y<DH&&g++<5000){const c=m[i++];if(c=='-'){let k=I64[m[i++]]||0;while(k--&&y<DH)dr()}else if(c=='.'){pr=pr.map(v=>v+(I64[m[i++]]??31)-31);dr()}else{const n=I64[c]*2;pr=[];for(let k=0;k<n;k++){pr.push((I64[m[i]]||0)*64+(I64[m[i+1]]||0));i+=2}dr()}}x.fill()}

/* toile : base (tout ce qui est fini) + calque (le trait en cours) */
class Ras{constructor(cv){this.B=cv||mk(DW,DH);this.b=this.B.getContext('2d');this.L=mk(DW,DH);this.l=this.L.getContext('2d');this.clear()}
 clear(){const b=this.b;b.globalAlpha=1;b.globalCompositeOperation='source-over';b.fillStyle='#fff';b.fillRect(0,0,DW,DH)}
 lay(x,o){x.globalAlpha=o.t=='E'?1:opA(o.a);x.drawImage(this.L,0,0);x.globalAlpha=1}
 op(o){if(o.t=='C')return this.clear();if(o.t=='F'){const b=this.b;b.globalAlpha=opA(o.a);b.fillStyle=o.c;fillM(b,o.m);b.globalAlpha=1;return}const s=new Stk(this.l,o);s.to(1e9,true);this.lay(this.b,o)}}
let RS=null;const ras=()=>RS=RS||new Ras();
const TH=new Map();
const thumb=d=>{let u=TH.get(d);if(!u){const R=ras();R.clear();try{decAll(d).forEach(o=>R.op(o))}catch(e){}const c=mk(560,420),x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(R.B,0,0,560,420);u=c.toDataURL('image/jpeg',.88);TH.set(d,u);if(TH.size>90)TH.delete(TH.keys().next().value)}return u};
/* rejeu animé dans cv ; rend une fonction d'arrêt */
function replay(cv,d,ms,done){const R=new Ras(),x=cv.getContext('2d'),O=decAll(d),W=O.map(o=>o.P?2+Math.sqrt(o.P.length)*1.6:o.t=='F'?7:3),T=W.reduce((a,b)=>a+b,0),t0=performance.now();let i=0,ac=0,s=null,raf=0,dead=false;x.drawImage(R.B,0,0);
 const f=n=>{if(dead)return;const q=Math.min(1,(n-t0)/ms),u=T*q;while(i<O.length&&(ac+W[i]<=u||q==1)){const o=O[i];if(s){s.to(1e9,true);R.lay(R.b,o);s=null}else R.op(o);ac+=W[i];i++}
  x.globalAlpha=1;x.drawImage(R.B,0,0);if(i<O.length){const o=O[i];if(o.P){if(!s)s=new Stk(R.l,o);const N=o.P.length/(o.f&2?3:2);s.to(Math.max(1,Math.ceil(N*(u-ac)/W[i])),false);R.lay(x,o)}raf=requestAnimationFrame(f)}else done&&done()};raf=requestAnimationFrame(f);return()=>{dead=true;cancelAnimationFrame(raf)}}

/* ---------- 🎨 l'atelier : un élément persistant, jamais recréé pendant qu'on dessine ---------- */
const PALS=['#000000','#5c6470','#a6afbb','#ffffff','#7a1f1f','#e5262b','#ff7a1a','#ffc21a','#fff27a',
 '#5a3a1e','#a0622d','#e0a878','#ffdcc2','#14532d','#1f9d3f','#8ddb4a','#0e7c86','#37c8e8',
 '#14337a','#2b63e0','#9cc9ff','#4c1d95','#8b3ff0','#d9a6ff','#b3125e','#ff4fa0'];
const IC={P:'<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M13 7l4 4"/>',S:'<path d="M20 4c-5 2-9 6-11 9l3 3c3-2 7-6 8-12z"/><path d="M8 14c-3 0-2 4-5 5 3 2 8 1 8-2z" fill="currentColor"/>',E:'<path d="M9 20l-5-5L14 5l6 6-9 9z"/><path d="M9 10l6 6M8 20h12"/>',F:'<path d="M5 12l8-8 7 7-8 8z"/><path d="M5 12h14" /><path d="M21 15c1.6 2.4 1.6 4 0 4s-1.6-1.6 0-4z" fill="currentColor"/>',I:'<path d="M4 20l2-6 8-8 4 4-8 8z"/><path d="M13 5l6 6" stroke-width="3.5"/>',L:'<path d="M5 19L19 5"/><circle cx="5" cy="19" r="1.8" fill="currentColor"/><circle cx="19" cy="5" r="1.8" fill="currentColor"/>',R:'<rect x="4" y="5" width="16" height="14" rx="1"/>',Q:'<rect x="4" y="5" width="16" height="14" rx="1" fill="currentColor"/>',O:'<circle cx="12" cy="12" r="8"/>',U:'<circle cx="12" cy="12" r="8" fill="currentColor"/>',
 m:'<path d="M12 3v18" stroke-dasharray="2.5 3"/><path d="M8 7l-5 10h5zM16 7l5 10h-5z"/>',u:'<path d="M9 5L4 10l5 5"/><path d="M4 10h10a6 6 0 0 1 0 12h-3" transform="translate(0 -2)"/>',r:'<path d="M15 5l5 5-5 5"/><path d="M20 10H10a6 6 0 0 0 0 12h3" transform="translate(0 -2)"/>',x:'<path d="M5 7h14M10 4h4M7 7l1 13h8l1-13M10 11v5M14 11v5"/>',z:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const TL=[['P','dvtP','B'],['S','dvtS','N'],['E','dvE','E'],['F','dvtF','G'],['I','dvtI','I'],['L','dvtL','L'],['R','dvtR','R'],['Q','dvtQ',''],['O','dvtO','O'],['U','dvtU','']];
const PD={key:null,ops:[],re:[],t:'P',c:'#000000',a:63,w:22,mi:0,rec:[],cur:null,el:null,z:1,x:0,y:0},SK='terra:dvd';
try{const o=JSON.parse(localStorage.getItem('terra:dvp')||'{}');if(Array.isArray(o.rec))PD.rec=o.rec.filter(x=>/^#[0-9a-f]{6}$/.test(x)).slice(0,8)}catch(e){}
const pdStr=()=>PD.ops.map(o=>';'+o).join(''),pdLen=()=>PD.ops.reduce((a,o)=>a+o.length+1,0);
const pdT=()=>{const t=PD.ov&&PD.ov.querySelector('.dvtt span');if(!t)return;const r=st.game.dl>0?Math.max(0,Math.ceil(gRem(st))):0;t.textContent=r?`⏳ ${r/60|0}:${String(r%60).padStart(2,'0')}`:'';t.classList.toggle('lo',r>0&&r<16)};
let svT=0;const pdSave=()=>{clearTimeout(svT);svT=setTimeout(()=>{try{sessionStorage.setItem(SK,JSON.stringify({k:PD.key,d:pdStr()}))}catch(e){}},350)};
function pdFull(v){if(!PD.el)return;PD.full=v;document.body.classList.toggle('dvfull',v);if(v){PD.ph=document.createElement('i');PD.ph.className='dvph0';PD.el.before(PD.ph);const w=PD.ov=document.createElement('div');w.id='dvov';document.body.appendChild(w);const h=document.createElement('div');h.className='dvtt';const q=x=>document.querySelector('.dvtask '+x),tw=q('.dvtw b');h.innerHTML=`<p>${esc(q('.dvph')?.textContent||'')}${tw?` <b>🌊 ${esc(tw.textContent)}</b>`:''}</p><span dir="ltr"></span>`;w.appendChild(h);w.appendChild(PD.el);pdT()}else{if(PD.ph&&PD.ph.isConnected)PD.ph.replaceWith(PD.el);PD.ov&&PD.ov.remove();PD.ov=PD.ph=null}PD.fit&&PD.fit()}
function pdInit(key){if(PD.key===key&&PD.el)return;if(PD.full)pdFull(false);PD.key=key;PD.ops=[];PD.re=[];PD.cur=null;PD.z=1;PD.x=PD.y=0;if(PD.t=='E'||PD.t=='I')PD.t='P';
 try{const o=JSON.parse(sessionStorage.getItem(SK)||'null');if(o&&o.k===key&&okD(o.d))PD.ops=o.d.split(';').slice(1)}catch(e){}
 const el=PD.el=document.createElement('div');el.className='dvpad';const bt=(o,k,t,cl)=>`<button type="button" class="dvb ${cl||''}" data-o="${o}" data-tip="${esc(GT(t))}" aria-label="${esc(GT(t))}">${svg(k)}</button>`;
 el.innerHTML=`<div class="dvcols" role="group"><button type="button" class="dvcc" data-o="k" data-tip="${esc(GT('dvtC'))}" aria-label="${esc(GT('dvtC'))}" aria-expanded="false"><i></i></button>${PALS.map(c=>`<button type="button" class="dvsw" data-c="${c}" style="--c:${c}" aria-label="${c}"></button>`).join('')}<div class="dvrec"></div><div class="dvpk" hidden><div class="dvsv" dir="ltr"><i></i></div><input type="range" min="0" max="359" class="dvhu" dir="ltr" aria-label="${esc(GT('dvtC'))}"></div></div>
  <div class="dvcw"><div class="dvzm"><canvas width="${DW}" height="${DH}" class="dvcv"></canvas><i class="dvax"></i></div><i class="dvcur" aria-hidden="true"></i><button type="button" class="dvz0" data-o="0">1:1</button></div>
  <div class="dvtools" role="toolbar">${TL.map(([k,t,s])=>`<button type="button" class="dvb" data-t="${k}" data-tip="${esc(GT(t))}${s?' ('+s+')':''}" aria-label="${esc(GT(t))}">${svg(k)}</button>`).join('')}${bt('m','m','dvtM')}${bt('u','u','dvU','dvun')}${bt('r','r','dvR','dvun')}${bt('x','x','dvC')}${bt('z','z','dvtZ','dvfs0')}</div>
  <div class="dvsl"><label data-tip="${esc(GT('dvtW'))}"><i class="dvd s"></i><input type="range" min="0" max="63" value="${PD.w}" data-r="w" aria-label="${esc(GT('dvtW'))}"><i class="dvd b"></i></label><label data-tip="${esc(GT('dvtA'))}" class="dvop"><i class="dvq"></i><input type="range" min="1" max="63" value="${PD.a}" data-r="a" aria-label="${esc(GT('dvtA'))}"><b dir="ltr"></b></label><button type="button" class="pri dvsend" data-o="s">✓ ${GT('dvOk')}</button></div>`;
 const cv=el.querySelector('canvas'),x=cv.getContext('2d'),cw=el.querySelector('.dvcw'),zm=el.querySelector('.dvzm'),cu=el.querySelector('.dvcur'),R=new Ras(),SN=[];/* SN : reprises tous les 10 gestes, pour annuler sans tout recalculer */
 const view=()=>{x.globalAlpha=1;x.drawImage(R.B,0,0);if(PD.cur&&PD.cur.s)R.lay(x,PD.cur.o)};
 const snap=()=>{const n=PD.ops.length;if(n&&n%10==0&&!SN.some(q=>q.n==n)){const c=SN.length>5?SN.shift().c:mk(DW,DH);c.getContext('2d').drawImage(R.B,0,0);SN.push({n,c})}};
 const redo=()=>{const n=PD.ops.length;while(SN.length&&SN[SN.length-1].n>n)SN.pop();const q=SN[SN.length-1];R.clear();if(q)R.b.drawImage(q.c,0,0);for(let i=q?q.n:0;i<n;i++)R.op(dec(PD.ops[i]));view()};
 const ui=()=>{el.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t==PD.t));el.querySelectorAll('[data-c]').forEach(b=>b.classList.toggle('on',b.dataset.c==PD.c));const q=o=>el.querySelector(`[data-o="${o}"]`);
  q('m').classList.toggle('on',!!PD.mi);q('u').disabled=!PD.ops.length;q('r').disabled=!PD.re.length;q('x').disabled=!PD.ops.length;q('z').classList.toggle('on',!!PD.full);el.style.setProperty('--col',PD.c);el.style.setProperty('--op',opA(PD.a));el.classList.toggle('mi',!!PD.mi);
  el.querySelector('.dvop b').textContent=Math.round(opA(PD.a)*100)+'%';el.dataset.tool=PD.t;el.querySelectorAll('[data-r]').forEach(i=>{i.value=PD[i.dataset.r];i.style.setProperty('--p',PD[i.dataset.r]/.63+'%')});
  el.querySelector('.dvrec').innerHTML=PD.rec.map(c=>`<button type="button" class="dvsw ${c==PD.c?'on':''}" data-c="${c}" style="--c:${c}" aria-label="${c}"></button>`).join('');tf()};
 const tf=()=>{const r=cw.getBoundingClientRect();PD.z=Math.max(1,Math.min(8,PD.z));PD.x=Math.max(r.width*(1-PD.z),Math.min(0,PD.x));PD.y=Math.max(r.height*(1-PD.z),Math.min(0,PD.y));zm.style.transform=PD.z==1?'':`translate(${PD.x}px,${PD.y}px) scale(${PD.z})`;el.classList.toggle('zo',PD.z>1.01)};PD.fit=()=>setTimeout(()=>{tf();ui()},0);
 const zoomAt=(k,cx,cy)=>{const r=cw.getBoundingClientRect(),u=cx-r.left,v=cy-r.top,z=Math.max(1,Math.min(8,PD.z*k)),q=z/PD.z;PD.x=u-(u-PD.x)*q;PD.y=v-(v-PD.y)*q;PD.z=z;tf()};
 const col=c=>{PD.c=c.toLowerCase();if(!PALS.includes(PD.c)&&!PD.rec.includes(PD.c)){PD.rec=[PD.c,...PD.rec].slice(0,8);try{localStorage.setItem('terra:dvp',JSON.stringify({rec:PD.rec}))}catch(e){}}if(PD.t=='E'||PD.t=='I')PD.t=PD.lt||'P';ui()};
 /* 🎨 nuancier maison : carré (pâle ↔ vif, clair ↔ sombre) + arc-en-ciel */
 const pk0=el.querySelector('.dvpk'),sv=el.querySelector('.dvsv'),hu=el.querySelector('.dvhu'),H=[0,0,0];
 const toH=c=>{const n=parseInt(c.slice(1),16),r=(n>>16)/255,g=(n>>8&255)/255,b=(n&255)/255,M=Math.max(r,g,b),d=M-Math.min(r,g,b);if(d)H[0]=Math.round(((M==r?(g-b)/d:M==g?2+(b-r)/d:4+(r-g)/d)*60+360)%360);H[1]=M?d/M:0;H[2]=M};
 const frH=()=>{const f=n=>{const k=(n+H[0]/60)%6;return Math.round(255*(H[2]-H[2]*H[1]*Math.max(0,Math.min(k,4-k,1))))};return'#'+[f(5),f(3),f(1)].map(v=>v.toString(16).padStart(2,'0')).join('')};
 const pkv=()=>{sv.style.setProperty('--h',H[0]);hu.value=H[0];const d=sv.firstChild;d.style.left=H[1]*100+'%';d.style.top=(1-H[2])*100+'%'};
 const pkc=fin=>{PD.c=frH();if(PD.t=='E'||PD.t=='I')PD.t=PD.lt||'P';pkv();fin?col(PD.c):ui()};
 const svp=e=>{const r=sv.getBoundingClientRect();H[1]=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));H[2]=1-Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));pkc()};
 sv.addEventListener('pointerdown',e=>{e.preventDefault();try{sv.setPointerCapture(e.pointerId)}catch(x){}sv._d=1;svp(e)});sv.addEventListener('pointermove',e=>{if(sv._d)svp(e)});['pointerup','pointercancel'].forEach(t=>sv.addEventListener(t,()=>{if(sv._d){sv._d=0;pkc(true)}}));
 hu.addEventListener('input',()=>{H[0]=+hu.value;if(H[1]<.08)H[1]=.85;if(H[2]<.15)H[2]=.95;pkc()});hu.addEventListener('change',()=>pkc(true));
 const pkt=v=>{pk0.hidden=!v;el.querySelector('.dvcc').setAttribute('aria-expanded',v);if(v){toH(PD.c);pkv()}};
 const push=s=>{if(pdLen()+s.length+1>DMAX){redo();toast(GT('dvFul'));return}PD.ops.push(s);PD.re=[];snap();pdSave();ui()};
 const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*DW,(e.clientY-r.top)/r.height*DH]};
 const curs=e=>{const r=cw.getBoundingClientRect(),q=cv.getBoundingClientRect().width/DW;cu.style.transform=`translate(${e.clientX-r.left}px,${e.clientY-r.top}px) translate(-50%,-50%)`;const w='FILRQOU'.includes(PD.t)&&PD.t!='L'?8:Math.max(5,(PD.t=='E'?Math.max(4,szW(PD.w)*1.25):PD.t=='S'?szW(PD.w)*1.1:szW(PD.w))*q);cu.style.width=cu.style.height=w+'px'};
 const pk=e=>{const [a,b]=at(e),d=R.b.getImageData(Math.max(0,Math.min(DW-1,a|0)),Math.max(0,Math.min(DH-1,b|0)),1,1).data;return'#'+[d[0],d[1],d[2]].map(v=>v.toString(16).padStart(2,'0')).join('')};
 /* pointeurs : 1 doigt dessine, 2 doigts zooment et déplacent, tape à 2 doigts = annuler */
 const PT=new Map();let G2=null,fr=0;const draw=()=>{if(!fr)fr=requestAnimationFrame(()=>{fr=0;const c=PD.cur;if(!c)return;c.s.to(1e9,false);view()})};
 const cancel=()=>{PD.cur=null;el.classList.remove('dr');view()};
 const add=(a,b,pr,last)=>{const c=PD.cur,o=c.o,P=o.P,k=o.f&2?3:2;if('LRQOU'.includes(o.t)){if(!P.length){P.push(a,b);return}const x0=P[0],y0=P[1];if(c.sh){const dx=a-x0,dy=b-y0;if(o.t=='L'){const g=Math.round(Math.atan2(dy,dx)/(Math.PI/12))*Math.PI/12,l=Math.hypot(dx,dy);a=x0+Math.cos(g)*l;b=y0+Math.sin(g)*l}else{const m=Math.max(Math.abs(dx),Math.abs(dy));a=x0+m*Math.sign(dx||1);b=y0+m*Math.sign(dy||1)}}P.length=2;P.push(a,b);return}
  /* léger lissage de la main */if(!last){c.sx+=(a-c.sx)*.62;c.sy+=(b-c.sy)*.62;a=c.sx;b=c.sy}const n=P.length;if(n&&Math.hypot(a-P[n-k],b-P[n-k+1])<(last?.4:1.6/Math.sqrt(PD.z)))return;if(n>24000)return;P.push(a,b);if(k==3)P.push(pr)};
 const down=e=>{if(!pk0.hidden)pkt(false);if(e.pointerType=='mouse'&&e.button==1){e.preventDefault();PT.set(e.pointerId,{x:e.clientX,y:e.clientY});G2={pan:1,x:e.clientX,y:e.clientY};on();return}if(e.button>0&&e.button!=5)return;e.preventDefault();const ae=document.activeElement;if(ae&&ae.blur&&ae.tagName!='BODY')ae.blur();
  PT.set(e.pointerId,{x:e.clientX,y:e.clientY});on();
  if(PT.size==2){if(PD.cur)cancel();const [p,q]=[...PT.values()];G2={d:Math.hypot(p.x-q.x,p.y-q.y),x:(p.x+q.x)/2,y:(p.y+q.y)/2,t:Date.now(),mv:0};return}if(PT.size>2)return;
  if(PD.t=='I'||e.altKey){col(pk(e));el.classList.add('pick');setTimeout(()=>el.classList.remove('pick'),250);return}
  if(PD.t=='F'){PD.fp={e:{clientX:e.clientX,clientY:e.clientY},id:e.pointerId};return}
  const t=e.button==5||(e.buttons&32)?'E':PD.t,pn=e.pointerType=='pen'&&e.pressure>0&&e.pressure!=.5&&'PSE'.includes(t),[a,b]=at(e);PD.cur={id:e.pointerId,sh:e.shiftKey,sx:a,sy:b,o:{t,c:PD.c,a:PD.a,w:PD.w,f:PD.mi|(pn?2:0),P:[]}};add(a,b,e.pressure,true);PD.cur.s=new Stk(R.l,PD.cur.o);el.classList.add('dr');draw()};
 const move=e=>{const p=PT.get(e.pointerId);if(!p)return;e.preventDefault();if(e.pointerType!='touch')curs(e);p.x=e.clientX;p.y=e.clientY;
  if(G2){if(G2.pan){PD.x+=e.clientX-G2.x;PD.y+=e.clientY-G2.y;G2.x=e.clientX;G2.y=e.clientY;tf();return}if(PT.size<2)return;const [a,b]=[...PT.values()],d=Math.hypot(a.x-b.x,a.y-b.y),cx=(a.x+b.x)/2,cy=(a.y+b.y)/2;G2.mv+=Math.abs(d-G2.d)+Math.abs(cx-G2.x)+Math.abs(cy-G2.y);PD.x+=cx-G2.x;PD.y+=cy-G2.y;zoomAt(d/Math.max(1,G2.d),cx,cy);G2.d=d;G2.x=cx;G2.y=cy;return}
  const c=PD.cur;if(!c||c.id!==e.pointerId)return;c.sh=e.shiftKey;const L=e.getCoalescedEvents?e.getCoalescedEvents():[];(L.length?L:[e]).forEach(q=>{const [a,b]=at(q);add(a,b,q.pressure,false)});draw()};
 const up=e=>{const p=PT.get(e.pointerId);if(!p)return;PT.delete(e.pointerId);if(!PT.size)off();
  if(G2){if(!PT.size||G2.pan){if(!G2.pan&&G2.mv<14&&Date.now()-G2.t<320)act('u');G2=null}PD.fp=null;return}
  if(PD.fp&&PD.fp.id==e.pointerId){const f=PD.fp;PD.fp=null;if(e.type=='pointercancel')return;const [a,b]=at(f.e),m=flood(R.b,a,b);if(m){const o={t:'F',c:PD.c,a:PD.a,w:0,f:0,m};R.op(o);view();push(enc(o))}return}
  const c=PD.cur;if(!c||c.id!==e.pointerId)return;if(e.type=='pointerup'){const [a,b]=at(e);add(a,b,e.pressure||(c.o.P[c.o.P.length-1]),true)}PD.cur=null;el.classList.remove('dr');if('LRQOU'.includes(c.o.t)&&(c.o.P.length<4||Math.hypot(c.o.P[2]-c.o.P[0],c.o.P[3]-c.o.P[1])<3)){view();return}const s=enc(c.o);/* on redessine depuis la version transmise : ce que je vois = ce que les autres verront */R.op(dec(s));view();push(s)};
 let bound=false;const on=()=>{if(bound)return;bound=true;addEventListener('pointermove',move,{passive:false});addEventListener('pointerup',up);addEventListener('pointercancel',up)},off=()=>{bound=false;removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up)};
 cw.addEventListener('pointerdown',e=>{if(!e.target.closest('button'))down(e)});cw.addEventListener('pointermove',e=>{if(e.pointerType!='touch'&&!PT.size)curs(e)});cw.addEventListener('touchstart',e=>{if(!e.target.closest('button'))e.preventDefault()},{passive:false});cw.addEventListener('contextmenu',e=>e.preventDefault());
 cw.addEventListener('wheel',e=>{if(!(e.ctrlKey||e.metaKey||PD.full||PD.z>1))return;e.preventDefault();zoomAt(Math.exp(-e.deltaY*.0016),e.clientX,e.clientY)},{passive:false});
 const act=PD.act=o=>{if(PD.cur)return;if(o=='k'){pkt(pk0.hidden);return}if(o=='m')PD.mi^=1;else if(o=='u'&&PD.ops.length){PD.re.push(PD.ops.pop());redo();pdSave()}else if(o=='r'&&PD.re.length){const s=PD.re.pop();PD.ops.push(s);R.op(dec(s));snap();view();pdSave()}else if(o=='x'&&PD.ops.length){R.clear();view();push('C');return}else if(o=='z'){pdFull(!PD.full)}else if(o=='0'){PD.z=1;PD.x=PD.y=0}else if(o=='s'){document.getElementById('dvgo')?.click();return}ui()};
 PD.tool=t=>{if(t!='E'&&t!='I')PD.lt=t;PD.t=t;ui()};
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!el.contains(b))return;const d=b.dataset;if(d.c){col(d.c);toH(PD.c);pkv()}else if(d.t)PD.tool(d.t);else if(d.o)act(d.o)});
 el.addEventListener('input',e=>{const i=e.target;if(i.dataset.r){PD[i.dataset.r]=+i.value;ui();if(i.dataset.r=='w'){const r=cw.getBoundingClientRect();curs({clientX:r.left+r.width/2,clientY:r.top+r.height/2});el.classList.add('szs');clearTimeout(PD.zt);PD.zt=setTimeout(()=>el.classList.remove('szs'),700)}}});
 redo();ui();setTimeout(tf,60)}
/* raccourcis clavier */
addEventListener('keydown',e=>{if(!PD.el||!PD.el.isConnected||/^(INPUT|TEXTAREA)$/.test(e.target.tagName)&&e.target.type!='range'||document.querySelector('.modal .card'))return;const k=e.key.toLowerCase(),c=e.ctrlKey||e.metaKey;
 if(c&&k=='z'){e.preventDefault();PD.act(e.shiftKey?'r':'u')}else if(c&&k=='y'){e.preventDefault();PD.act('r')}else if(c||e.altKey)return;else if(k=='escape'&&PD.full)pdFull(false);
 else if(k=='['||k==']'){const i=PD.el.querySelector('[data-r=w]');i.value=+i.value+(k==']'?4:-4);i.dispatchEvent(new Event('input',{bubbles:true}))}else{const t=TL.find(x=>x[2]&&x[2].toLowerCase()==k);if(t)PD.tool(t[0])}});
addEventListener('resize',()=>PD.el&&PD.el.isConnected&&PD.fit());
const pdSend=()=>{if(!PD.ops.some(o=>o!='C'))return false;if(PD.full)pdFull(false);GV.ed=null;const d=pdStr();own(d);gs({d});return true};
/* ⏳ fin du temps : le dessin part tel quel */
setInterval(()=>{try{pdT();if(!st||st.phase!='game'||!st.game||st.game.id!='drv'||st.game.st!='p'){if(PD.full)pdFull(false);return}const g=st.game,k=st.gid+g.k;if(PD.full&&PD.key!==k)pdFull(false);if(PD.as===k||PD.key!==k||!PD.el||!PD.el.isConnected)return;const r=gRem(st);if(g.dl>0&&r>0&&r<1.8){PD.as=k;pdSend()}}catch(e){}},250);

const CS2=document.createElement('style');CS2.textContent=`
.dvpad{--bs:42px;display:grid;gap:10px;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.dvcw{position:relative;border-radius:16px;overflow:hidden;box-shadow:0 0 0 3px #ffffff2e,0 12px 30px #0006;touch-action:none;background:#fff;cursor:none}.dvzm{transform-origin:0 0;position:relative}.dvzm .dvcv{touch-action:none}.dvpad[data-tool=F] .dvcw,.dvpad[data-tool=I] .dvcw{cursor:crosshair}
.dvpad .dvcur{position:absolute;left:0;top:0;border-radius:50%;border:1.500px solid #000b;outline:1.500px solid #fffc;opacity:0;pointer-events:none;background:none}@media(hover:hover){.dvcw:hover .dvcur{opacity:1}}.dvpad.szs .dvcur{opacity:1;background:var(--col)}.dvpad[data-tool=F] .dvcur,.dvpad[data-tool=I] .dvcur{opacity:0!important}
.dvax{display:none;position:absolute;inset:0 auto 0 50%;border-left:2px dashed #2b63e080;pointer-events:none}.dvpad.mi .dvax{display:block}.dvpad.pick .dvcw{box-shadow:0 0 0 6px var(--col)}
.dvz0.dvz0{position:absolute;right:10px;top:10px;padding:5px 10px;font-size:13px;border-radius:99px;display:none;cursor:pointer}.dvpad.zo .dvz0{display:block}
.dvcols{display:grid;grid-template-columns:repeat(9,1fr);gap:5px}.dvsw.dvsw{width:100%;height:30px;min-width:0;padding:0;border-radius:9px;background:var(--c);border:1.500px solid #0000003d;box-shadow:inset 0 1.500px 0 #ffffff4d;transition:transform .16s cubic-bezier(.3,1.7,.5,1)}.dvsw.on{transform:scale(1.16)!important;z-index:1;box-shadow:0 0 0 2px var(--paper),0 0 0 4.500px var(--acc)}
.dvcc.dvcc{position:relative;display:block;height:30px;width:100%;min-width:0;padding:0;border:0;border-radius:9px;overflow:hidden;background:conic-gradient(#f33,#fd3,#3d5,#3cf,#43f,#f3c,#f33);cursor:pointer;box-shadow:0 0 0 1.500px #0003}.dvpk{grid-column:1/-1;display:grid;gap:9px;padding:10px;border-radius:14px;background:var(--paper2);animation:dvin .25s both}.dvpk[hidden]{display:none}.dvsv{position:relative;height:120px;border-radius:10px;touch-action:none;cursor:crosshair;background:linear-gradient(to top,#000,#0000),linear-gradient(to right,#fff,hsl(var(--h,0) 100% 50%))}.dvsv i{position:absolute;width:22px;height:22px;margin:-11px;border-radius:50%;background:var(--col);border:3px solid #fff;box-shadow:0 1px 5px #0008;pointer-events:none}.dvpk .dvhu{width:100%;margin:0;height:30px}.dvpk input.dvhu.dvhu::-webkit-slider-runnable-track{background:linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)}.dvpk input.dvhu.dvhu::-moz-range-track{background:linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)}.dvpk input.dvhu.dvhu::-moz-range-progress{background:none}.dvcc i{position:absolute;inset:6px;border-radius:5px;background:var(--col);border:1.500px solid #fff;pointer-events:none}
.dvrec{grid-column:1/-1;display:flex;gap:5px}.dvrec:empty{display:none}.dvrec .dvsw{flex:0 0 28px;height:28px;border-radius:99px}
.dvtools{display:grid;grid-template-columns:repeat(8,1fr);gap:5px}.dvb.dvb{display:grid;place-items:center;width:100%;height:var(--bs);min-width:0;padding:0;border-radius:12px;transition:transform .16s cubic-bezier(.3,1.7,.5,1),background .15s}.dvb svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.dvb.on{background:linear-gradient(180deg,#2aa5c0,#1a7392)!important;border-color:#0f5670;color:#fff;transform:translateY(-1px)}.dvb:disabled{opacity:.32}
.dvsl{display:grid;grid-template-columns:1fr 1fr;gap:8px 14px;align-items:center}.dvsl label{display:flex;align-items:center;gap:8px;min-width:0}.dvsl input[type=range]{flex:1;min-width:0;width:0;accent-color:#2aa5c0;height:30px;margin:0;cursor:pointer}.dvd{flex:none;border-radius:50%;background:currentColor}.dvd.s{width:5px;height:5px}.dvd.b{width:19px;height:19px}.dvq{flex:none;width:26px;height:26px;border-radius:8px;position:relative;overflow:hidden;background:repeating-conic-gradient(#bbb 0 25%,#fff 0 50%) 0 0/10px 10px}.dvq::after{content:"";position:absolute;inset:0;background:var(--col);opacity:var(--op)}.dvop b{font:700 12px Nunito,Rubik,sans-serif;width:34px;text-align:end}.dvsend{display:none}
/* grand écran : palette à gauche, outils à droite, la toile prend la place */
@media(min-width:1000px){.card:has(>.dvpad){width:min(1120px,calc(100vw - 104px));position:relative;left:50%;transform:translateX(-50%);animation:none!important}[dir=rtl] .card:has(>.dvpad){left:auto;right:50%;transform:translateX(50%)}.dvpad{grid-template-columns:104px minmax(0,max(420px,calc((100vh - 330px)*1.3333))) 100px;justify-content:center;grid-template-areas:"c v t" "c s t";gap:12px 16px}.dvcw{grid-area:v;width:100%}.dvcols{grid-area:c;grid-template-columns:repeat(3,1fr);align-content:start;gap:6px}.dvsw.dvsw,.dvcc{height:32px}.dvcols .dvcc{grid-column:1/-1;height:38px}.dvrec{display:grid;grid-template-columns:repeat(4,1fr)}.dvrec .dvsw{width:100%;height:22px}.dvtools{grid-area:t;grid-template-columns:1fr 1fr;align-content:start;gap:7px}.dvtools .dvfs0{grid-column:1/-1}.dvsl{grid-area:s;max-width:680px;width:100%;justify-self:center}.dvpad{--bs:44px}body.ch-open .card:has(>.dvpad){width:100%;left:0;transform:none}}
/* plein écran */
#dvov{position:fixed;inset:0;z-index:880;background:radial-gradient(circle at 50% 30%,#17506b,#071c2a);padding:max(10px,env(safe-area-inset-top)) max(10px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(10px,env(safe-area-inset-left));color:#eaf7fb;overflow:hidden;display:flex;flex-direction:column;gap:8px}.dvtt{display:flex;align-items:center;justify-content:center;gap:12px;flex:none;width:100%;max-width:760px;margin:0 auto}.dvtt p{margin:0;font:600 16px/1.25 Fredoka,Nunito,Rubik,sans-serif;text-wrap:balance}.dvtt b{color:#8fe3f5;font-weight:600}.dvtt span{flex:none;font:700 14px Nunito,Rubik,sans-serif;padding:3px 10px;border-radius:99px;background:#ffffff1f}.dvtt span:empty{display:none}.dvtt span.lo{background:#d9452b;animation:dvlo 1s infinite}@keyframes dvlo{50%{opacity:.6}}#dvov .dvpad{flex:1;min-height:0;margin:0;align-content:center;justify-content:center;gap:10px}#dvov .dvsend{display:block;grid-column:1/-1;padding:9px 14px;font-size:16px}#dvov .dvcw{align-self:center;justify-self:center}
@media(orientation:portrait){#dvov .dvpad{grid-template:auto auto auto auto/minmax(0,1fr);grid-template-areas:none}#dvov .dvpad>*{grid-area:auto;width:100%;max-width:640px;min-width:0;justify-self:center}#dvov .dvcw{order:-1;width:min(100%,calc((100dvh - 400px)*1.3333))}#dvov .dvcols{grid-template-columns:repeat(9,1fr)}#dvov .dvcols .dvcc{grid-column:auto}#dvov .dvtools{grid-template-columns:repeat(8,1fr)}#dvov .dvtools .dvfs0{grid-column:auto}}
@media(orientation:portrait) and (max-height:660px){#dvov .dvpad{--bs:34px;gap:7px}#dvov .dvsw,#dvov .dvcc{height:24px}#dvov .dvcw{width:min(100%,calc((100dvh - 340px)*1.3333))}.dvtt p{font-size:14px}}
@media(orientation:landscape){.dvtt p{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#dvov .dvpad{--bs:min(44px,calc((100dvh - 158px)/8));grid-template-columns:auto auto auto;grid-template-rows:minmax(0,1fr) auto;grid-template-areas:"c v t" "s s s"}#dvov .dvcols{grid-area:c;width:102px;grid-template-columns:repeat(3,1fr);align-content:center;gap:4px}#dvov .dvcols .dvcc{grid-column:1/-1}#dvov .dvsw,#dvov .dvcc{height:min(32px,calc((100dvh - 160px)/11))}#dvov .dvrec{display:none}#dvov .dvcw{grid-area:v;min-width:0;max-width:none;width:min(calc((100dvh - 116px)*1.3333),calc(100vw - 260px))}#dvov .dvtools{grid-area:t;width:94px;grid-template-columns:1fr 1fr;align-content:center;gap:5px}#dvov .dvtools .dvfs0{grid-column:auto}#dvov .dvsl{grid-area:s;grid-template-columns:1fr 1fr auto;width:min(760px,100%);justify-self:center}#dvov .dvsend{grid-column:auto}}
.dvpad .dvsl label{margin:0}@media(max-width:999px){.card>.dvpad{margin-inline:-10px}}
.dvcols{position:relative}@media(min-width:1000px){.dvpk{position:absolute;z-index:5;inset-inline-start:calc(100% + 8px);top:0;width:250px;background:var(--paper);box-shadow:0 10px 30px #0007}.dvsv{height:160px}}@media(orientation:landscape){#dvov .dvpk{position:absolute;z-index:5;inset-inline-start:calc(100% + 8px);top:0;width:230px;background:#123c54;box-shadow:0 10px 30px #0007}}@media(orientation:portrait){#dvov .dvpk{background:#ffffff14}#dvov .dvsv{height:84px}}
body.dvfull{overflow:hidden}body.dvfull .hint{display:none}`;document.head.appendChild(CS2);
/* ---------- joueur : mémoire des pages (reprise après changement d'hôte, dessins reçus une seule fois) ---------- */
const CA={gid:null,m:{},ep:null,ok:{}};
const own=d=>{CA.own={k:st.gid+':'+albOf(st.game,meN())+':'+st.game.r,d}};
function sync(s){const g=s.game;if(CA.gid!==s.gid){CA.gid=s.gid;CA.m={};CA.ep=s.epoch;CA.ok={}}
 /* complète l'état reçu avec ce qu'on a déjà, et retient ce qui est nouveau */
 const sv=g.st=='p';g.al.forEach((A,i)=>A.forEach((p,j)=>{if(p.t=='x')return;const k=(sv?'':'r')+i+':'+j,o=CA.own&&CA.own.k==s.gid+':'+k?CA.own.d:null;if(p.z){const c=CA.m[k],d=c&&c.t==p.t?c.d:p.t=='d'&&p.by==meN()?o:null;if(p.t=='d'&&d){p.d=d;delete p.z;if(sv)CA.m[k]={...p}}else if(sv&&c&&c.t==p.t&&c.t=='w')Object.assign(p,{x:c.x,i:c.i})}else CA.m[k]={...p}}));
 const ak=g.st=='r'?'r'+g.ai:g.st=='p'?'p'+g.k:null;const full=ak&&(g.st=='r'?(g.al[g.ai]||[]).every(p=>!p.z||!p.d):true);if(ak&&full&&CA.ok[ak]!==s.epoch&&!isHost){CA.ok[ak]=s.epoch;setTimeout(()=>{try{gs({got:ak})}catch(e){}},60)}
 if(sv&&CA.ep!==s.epoch){CA.ep=s.epoch;const L=Object.entries(CA.m).filter(([k,p])=>k[0]!='r'&&(p.t=='w'||p.d)).map(([k,p])=>[...k.split(':').map(Number),p.t=='d'?{t:'d',d:p.d}:{t:'w',x:pTx(p)}]);if(L.length)setTimeout(()=>{try{gs({sy:L})}catch(e){}},300)}}

/* ---------- 🎞️ le lecteur d'album (dévoilement et relecture) ---------- */
let PB=null;
const plink=i=>{try{ftone([[[523,587,659,784,880,988,1047,1175][i%8],0,.22],[[659,784,880,988,1047,1175,1319,1397][i%8],.07,.3]],.04)}catch(e){}};
function player(key,A,o){if(PB&&PB.key===key)return PB;if(PB)PB.stop();
 const el=document.createElement('div');el.className='dvpl';el.innerHTML=`<div class="dvst" aria-live="polite"></div><p class="dvcap"></p><div class="dvfs"></div><div class="dvend"></div>`;
 const $s=el.querySelector('.dvst'),$c=el.querySelector('.dvcap'),$f=el.querySelector('.dvfs'),$e=el.querySelector('.dvend');let t=0,raf=()=>{},cur=-1,mx=-1,dead=false;
 const P={key,el,A,H:{},done:false};
 const by=p=>p.by?GT('dvBy',{n:(typeof B=='function'?B(p.by):esc(p.by))}):GT('dvAuto');
 const cap=p=>by(p)+(p.tw?` <span class="dvtwp">🌊 ${GT('dvSea')}${LANG=='fr'?' :':':'} <b>${esc(GC('drvt',p.tw))}</b></span>`:'');
 const thumbs=()=>{$f.innerHTML=A.map((p,j)=>j>mx?`<span class="dvfi off">${p.t=='d'?'🖼️':'💬'}</span>`:`<button type="button" class="dvfi ${j==cur?'on':''} ${j==P.nw?'nw':''}" data-dvj="${j}">${p.z?'🌊':p.t=='d'?`<img src="${thumb(p.d)}" alt="">`:`<span>${esc(pTx(p))}</span>`}${P.cnt(j)?`<b class="dvh">❤️${P.cnt(j)>1?P.cnt(j):''}</b>`:''}</button>`).join('')};
 P.cnt=j=>Object.values(P.H||{}).filter(x=>x===j).length;
 const show=(j,play)=>{cur=j;const p=A[j];raf();raf=()=>{};P.nw=play?j:-1;
  const mine=o.heart&&P.done&&p.by&&p.by!=meN();
  $s.innerHTML=p.z?`<div class="dvtx dvlo">🌊 ${GT('dvLost')}</div>`:p.t=='w'?`<div class="dvtx"><span>${esc(pTx(p))}</span></div>`:`<canvas class="dvcv" width="${DW}" height="${DH}"></canvas>`;
  if(mine)$s.insertAdjacentHTML('beforeend',`<button type="button" class="dvlike ${P.H[meN()]===j?'on':''}" data-dvl="${j}" aria-label="❤️">❤️</button>`);
  $c.innerHTML=cap(p);
  if(p.t=='d'&&!p.z){const c=$s.querySelector('canvas');if(play&&!RM())raf=replay(c,p.d,4600);else{const R=ras();R.clear();try{decAll(p.d).forEach(o=>R.op(o))}catch(e){}c.getContext('2d').drawImage(R.B,0,0)}}
  thumbs();if(play){plink(j);const b=$f.querySelector('.on');b&&$f.scrollTo({left:b.offsetLeft-$f.clientWidth/2+b.clientWidth/2,behavior:'smooth'})}};
 const fin=()=>{P.done=true;mx=A.length-1;const w=A.filter(p=>p.t=='w'&&!p.z),a=w[0],b=w[w.length-1];
  $e.innerHTML=(a&&b&&a!==b?`<div class="dvft"><p><small>${GT('dvFrom')}</small>${esc(pTx(a))}</p><i aria-hidden="true">🌊</i><p><small>${GT('dvTo')}</small>${esc(pTx(b))}</p></div>`:'')+(o.heart?`<p class="gsub dvhh">${GT('dvH')}</p>`:'')};
 const step=j=>{if(dead)return;if(j>=A.length){fin();show(best(),false);return}mx=j;show(j,true);t=setTimeout(()=>step(j+1),A[j].t=='d'&&!A[j].z?6700:3200)};
 /* à la fin, on s'arrête sur une page qu'on peut aimer */
 const best=()=>{if(o.heart)for(let j=A.length-1;j>=0;j--)if(A[j].t=='d'&&A[j].by&&A[j].by!=meN())return j;return A.length-1};
 P.skip=()=>{clearTimeout(t);fin();show(best(),false)};P.stop=()=>{dead=true;clearTimeout(t);raf()};
 P.hearts=H=>{if(JSON.stringify(H)===JSON.stringify(P.H))return;P.H=H||{};if(P.done){thumbs();const l=$s.querySelector('.dvlike');l&&l.classList.toggle('on',P.H[meN()]===+l.dataset.dvl)}else thumbs()};
 el.addEventListener('click',e=>{const l=e.target.closest('[data-dvl]'),b=e.target.closest('[data-dvj]');if(l){if(!l.classList.contains('on'))try{sparkles(l,12);ftone([[880,0,.15],[1319,.08,.3]],.05)}catch(x){}o.heart(+l.dataset.dvl)}else if(b&&P.done)show(+b.dataset.dvj,false);else if(!P.done&&e.target.closest('.dvst'))P.skip()});
 PB=P;o.now?P.skip():setTimeout(()=>step(0),250);return P}

/* ---------- vue ---------- */
const G=GAMES.drv;
G.view=s=>{const g=s.game,m=meN();try{sync(s)}catch(e){}
 if(g.st=='r'){const i=g.ai,A=g.al[i]||[],own=A[0];return{html:`<div class="card dvcard"><div class="dvhd"><h3>📖 ${GT('dvAl',{a:i+1,b:g.al.length})}</h3><button type="button" class="ghost" id="dvsk">${GT('dvSkip')}</button></div><div id="dvslot"></div></div>`,
  bind(){const P=player(s.gid+':'+i,A,{heart:s.order.includes(m)?j=>gs({h:j}):null});P.hearts((g.ht||{})[i]||{});$('#dvslot').replaceWith(P.el);const b=$('#dvsk');if(P.done)b.remove();else b.onclick=()=>{P.skip();b.remove()}}}}
 if(PB){PB.stop();PB=null}
 const i=albOf(g,m),wait=()=>({html:`<div class="card c"><div class="gbig ga gfloat">🌊</div><p class="ga" ${dl(1)}>${GT('dvDone')}</p>`});
 if(i<0)return{html:`<div class="card c"><div class="gbig gfloat">🖍️</div><p>${GT('watch')}</p></div>`};
 const ed=GV.ed===g.id+g.k,mine=g.al[i][g.r];
 if(g.done[m]&&!ed)return{html:`<div class="card c dvwt">${mine&&mine.t=='d'?`<img class="dvim ga" src="${thumb(mine.d)}" alt="">`:mine?`<div class="dvtx sm ga"><span>${esc(pTx(mine))}</span></div>`:''}<p class="ga" ${dl(1)}>🌊 ${GT('dvDone')}</p><button class="ghost gedit ga" ${dl(3)} id="gedit">✏️ ${GT('edit')}</button></div>`,
  bind(){$('#gedit').onclick=()=>{GV.ed=g.id+g.k;gs({undo:1});render()}}};
 const p0=prevP(g,i),p=p0,k='gdvw'+g.r;
 if(taskOf(g,i)=='d'){const tw=g.tw[i];return{html:`<div class="card dvcard"><div class="dvtask"><small>🖍️ ${GT('dvD')}</small><p class="dvph">${p&&!p.z?esc(pTx(p)):'🌊 …'}</p>${tw?`<p class="dvtw ga" ${dl(2)}><span>🌊 ${GT('dvTw')}</span> <b>${esc(GC('drvt',tw))}</b></p>`:''}</div><div id="dvslot"></div><p class="err"></p><button class="pri wide" id="dvgo">${GT('dvOk')}</button></div>`,
  bind(){pdInit(s.gid+g.k);if(PD.full){$('#dvslot').replaceWith(PD.ph)}else $('#dvslot').replaceWith(PD.el);PD.fit();$('#dvgo').onclick=()=>{if(!pdSend())err(GT('dvNo0'))}}}}
 const first=!p0,ip=first&&g.ip&&g.ip[m]||[],off=(GV.dvo||0)%2*3,sh=ip.slice(off,off+3);
 return{html:`<div class="card dvcard">${first?`<h3>💬 ${GT('dvW')}</h3>`:`<div class="dvtask"><small>👀 ${GT('dvS')}</small>${p&&p.d?`<img class="dvim ga" src="${thumb(p.d)}" alt="">`:`<div class="dvtx dvlo">🌊 ${GT('dvLost')}</div>`}</div>`}
  <textarea data-d="${k}" rows="2" maxlength="140" placeholder="${esc(GT(first?'dvWp':'dvSp'))}"></textarea>
  ${sh.length?`<div class="gidea"><p class="gidh">💡 ${GT('dvI')} <button type="button" class="ghost dvre" id="dvre">🎲 ${GT('dvRe')}</button></p><div class="gidl">${sh.map((x,j)=>`<button type="button" class="gidc" data-dvi="${j}">${esc(pTx({i:x}))}</button>`).join('')}</div></div>`:''}
  <p class="err"></p><button class="pri wide" id="gsend">${GT('dvOk')}</button></div>`,
  bind(){const t=$(`[data-d="${k}"]`);$$('[data-dvi]').forEach(b=>b.onclick=()=>{t.value=drafts[k]=pTx({i:sh[+b.dataset.dvi]});t.dispatchEvent(new Event('input',{bubbles:true}));$$('[data-dvi]').forEach(x=>x.classList.toggle('sel',x==b))});
   const r=$('#dvre');if(r)r.onclick=()=>{GV.dvo=(GV.dvo||0)+1;render()};
   $('#gsend').onclick=()=>{const w=tidy(t.value);if(!w)return err(GT('dvW'));GV.ed=null;gs({w})}}}};
G.endView=s=>{const g=s.game;try{sync(s)}catch(e){}/* page rechargée : on redemande les dessins */if(!isHost&&!CA.nd&&g.al.some(A=>A.some(p=>p.t=='d'&&!p.d)))CA.nd=1,setTimeout(()=>send({t:'gneed'}),200);
 if(g.st=='p')g.al=g.al.map(A=>A.filter(p=>p.t!='x'));if(PB&&!PB.mod){PB.stop();PB=null}
 const d=topOf(g,'d'),w=topOf(g,'w'),H=h=>`<b class="dvh">❤️${h>1?h:''}</b>`;
 return `${d||w?`<h3 class="gh3">🏛️ ${GT('dvMus')}</h3>`:''}${d&&d.p.d?`<figure class="dvfr ga"><img src="${thumb(d.p.d)}" alt=""><figcaption><b>${GT('dvTop')}</b> · ${GT('dvBy',{n:B(d.p.by)})} ${H(d.h)}</figcaption></figure>`:''}${w?`<div class="dvtx sm ga" ${dl(3)}><span>${esc(pTx(w.p))}</span></div><p class="dvcap">${GT('dvBy',{n:B(w.p.by)})} ${H(w.h)}</p>`:''}
 <div class="dvals">${g.al.map((A,i)=>{const t=A.filter(p=>p.t=='w'&&!p.z),im=A.filter(p=>p.t=='d'&&p.d).slice(0,3);if(!A.length)return'';return `<div class="dval ga" ${dl(i+2)}><button type="button" class="dvalb" data-dvsee="${i}" aria-label="${esc(GT('dvSee'))}"><span class="dvstk">${im.map(p=>`<img src="${thumb(p.d)}" alt="">`).join('')}</span><span class="dvalt">${esc(pTx(t[0]))}</span></button><button type="button" class="ghost" data-dvkeep="${i}">📥 ${GT('dvKeep')}</button></div>`}).join('')}</div>`};

/* relecture + album en image (une seule image verticale, à partager) */
function dvSee(i){const A=st.game.al[i];document.getElementById('dvmod')?.remove();const w=document.createElement('div');w.id='dvmod';w.innerHTML=`<div class="card dvcard" role="dialog" aria-modal="true"><div class="dvhd"><h3>📖 ${GT('dvAl',{a:i+1,b:st.game.al.length})}</h3><button type="button" class="ghost" data-x aria-label="✕">✕</button></div></div>`;
 const P=player('see'+i+Date.now(),A,{});P.mod=1;w.firstChild.appendChild(P.el);P.hearts((st.game.ht||{})[i]||{});document.body.appendChild(w);
 const ky=e=>{if(e.key=='Escape')x()},x=()=>{P.stop();PB=null;w.remove();removeEventListener('keydown',ky)};addEventListener('keydown',ky);w.onclick=e=>{if(e.target==w||e.target.closest('[data-x]'))x()}}
function wrapT(x,t,W0){const zh=/[぀-鿿]/.test(t),W1=zh?[...t]:t.split(' '),L=[''];W1.forEach(w=>{const c=L[L.length-1],n=c?c+(zh?'':' ')+w:w;if(x.measureText(n).width>W0&&c)L.push(w);else L[L.length-1]=n});return L}
async function dvKeep(i){const A=st.game.al[i],W0=900,M=50,c=document.createElement('canvas'),x=c.getContext('2d'),F=(w,z)=>`${w} ${z}px Fredoka,Nunito,Rubik,sans-serif`,rtl=LANG=='he';try{await document.fonts.ready;await ICO.ready('🖍️🌊'+A.map(p=>p.t=='d'&&p.d||p.z?'':pTx(p)).join(' '))}catch(e){}
 let y=150;const R=A.map(p=>{const b=(p.by||'🌊')+(p.tw?'   🌊 '+GC('drvt',p.tw):'');if(p.t=='d'&&p.d){const r={p,b,y,h:600};y+=690;return r}x.font=F(600,38);const L=p.z?['🌊 '+GT('dvLost')]:wrapT(x,pTx(p),W0-2*M-80),r={p,b,y,h:L.length*50+60,L};y+=r.h+90;return r});
 c.width=W0;c.height=y+30;const gr=x.createLinearGradient(0,0,0,c.height);gr.addColorStop(0,'#17607a');gr.addColorStop(1,'#0b2c3f');x.fillStyle=gr;x.fillRect(0,0,W0,c.height);x.direction=rtl?'rtl':'ltr';x.textAlign='center';x.fillStyle='#fff';x.font=F(700,54);ICO.ct(x,'🖍️ '+GT('n_drv'),W0/2,92);
 for(const r of R){x.save();x.beginPath();x.roundRect(M,r.y,W0-2*M,r.h,26);if(r.L){x.fillStyle='#fffaf0';x.fill();x.fillStyle='#3b2a1b';x.font=F(600,38);r.L.forEach((l,k)=>ICO.ct(x,l,W0/2,r.y+68+k*50))}else{x.clip();const Q=ras();Q.clear();decAll(r.p.d).forEach(o=>Q.op(o));x.drawImage(Q.B,M,r.y,W0-2*M,r.h)}x.restore();x.fillStyle='#bfe6ee';x.font=F(500,25);ICO.ct(x,r.b,W0/2,r.y+r.h+40)}
 c.toBlob(async b=>{if(!b)return;const f=new File([b],'la-derive-'+(i+1)+'.png',{type:'image/png'});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[f]}))try{await navigator.share({files:[f]});return}catch(e){if(e&&e.name=='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},'image/png')}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-dvsee],[data-dvkeep]');if(!a||!st||!st.game||st.game.id!='drv')return;a.dataset.dvsee!=null?dvSee(+a.dataset.dvsee):dvKeep(+a.dataset.dvkeep)});

/* ---------- styles ---------- */
const CSS=document.createElement('style');CSS.textContent=`
.dvhd{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}.dvhd h3{margin:0}
.dvtask{text-align:center;margin-bottom:12px}.dvtask small{font-weight:700;opacity:.75;letter-spacing:.02em}
.dvph{font:600 clamp(19px,5.2vw,25px)/1.25 Fredoka,Nunito,Rubik,sans-serif;margin:4px 0 0;text-wrap:balance}
.dvtw{display:inline-flex;flex-wrap:wrap;justify-content:center;gap:2px 7px;margin:9px 0 0;padding:7px 14px;border-radius:16px;background:linear-gradient(100deg,#1c93ad,#2f62d9);color:#fff;box-shadow:0 4px 14px #1c93ad55}
.dvcv{display:block;width:100%;aspect-ratio:4/3;background:#fff;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.dvim{display:block;width:100%;max-width:440px;margin:8px auto 12px;border-radius:18px;box-shadow:0 8px 24px #0005}.dvwt .dvim{max-width:260px}
.dvre.dvre{font-size:13px;padding:4px 10px;margin-inline-start:6px}.gidc.sel{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc)}
.dvst{position:relative;border-radius:20px;overflow:hidden;aspect-ratio:4/3;background:linear-gradient(160deg,#1c7f99,#164a78);display:grid;place-items:center}
.dvst>*{animation:dvin .5s cubic-bezier(.2,1.3,.4,1) both}.dvst .dvcv{height:100%}
.dvtx{position:relative;margin:14px;padding:18px 22px;border-radius:24px;background:#fffaf0;color:#3b2a1b;font:600 clamp(19px,5.4vw,28px)/1.25 Fredoka,Nunito,Rubik,sans-serif;text-align:center;text-wrap:balance;overflow-wrap:anywhere;box-shadow:0 8px 24px #0004}
.dvtx::after{content:"";position:absolute;bottom:-10px;left:50%;width:22px;height:22px;background:inherit;transform:translateX(-50%) rotate(45deg);border-radius:4px}.dvtx span{position:relative;z-index:1}
.dvtx.sm{font-size:19px;display:inline-block;margin:10px auto 14px}.dvlo{opacity:.8;font-size:18px}.dvlo::after{display:none}
.dvcap{text-align:center;margin:10px 0;min-height:24px;font-weight:600}.dvtwp{display:block;margin-top:5px;font-size:14px;font-weight:500;color:#1c93ad}[data-theme=dark] .dvtwp{color:#7fdcf0}
.dvfs{display:flex;gap:8px;overflow-x:auto;padding:8px 4px 10px;scrollbar-width:none;justify-content:safe center}
.dvfs::-webkit-scrollbar{display:none}
.dvfi.dvfi{position:relative;flex:0 0 74px;width:74px;height:56px;padding:0;border-radius:12px;display:grid;place-items:center;font-size:20px;overflow:visible;box-shadow:none}
.dvfi.off{border:2px dashed #8fb8c4a0;opacity:.45}.dvfi img{width:100%;height:100%;object-fit:cover;border-radius:10px}.dvfi span{font:600 9px/1.15 Nunito,Rubik,sans-serif;padding:4px;max-height:50px;overflow:hidden}
.dvfi.on{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc)}.dvfi.nw{animation:dvin .45s cubic-bezier(.2,1.5,.4,1) both}
.dvh{font-size:13px;white-space:nowrap}.dvfi .dvh{position:absolute;top:-9px;inset-inline-end:-6px;background:#fff;color:#c2274b;border-radius:99px;padding:1px 5px;font-size:11px;box-shadow:0 2px 6px #0004;animation:dvin .35s cubic-bezier(.2,1.8,.4,1) both}
.dvlike.dvlike{position:absolute;bottom:12px;inset-inline-end:12px;width:58px;height:58px;padding:0;border-radius:50%;font-size:27px;background:#fffaf0;border-color:#ead6ae;filter:grayscale(1);opacity:.92;transition:transform .25s cubic-bezier(.2,2,.4,1),filter .2s}.dvlike.on{filter:none;transform:scale(1.14)!important;box-shadow:0 0 0 4px #ff6b8a66,0 6px 20px #ff3b6b55}
.dvft{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;margin:6px 0 4px;animation:dvin .6s cubic-bezier(.2,1.3,.4,1) both}.dvft p{margin:0;padding:12px;border-radius:16px;background:#1c93ad1f;text-align:center;font-weight:700;overflow-wrap:anywhere}.dvft small{display:block;opacity:.7;font-weight:600}.dvft i{font-style:normal;font-size:24px}
.dvhh{text-align:center}.dvfr{margin:10px auto 16px;max-width:400px;padding:12px 12px 10px;background:linear-gradient(145deg,#f4cf6b,#b8862b);border-radius:10px;box-shadow:0 14px 34px #0006;text-align:center;color:#3b2a1b}.dvfr img{display:block;width:100%;border-radius:4px}.dvfr figcaption{margin-top:8px;background:#fffaf0;border-radius:8px;padding:5px}
.g-drv .card:has(.dvals){text-align:center}.dvals{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin-top:16px}.dval{display:grid;gap:6px}.dvalb{display:grid;gap:8px;padding:12px}.dvstk{display:flex;justify-content:center;height:78px}.dvstk img{height:72px;border-radius:8px;border:3px solid #fff;box-shadow:0 4px 10px #0004;margin:0 -16px;transition:transform .25s}.dvstk img:nth-child(1){transform:rotate(-8deg)}.dvstk img:nth-child(3){transform:rotate(8deg)}
@media(hover:hover){.dvalb:hover img:nth-child(1){transform:translateX(-12px) rotate(-12deg)}.dvalb:hover img:nth-child(3){transform:translateX(12px) rotate(12deg)}}.dvalt{font-size:14px}
#dvmod{position:fixed;inset:0;z-index:900;display:grid;place-items:center;padding:14px;background:#04161fc9;overflow:auto;animation:dvf .2s}#dvmod .card{width:min(560px,100%);margin:0}
.dvtb{display:inline-block;background:#fffaf0;color:#3b2a1b;font-style:normal;font-size:24px;padding:8px 14px;border-radius:18px;white-space:nowrap}.dvts{width:120px}.dvtc{display:grid;place-items:center;width:56px;height:46px;border-radius:12px;background:#fffaf0;font-style:normal;font-size:24px}
.dvtp{stroke-dasharray:1;animation:dvdraw 1s .6s both}.dvtp.b{animation-delay:1.3s}.dvtp.c{animation-delay:1.7s}
@keyframes dvdraw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}@keyframes dvf{from{opacity:0}}@keyframes dvin{from{opacity:0;transform:scale(.8) translateY(14px)}}
@media(prefers-reduced-motion:reduce){.dvst>*,.dvfi.nw,.dvft,.dvtp{animation:none!important}}`;document.head.appendChild(CSS);
})();
