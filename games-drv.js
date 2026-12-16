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
/* ---------- dessin : format compact ---------- */
/* « fond;trait;trait… » — fond = lettre de palette ; trait = couleur (lettre, z = gomme) + taille (0-3) + points de 4
   caractères (x, y sur 4096, base 64). Rejouable à toute taille, ~1 à 6 Ko par dessin. */
const PAL={a:'#2b2233',b:'#ffffff',c:'#9aa5b1',d:'#e23c3c',e:'#ff8a3d',f:'#ffd23f',g:'#9bd94b',h:'#1f9d61',i:'#35c3e8',j:'#2f62d9',k:'#8b5cf6',l:'#f472b6',m:'#8a5a34',n:'#ffd9bd'};
const SZ=[5,13,30,70],A64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-',DMAX=16000,DW=800,DH=600;
const DRE=/^[a-n](;[a-nz][0-3]([\w-]{4})+)*$/;
const e2=v=>{v=Math.max(0,Math.min(4095,Math.round(v*4095)));return A64[v>>6]+A64[v&63]},d2=(s,i)=>(A64.indexOf(s[i])*64+A64.indexOf(s[i+1]))/4095;
const okD=d=>typeof d=='string'&&d.length<=DMAX&&DRE.test(d);
const parse=d=>{const p=d.split(';');return{bg:p[0],st:p.slice(1).map(t=>{const P=[];for(let i=2;i+3<t.length;i+=4)P.push(d2(t,i),d2(t,i+2));return{c:t[0],w:SZ[+t[1]],P}})}};
function stroke(x,s,W0,H0,n){const P=s.P,N=Math.min(P.length/2,n==null?1e9:n);if(N<1)return;const k=W0/1000;
 x.globalCompositeOperation=s.c=='z'?'destination-out':'source-over';x.strokeStyle=x.fillStyle=s.c=='z'?'#000':PAL[s.c];x.lineWidth=s.w*k;x.lineCap=x.lineJoin='round';
 if(N==1){x.beginPath();x.arc(P[0]*W0,P[1]*H0,s.w*k/2,0,7);x.fill();return}
 x.beginPath();x.moveTo(P[0]*W0,P[1]*H0);for(let i=1;i<N-1;i++){const a=P[2*i]*W0,b=P[2*i+1]*H0;x.quadraticCurveTo(a,b,(a+P[2*i+2]*W0)/2,(b+P[2*i+3]*H0)/2)}
 x.lineTo(P[2*N-2]*W0,P[2*N-1]*H0);x.stroke()}
/* f : avancement 0-1 (rejeu trait par trait) */
let LY=null;
function paint(cv,d,f){const x=cv.getContext('2d'),w=cv.width,h=cv.height,o=typeof d=='string'?parse(d):d;LY=LY||document.createElement('canvas');if(LY.width!=w||LY.height!=h){LY.width=w;LY.height=h}
 const l=LY.getContext('2d');l.globalCompositeOperation='source-over';l.clearRect(0,0,w,h);let left=f==null?1e9:Math.ceil(f*o.st.reduce((a,s)=>a+s.P.length/2,0));
 for(const s of o.st){if(left<=0)break;stroke(l,s,w,h,left);left-=s.P.length/2}
 x.globalCompositeOperation='source-over';x.fillStyle=PAL[o.bg]||'#fff';x.fillRect(0,0,w,h);x.drawImage(LY,0,0)}
const TH=new Map();
const thumb=d=>{let u=TH.get(d);if(!u){const c=document.createElement('canvas');c.width=400;c.height=300;paint(c,d);u=c.toDataURL('image/webp',.85);TH.set(d,u);if(TH.size>90)TH.delete(TH.keys().next().value)}return u};

/* ---------- règles (hôte) ---------- */
const DV={TW:38,TD:95,RX:13};
const steps=()=>7;/* pages par album : 4 phrases, 3 dessins ; on finit toujours sur une phrase (la chute) */
const RM=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){return false}};
const seatOf=(g,n)=>g.seat.indexOf(n),albOf=(g,n)=>{const p=seatOf(g,n),L=g.seat.length;return p<0?-1:((p-g.off[g.r])%L+L)%L},whoAt=(g,i)=>g.seat[(i+g.off[g.r])%g.seat.length];
const prevP=(g,i)=>{for(let j=g.r-1;j>=0;j--){const p=g.al[i][j];if(p&&p.t!='x')return p}return null};
const taskOf=(g,i)=>{const p=prevP(g,i);return p&&p.t=='w'?'d':'w'};
const pTx=p=>p?p.i?GC('drvs',p.i[0])+((typeof LANG!='undefined'&&LANG=='zh')?'':' ')+GC('drva',p.i[1]):p.x||'':'';
const dur=A=>A.reduce((a,p)=>a+(p.t=='d'?5:p.t=='w'?3.2:0),0);
GAMES.drv={icon:'🖍️',min:2,max:8,dur:12,tags:['fun'],tone:true,
 init(s){const g=s.game,n=s.order.length;g.seat=shuf([...s.order]);g.S=steps(n);g.n=g.S;g.al=g.seat.map(()=>[]);
  /* décalages : à chaque étape l'album change de main, et jamais deux fois de suite depuis la même place */
  g.off=[0];while(g.off.length<g.S){const b=shuf([...Array(n).keys()]);if(b[0]==g.off[g.off.length-1])b.push(b.shift());g.off.push(...b)}g.off.length=g.S;
  const T=gPool({tone:0},'drvt',g.S*n);g.tp=T;const A=gPool(s,'drva',n*6),B=[];while(B.length<n*6)B.push(...gPool({tone:0},'drvs',Math.min(36,n*6)));
  g.ip={};g.seat.forEach((x,i)=>g.ip[x]=[0,1,2,3,4,5].map(j=>[B[i*6+j],A[i*6+j]]));this.go(s)},
 go(s){const g=s.game;g.tw={};let w=0;g.al.forEach((A,i)=>{if(!s.order.includes(whoAt(g,i)))return;if(taskOf(g,i)=='d'){w=1;if((g.seat.length==2||A.some(p=>p&&p.t=='d'))&&g.tp.length)g.tw[i]=g.tp.pop()}});
  gWait(g,w?DV.TD:g.r?DV.TW:50,'p')},
 act(s,from,a){const g=s.game,ok=x=>x&&x.t=='d'?okD(x.d):!!x&&x.t=='w'&&typeof x.x=='string';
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
 hide(g,n){const stub=p=>p.t=='x'?p:{t:p.t,by:g.st=='r'?p.by:null,z:1};
  if(g.st=='r')return{...g,al:g.al.map((A,i)=>i==g.ai?A:A.map(stub))};
  const i=albOf(g,n),inp=i>=0?prevP(g,i):null;return{...g,ip:g.ip?{[n]:g.ip[n]}:{},tp:g.tp,tw:i>=0&&g.tw[i]?{[i]:g.tw[i]}:{},
   al:g.al.map((A,k)=>A.map((p,j)=>k==i&&(p===inp||j==g.r)?(p===inp?{...p,tw:undefined,by:null}:p):stub(p)))}},
 fin(s){const g=s.game;return{pts:g.sc}},
 log(s){const t=topOf(s.game,'d');return t&&t.p.by?[{k:'drvH',n:[t.p.by]}]:[]},
 tut:[
  {k:'tu_dv1',s:()=>TU.e(60,70,TU.av(0),0,'p')+TU.e(185,62,'<i class="dvtb">🐧 💃🏻 🍕 ?!</i>',.5,'p')+TU.e(185,122,'💡',1.4,'p')},
  {k:'tu_dv2',s:()=>TU.e(45,80,TU.av(1),0,'p')+TU.e(160,84,`<svg class="dvts" viewBox="0 0 120 90"><rect width="120" height="90" rx="8" fill="#fff"/><path d="M40 70c-8-40 2-56 18-56s26 16 18 56z" fill="none" stroke="#2b2233" stroke-width="5" pathLength="1" class="dvtp"/><path d="M76 40l22-12M40 42L20 30" stroke="#2b2233" stroke-width="5" stroke-linecap="round" pathLength="1" class="dvtp b"/><path d="M52 34l8 6 8-6" stroke="#ff8a3d" stroke-width="5" fill="none" pathLength="1" class="dvtp c"/></svg>`,.2,'p')+TU.mv(285,10,252,60,'🌊',2.2,'p')+TU.e(252,104,TU.cd('🎩','ok'),2.8,'p')},
  {k:'tu_dv3',s:()=>TU.e(50,50,TU.av(2),0,'p')+TU.e(180,50,'<i class="dvtb">🐧🎩 …🤔</i>',.6,'p')+TU.e(250,130,TU.av(3),1.5,'p')+TU.mv(180,60,130,132,'🖍️',1.9,'p')},
  {k:'tu_dv4',s:()=>[0,1,2,3].map(i=>TU.e(48+i*68,74,`<i class="dvtc">${['💬','🖼️','💬','🖼️'][i]}</i>`,.3+i*.55,'p')).join('')+TU.e(252,124,'❤️',2.8,'p')+TU.e(252,150,TU.pt('+1'),3.2,'p')}]};
/* page la plus aimée d'un type (t) : {p,i,j,h} ; égalité = la première de la soirée */
function topOf(g,t){let b=null;(g.al||[]).forEach((A,i)=>{const H=Object.values((g.ht||{})[i]||{});A.forEach((p,j)=>{if(p.t!=t||!p.by)return;const h=H.filter(x=>x===j).length;if(h&&(!b||h>b.h))b={p,i,j,h}})});return b}
/* ---------- joueur : mémoire des pages (reprise après changement d'hôte) ---------- */
const CA={gid:null,m:{},ep:null};
function sync(s){const g=s.game;if(CA.gid!==s.gid){CA.gid=s.gid;CA.m={};CA.ep=s.epoch}
 g.al.forEach((A,i)=>A.forEach((p,j)=>{const k=i+':'+j;if(g.st!='p')return;if(p.t!='x'&&!p.z)CA.m[k]=p}));
 if(g.st=='p'&&CA.ep!==s.epoch){CA.ep=s.epoch;const L=Object.entries(CA.m).map(([k,p])=>[...k.split(':').map(Number),p.t=='d'?{t:'d',d:p.d}:{t:'w',x:pTx(p)}]);if(L.length)setTimeout(()=>{try{gs({sy:L})}catch(e){}},300)}}
const mem=(i,j,p)=>p&&p.z?CA.m[i+':'+j]||p:p;

/* ---------- 🖍️ la table à dessin : un élément persistant, jamais recréé pendant qu'on dessine ---------- */
const PD={key:null,st:[],re:[],bg:'b',c:'a',w:1,cur:null,el:null};
const pdStr=()=>PD.bg+PD.st.map(s=>';'+s).join(''),SK='terra:dvd';
const pdSave=()=>{try{sessionStorage.setItem(SK,JSON.stringify({k:PD.key,d:pdStr()}))}catch(e){}};
function pdInit(key){if(PD.key===key&&PD.el)return;PD.key=key;PD.st=[];PD.re=[];PD.bg='b';PD.cur=null;if(PD.c=='z')PD.c='a';
 try{const o=JSON.parse(sessionStorage.getItem(SK)||'null');if(o&&o.k===key&&okD(o.d)){const p=o.d.split(';');PD.bg=p[0];PD.st=p.slice(1)}}catch(e){}
 const el=PD.el=document.createElement('div');el.className='dvpad';
 el.innerHTML=`<div class="dvcw"><canvas width="${DW}" height="${DH}" class="dvcv"></canvas><i class="dvcur" aria-hidden="true"></i></div>
  <div class="dvtl"><div class="dvpal" role="group">${Object.keys(PAL).map(k=>`<button type="button" class="dvsw" data-c="${k}" style="--c:${PAL[k]}" aria-label="${PAL[k]}"></button>`).join('')}</div>
  <div class="dvrow"><div class="dvszs">${SZ.map((z,i)=>`<button type="button" class="dvz" data-w="${i}" aria-label="${i+1}"><i style="--z:${[5,9,15,22][i]}px"></i></button>`).join('')}</div>
  <div class="dvops"><button type="button" data-o="e" title="${esc(GT('dvE'))}" aria-label="${esc(GT('dvE'))}">🧽</button><button type="button" data-o="b" title="${esc(GT('dvBg'))}" aria-label="${esc(GT('dvBg'))}">🪣</button><button type="button" data-o="u" title="${esc(GT('dvU'))}" aria-label="${esc(GT('dvU'))}">↩</button><button type="button" data-o="r" title="${esc(GT('dvR'))}" aria-label="${esc(GT('dvR'))}">↪</button><button type="button" data-o="c" title="${esc(GT('dvC'))}" aria-label="${esc(GT('dvC'))}">🗑️</button></div></div></div>`;
 const cv=el.querySelector('canvas'),x=cv.getContext('2d'),cu=el.querySelector('.dvcur');
 const all=()=>paint(cv,pdStr()),ui=()=>{el.querySelectorAll('.dvsw').forEach(b=>b.classList.toggle('on',b.dataset.c==PD.c));el.querySelectorAll('.dvz').forEach(b=>b.classList.toggle('on',+b.dataset.w==PD.w));
  const q=o=>el.querySelector(`[data-o="${o}"]`);q('e').classList.toggle('on',PD.c=='z');q('u').disabled=!PD.st.length;q('r').disabled=!PD.re.length;q('c').disabled=!PD.st.length&&PD.bg=='b';cu.style.setProperty('--c',PD.c=='z'?'#fff':PAL[PD.c])};
 const len=()=>PD.st.reduce((a,s)=>a+s.length+1,1);
 const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
 const mv=e=>{const r=cv.getBoundingClientRect();cu.style.transform=`translate(${e.clientX-r.left}px,${e.clientY-r.top}px) translate(-50%,-50%)`;cu.style.setProperty('--s',Math.max(6,SZ[PD.w]*r.width/1000)+'px')};
 /* trait en cours : dessiné par petits segments lissés (rapide), puis redessiné propre au lever */
 const seg=()=>{const c=PD.cur,P=c.P,n=P.length/2;if(c.c=='z'){paint(cv,{bg:PD.bg,st:[...PD.pr,c]});return}
  const W=cv.width,H=cv.height;x.strokeStyle=x.fillStyle=PAL[c.c];x.lineWidth=c.w*W/1000;x.lineCap=x.lineJoin='round';x.beginPath();
  if(n==1){x.arc(P[0]*W,P[1]*H,c.w*W/2000,0,7);x.fill();return}
  const X=i=>P[2*i]*W,Y=i=>P[2*i+1]*H;if(n==2){x.moveTo(X(0),Y(0));x.lineTo((X(0)+X(1))/2,(Y(0)+Y(1))/2)}else{x.moveTo((X(n-3)+X(n-2))/2,(Y(n-3)+Y(n-2))/2);x.quadraticCurveTo(X(n-2),Y(n-2),(X(n-2)+X(n-1))/2,(Y(n-2)+Y(n-1))/2)}x.stroke()};
 const add=([a,b])=>{const c=PD.cur,P=c.P,n=P.length;if(n&&Math.hypot(a-P[n-2],(b-P[n-1])*.75)<.0035)return;if(len()+n*2+8>DMAX)return;P.push(Math.max(0,Math.min(1,a)),Math.max(0,Math.min(1,b)));seg()};
 const move=e=>{if(!PD.cur||e.pointerId!==PD.cur.id)return;e.preventDefault();mv(e);const L=e.getCoalescedEvents?e.getCoalescedEvents():[];(L.length?L:[e]).forEach(q=>add(at(q)))};
 const up=e=>{const c=PD.cur;if(!c||e.pointerId!==c.id)return;PD.cur=null;removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
  let t=c.c+SZ.indexOf(c.w);for(let i=0;i<c.P.length;i+=2)t+=e2(c.P[i])+e2(c.P[i+1]);PD.st.push(t);PD.re=[];all();ui();pdSave();el.classList.remove('dr')};
 cv.addEventListener('pointerdown',e=>{if(e.button>0||PD.cur||len()>DMAX-40)return;e.preventDefault();PD.cur={id:e.pointerId,c:PD.c,w:SZ[PD.w],P:[]};PD.pr=parse(pdStr()).st;el.classList.add('dr');mv(e);add(at(e));
  addEventListener('pointermove',move,{passive:false});addEventListener('pointerup',up);addEventListener('pointercancel',up)});
 cv.addEventListener('pointermove',e=>{if(e.pointerType=='mouse')mv(e)});cv.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||PD.cur)return;const d=b.dataset;
  if(d.c)PD.c=d.c;else if(d.w)PD.w=+d.w;
  else if(d.o=='e')PD.c=PD.c=='z'?'a':'z';
  else if(d.o=='b')PD.bg=PD.c=='z'?'b':PD.c;
  else if(d.o=='u'&&PD.st.length)PD.re.push(PD.st.pop());
  else if(d.o=='r'&&PD.re.length)PD.st.push(PD.re.pop());
  else if(d.o=='c'){PD.re=PD.st.reverse();PD.st=[];PD.bg='b'}
  if(d.o&&d.o!='e'){all();pdSave()}ui()});
 all();ui()}
const pdSend=()=>{if(!PD.st.length&&PD.bg=='b')return false;GV.ed=null;gs({d:pdStr()});return true};
/* ⏳ fin du temps : le dessin part tel quel */
setInterval(()=>{try{if(!st||st.phase!='game'||!st.game||st.game.id!='drv'||st.game.st!='p')return;const g=st.game,k=st.gid+g.k;if(PD.as===k||PD.key!==k||!PD.el||!PD.el.isConnected)return;const r=gRem(st);if(g.dl>0&&r>0&&r<1.5){PD.as=k;pdSend()}}catch(e){}},250);

/* ---------- 🎞️ le lecteur d'album (dévoilement et relecture) ---------- */
let PB=null;
const plink=i=>{try{ftone([[[523,587,659,784,880,988,1047,1175][i%8],0,.22],[[659,784,880,988,1047,1175,1319,1397][i%8],.07,.3]],.04)}catch(e){}};
function player(key,A,o){if(PB&&PB.key===key)return PB;if(PB)PB.stop();
 const el=document.createElement('div');el.className='dvpl';el.innerHTML=`<div class="dvst" aria-live="polite"></div><p class="dvcap"></p><div class="dvfs"></div><div class="dvend"></div>`;
 const $s=el.querySelector('.dvst'),$c=el.querySelector('.dvcap'),$f=el.querySelector('.dvfs'),$e=el.querySelector('.dvend');let t=0,raf=0,cur=-1,mx=-1,dead=false;
 const P={key,el,A,H:{},done:false};
 const by=p=>p.by?GT('dvBy',{n:(typeof B=='function'?B(p.by):esc(p.by))}):GT('dvAuto');
 const cap=p=>by(p)+(p.tw?` <span class="dvtwp">🌊 ${GT('dvSea')} : <b>${esc(GC('drvt',p.tw))}</b></span>`:'');
 const thumbs=()=>{$f.innerHTML=A.map((p,j)=>j>mx?`<span class="dvfi off">${p.t=='d'?'🖼️':'💬'}</span>`:`<button type="button" class="dvfi ${j==cur?'on':''} ${j==P.nw?'nw':''}" data-dvj="${j}">${p.z?'🌊':p.t=='d'?`<img src="${thumb(p.d)}" alt="">`:`<span>${esc(pTx(p))}</span>`}${P.cnt(j)?`<b class="dvh">❤️${P.cnt(j)>1?P.cnt(j):''}</b>`:''}</button>`).join('')};
 P.cnt=j=>Object.values(P.H||{}).filter(x=>x===j).length;
 const show=(j,play)=>{cur=j;const p=A[j];cancelAnimationFrame(raf);P.nw=play?j:-1;
  const mine=o.heart&&P.done&&p.by&&p.by!=meN();
  $s.innerHTML=p.z?`<div class="dvtx dvlo">🌊 ${GT('dvLost')}</div>`:p.t=='w'?`<div class="dvtx"><span>${esc(pTx(p))}</span></div>`:`<canvas class="dvcv" width="${DW}" height="${DH}"></canvas>`;
  if(mine)$s.insertAdjacentHTML('beforeend',`<button type="button" class="dvlike ${P.H[meN()]===j?'on':''}" data-dvl="${j}" aria-label="❤️">❤️</button>`);
  $c.innerHTML=cap(p);
  if(p.t=='d'&&!p.z){const c=$s.querySelector('canvas'),d=parse(p.d);if(play&&!RM()){const t0=performance.now(),D=3200;const f=n=>{if(dead)return;const q=Math.min(1,(n-t0)/D);paint(c,d,1-(1-q)*(1-q)*(1-q*.4));if(q<1)raf=requestAnimationFrame(f)};paint(c,d,0);raf=requestAnimationFrame(f)}else paint(c,d)}
  thumbs();if(play){plink(j);const b=$f.querySelector('.on');b&&$f.scrollTo({left:b.offsetLeft-$f.clientWidth/2+b.clientWidth/2,behavior:'smooth'})}};
 const fin=()=>{P.done=true;mx=A.length-1;const w=A.filter(p=>p.t=='w'&&!p.z),a=w[0],b=w[w.length-1];
  $e.innerHTML=(a&&b&&a!==b?`<div class="dvft"><p><small>${GT('dvFrom')}</small>${esc(pTx(a))}</p><i aria-hidden="true">🌊</i><p><small>${GT('dvTo')}</small>${esc(pTx(b))}</p></div>`:'')+(o.heart?`<p class="gsub dvhh">${GT('dvH')}</p>`:'')};
 const step=j=>{if(dead)return;if(j>=A.length){fin();show(best(),false);return}mx=j;show(j,true);t=setTimeout(()=>step(j+1),A[j].t=='d'&&!A[j].z?5000:3200)};
 /* à la fin, on s'arrête sur une page qu'on peut aimer */
 const best=()=>{if(o.heart)for(let j=A.length-1;j>=0;j--)if(A[j].t=='d'&&A[j].by&&A[j].by!=meN())return j;return A.length-1};
 P.skip=()=>{clearTimeout(t);fin();show(best(),false)};P.stop=()=>{dead=true;clearTimeout(t);cancelAnimationFrame(raf)};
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
 const p0=prevP(g,i),p=p0?mem(i,g.al[i].indexOf(p0),p0):null,k='gdvw'+g.r;
 if(taskOf(g,i)=='d'){const tw=g.tw[i];return{html:`<div class="card dvcard"><div class="dvtask"><small>🖍️ ${GT('dvD')}</small><p class="dvph">${p&&!p.z?esc(pTx(p)):'🌊 …'}</p>${tw?`<p class="dvtw ga" ${dl(2)}><span>🌊 ${GT('dvTw')}</span> <b>${esc(GC('drvt',tw))}</b></p>`:''}</div><div id="dvslot"></div><p class="err"></p><button class="pri wide" id="dvgo">${GT('dvOk')}</button></div>`,
  bind(){pdInit(s.gid+g.k);$('#dvslot').replaceWith(PD.el);$('#dvgo').onclick=()=>{if(!pdSend())err(GT('dvNo0'))}}}}
 const first=!p0,ip=first&&g.ip&&g.ip[m]||[],off=(GV.dvo||0)%2*3,sh=ip.slice(off,off+3);
 return{html:`<div class="card dvcard">${first?`<h3>💬 ${GT('dvW')}</h3>`:`<div class="dvtask"><small>👀 ${GT('dvS')}</small>${p&&p.d?`<img class="dvim ga" src="${thumb(p.d)}" alt="">`:`<div class="dvtx dvlo">🌊 ${GT('dvLost')}</div>`}</div>`}
  <textarea data-d="${k}" rows="2" maxlength="140" placeholder="${esc(GT(first?'dvWp':'dvSp'))}"></textarea>
  ${sh.length?`<div class="gidea"><p class="gidh">💡 ${GT('dvI')} <button type="button" class="ghost dvre" id="dvre">🎲 ${GT('dvRe')}</button></p><div class="gidl">${sh.map((x,j)=>`<button type="button" class="gidc" data-dvi="${j}">${esc(pTx({i:x}))}</button>`).join('')}</div></div>`:''}
  <p class="err"></p><button class="pri wide" id="gsend">${GT('dvOk')}</button></div>`,
  bind(){const t=$(`[data-d="${k}"]`);$$('[data-dvi]').forEach(b=>b.onclick=()=>{t.value=drafts[k]=pTx({i:sh[+b.dataset.dvi]});t.dispatchEvent(new Event('input',{bubbles:true}));$$('[data-dvi]').forEach(x=>x.classList.toggle('sel',x==b))});
   const r=$('#dvre');if(r)r.onclick=()=>{GV.dvo=(GV.dvo||0)+1;render()};
   $('#gsend').onclick=()=>{const w=tidy(t.value);if(!w)return err(GT('dvW'));GV.ed=null;gs({w})}}}};
G.endView=s=>{const g=s.game;if(g.st=='p')g.al=g.al.map(A=>A.filter(p=>p.t!='x'));if(PB&&!PB.mod){PB.stop();PB=null}
 const d=topOf(g,'d'),w=topOf(g,'w'),H=h=>`<b class="dvh">❤️${h>1?h:''}</b>`;
 return `${d||w?`<h3 class="gh3">🏛️ ${GT('dvMus')}</h3>`:''}${d&&d.p.d?`<figure class="dvfr ga"><img src="${thumb(d.p.d)}" alt=""><figcaption><b>${GT('dvTop')}</b> · ${GT('dvBy',{n:B(d.p.by)})} ${H(d.h)}</figcaption></figure>`:''}${w?`<div class="dvtx sm ga" ${dl(3)}><span>${esc(pTx(w.p))}</span></div><p class="dvcap">${GT('dvBy',{n:B(w.p.by)})} ${H(w.h)}</p>`:''}
 <div class="dvals">${g.al.map((A,i)=>{const t=A.filter(p=>p.t=='w'&&!p.z),im=A.filter(p=>p.t=='d'&&p.d).slice(0,3);if(!A.length)return'';return `<div class="dval ga" ${dl(i+2)}><button type="button" class="dvalb" data-dvsee="${i}" aria-label="${esc(GT('dvSee'))}"><span class="dvstk">${im.map(p=>`<img src="${thumb(p.d)}" alt="">`).join('')}</span><span class="dvalt">${esc(pTx(t[0]))}</span></button><button type="button" class="ghost" data-dvkeep="${i}">📥 ${GT('dvKeep')}</button></div>`}).join('')}</div>`};

/* relecture + album en image (une seule image verticale, à partager) */
function dvSee(i){const A=st.game.al[i];document.getElementById('dvmod')?.remove();const w=document.createElement('div');w.id='dvmod';w.innerHTML=`<div class="card dvcard" role="dialog" aria-modal="true"><div class="dvhd"><h3>📖 ${GT('dvAl',{a:i+1,b:st.game.al.length})}</h3><button type="button" class="ghost" data-x aria-label="✕">✕</button></div></div>`;
 const P=player('see'+i+Date.now(),A,{});P.mod=1;w.firstChild.appendChild(P.el);P.hearts((st.game.ht||{})[i]||{});document.body.appendChild(w);
 const ky=e=>{if(e.key=='Escape')x()},x=()=>{P.stop();PB=null;w.remove();removeEventListener('keydown',ky)};addEventListener('keydown',ky);w.onclick=e=>{if(e.target==w||e.target.closest('[data-x]'))x()}}
function wrapT(x,t,W0){const zh=/[぀-鿿]/.test(t),W1=zh?[...t]:t.split(' '),L=[''];W1.forEach(w=>{const c=L[L.length-1],n=c?c+(zh?'':' ')+w:w;if(x.measureText(n).width>W0&&c)L.push(w);else L[L.length-1]=n});return L}
async function dvKeep(i){const A=st.game.al[i],W0=900,M=50,c=document.createElement('canvas'),x=c.getContext('2d'),F=(w,z)=>`${w} ${z}px Fredoka,Nunito,sans-serif`,rtl=LANG=='he';try{await document.fonts.ready}catch(e){}
 let y=150;const R=A.map(p=>{const b=(p.by||'🌊')+(p.tw?'   🌊 '+GC('drvt',p.tw):'');if(p.t=='d'&&p.d){const r={p,b,y,h:600};y+=690;return r}x.font=F(600,38);const L=p.z?['🌊 '+GT('dvLost')]:wrapT(x,pTx(p),W0-2*M-80),r={p,b,y,h:L.length*50+60,L};y+=r.h+90;return r});
 c.width=W0;c.height=y+30;const gr=x.createLinearGradient(0,0,0,c.height);gr.addColorStop(0,'#17607a');gr.addColorStop(1,'#0b2c3f');x.fillStyle=gr;x.fillRect(0,0,W0,c.height);x.direction=rtl?'rtl':'ltr';x.textAlign='center';x.fillStyle='#fff';x.font=F(700,54);x.fillText('🖍️ '+GT('n_drv'),W0/2,92);
 for(const r of R){x.save();x.beginPath();x.roundRect(M,r.y,W0-2*M,r.h,26);if(r.L){x.fillStyle='#fffaf0';x.fill();x.fillStyle='#3b2a1b';x.font=F(600,38);r.L.forEach((l,k)=>x.fillText(l,W0/2,r.y+68+k*50))}else{x.clip();const k=document.createElement('canvas');k.width=DW;k.height=DH;paint(k,r.p.d);x.drawImage(k,M,r.y,W0-2*M,r.h)}x.restore();x.fillStyle='#bfe6ee';x.font=F(500,25);x.fillText(r.b,W0/2,r.y+r.h+40)}
 c.toBlob(async b=>{if(!b)return;const f=new File([b],'la-derive-'+(i+1)+'.png',{type:'image/png'});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[f]}))try{await navigator.share({files:[f]});return}catch(e){if(e&&e.name=='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},'image/png')}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-dvsee],[data-dvkeep]');if(!a||!st||!st.game||st.game.id!='drv')return;a.dataset.dvsee!=null?dvSee(+a.dataset.dvsee):dvKeep(+a.dataset.dvkeep)});

/* ---------- styles ---------- */
const CSS=document.createElement('style');CSS.textContent=`
.dvhd{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}.dvhd h3{margin:0}
.dvtask{text-align:center;margin-bottom:12px}.dvtask small{font-weight:700;opacity:.75;letter-spacing:.02em}
.dvph{font:600 clamp(19px,5.2vw,25px)/1.25 Fredoka,Nunito,sans-serif;margin:4px 0 0;text-wrap:balance}
.dvtw{display:inline-flex;flex-wrap:wrap;justify-content:center;gap:2px 7px;margin:9px 0 0;padding:7px 14px;border-radius:16px;background:linear-gradient(100deg,#1c93ad,#2f62d9);color:#fff;box-shadow:0 4px 14px #1c93ad55}
.dvcw{position:relative;border-radius:18px;overflow:hidden;box-shadow:0 0 0 3px #ffffff30,0 10px 26px #0006;touch-action:none}
.dvcv{display:block;width:100%;aspect-ratio:4/3;background:#fff;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.dvpad .dvcv{cursor:crosshair}.dvcur{position:absolute;left:0;top:0;width:var(--s,10px);height:var(--s,10px);border-radius:50%;border:2px solid #0007;outline:1px solid #fff9;background:var(--c);opacity:0;pointer-events:none;transition:opacity .15s}
@media(hover:hover){.dvcw:hover .dvcur{opacity:.55}.dvpad.dr .dvcur{opacity:0}}
.dvtl{display:grid;gap:10px;margin:12px 0 4px}.dvpal{display:grid;grid-template-columns:repeat(7,1fr);gap:7px;justify-items:center}
.dvsw.dvsw{width:100%;max-width:46px;height:34px;min-width:0;padding:0;border-radius:12px;background:var(--c);border:2px solid #0000002e;box-shadow:inset 0 2px 0 #ffffff55;transition:transform .18s cubic-bezier(.3,1.6,.5,1),box-shadow .18s}
.dvsw.on{transform:scale(1.13)!important;box-shadow:0 0 0 2px var(--paper),0 0 0 5px var(--acc),inset 0 2px 0 #ffffff55}
.dvrow{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between}.dvszs,.dvops{display:flex;gap:6px}
.dvz.dvz,.dvops button{width:40px;height:40px;min-width:0;padding:0;display:grid;place-items:center;border-radius:13px;font-size:18px}.dvz i{width:var(--z);height:var(--z);border-radius:50%;background:currentColor}
.dvz.on,.dvops .on{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc)}
@media(max-width:400px){.dvz.dvz,.dvops button{width:33px;height:38px;border-radius:11px;font-size:16px}.dvszs,.dvops{gap:4px}}
.dvim{display:block;width:100%;max-width:440px;margin:8px auto 12px;border-radius:18px;box-shadow:0 8px 24px #0005}.dvwt .dvim{max-width:260px}
.dvre.dvre{font-size:13px;padding:4px 10px;margin-inline-start:6px}.gidc.sel{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc)}
.dvst{position:relative;border-radius:20px;overflow:hidden;aspect-ratio:4/3;background:linear-gradient(160deg,#1c7f99,#164a78);display:grid;place-items:center}
.dvst>*{animation:dvin .5s cubic-bezier(.2,1.3,.4,1) both}.dvst .dvcv{height:100%}
.dvtx{position:relative;margin:14px;padding:18px 22px;border-radius:24px;background:#fffaf0;color:#3b2a1b;font:600 clamp(19px,5.4vw,28px)/1.25 Fredoka,Nunito,sans-serif;text-align:center;text-wrap:balance;overflow-wrap:anywhere;box-shadow:0 8px 24px #0004}
.dvtx::after{content:"";position:absolute;bottom:-10px;left:50%;width:22px;height:22px;background:inherit;transform:translateX(-50%) rotate(45deg);border-radius:4px}.dvtx span{position:relative;z-index:1}
.dvtx.sm{font-size:19px;display:inline-block;margin:10px auto 14px}.dvlo{opacity:.8;font-size:18px}.dvlo::after{display:none}
.dvcap{text-align:center;margin:10px 0;min-height:24px;font-weight:600}.dvtwp{display:block;margin-top:5px;font-size:14px;font-weight:500;color:#1c93ad}[data-theme=dark] .dvtwp{color:#7fdcf0}
.dvfs{display:flex;gap:8px;overflow-x:auto;padding:8px 4px 10px;scrollbar-width:none;justify-content:safe center}
.dvfs::-webkit-scrollbar{display:none}
.dvfi.dvfi{position:relative;flex:0 0 74px;width:74px;height:56px;padding:0;border-radius:12px;display:grid;place-items:center;font-size:20px;overflow:visible;box-shadow:none}
.dvfi.off{border:2px dashed #8fb8c4a0;opacity:.45}.dvfi img{width:100%;height:100%;object-fit:cover;border-radius:10px}.dvfi span{font:600 9px/1.15 Nunito,sans-serif;padding:4px;max-height:50px;overflow:hidden}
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
