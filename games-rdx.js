/* =====================================================================
   🛟 LE RADEAU PENCHÉ — fiche (adresse et vacheries, 2 à 8, ~9 min)
   À tour de rôle : poser un objet sur un radeau qui flotte et penche vraiment. LE SEL : c'est la personne d'avant qui
     choisit l'objet parmi trois (facile 1-2 pts, moyen 3, terrible 4-5) → offrir un piano, c'est un pari.
   Ça tient : + la valeur. Des objets tombent : −2 chacun (6 au plus), jamais sous 0. Personne n'est éliminé.
   Traversées : 2 (3 à trois), radeau vide à chaque fois, sens inversé une fois sur deux (les premières poses sont plus
     faciles, chacun y passe). Le sablier écoulé lâche l'objet là où il est.
   Physique maison (rStep) calculée chez l'hôte seulement, images envoyées compactées : même chute partout.
   SIM (.sim/rdx_sim.js) : viser un peu fait passer les ratés de 47 % à 17 % : l'adresse paie.
   ===================================================================== */
(function(){
const W=window,GAMES=W.GAMES,GI18N=W.GI18N,GT=W.GT,X=W.GKit;if(!GAMES||!X)return;
const {gWait,gs,meN,DT,dl,GV,TU}=X;
const TX={
"fr": {
"n_rdx": "Le Radeau penché",
"d_rdx": "Pose un piano sur une pastèque, et choisis le cauchemar de la personne suivante",
"r_rdx": "Chacun son tour, posez un objet sur le radeau sans rien faire tomber. Plus il est difficile, plus il rapporte. Ensuite, tu choisis l'objet de la personne suivante ! Chaque objet tombé à l'eau coûte 2 points.",
"rdC": "Choisis ce que {n} va devoir poser",
"rdCw": "{n} choisit l'objet de {w}…",
"rdCh": "Choisis l'objet suivant",
"rdP": "Glisse, tourne, lâche !",
"rdPw": "{n} vise…",
"rdHw": "{n} joue…",
"rdGo": "Lâcher",
"rdL": "Tourner à gauche",
"rdR": "Tourner à droite",
"rdOk": "{n} : ça tient !",
"rdF": "{n} : à l'eau !",
"rdE": "Fin de la traversée",
"rdH": "Glisse n'importe où sur l'écran pour déplacer l'objet. Le radeau penche du côté le plus lourd.",
"rdO_caisse": "Caisse",
"rdO_livre": "Gros livre",
"rdO_pizza": "Pizza",
"rdO_pasteque": "Pastèque",
"rdO_frigo": "Frigo",
"rdO_canape": "Canapé",
"rdO_bain": "Baignoire",
"rdO_cactus": "Cactus",
"rdO_enclume": "Enclume",
"rdO_tortue": "Tortue",
"rdO_planche": "Planche",
"rdO_piano": "Piano",
"rdO_canard": "Canard géant",
"rdO_etoile": "Étoile de mer",
"rdO_elephant": "Éléphant",
"rdO_girafe": "Girafe",
"rdT_F": "Danger public : {v} objets à l'eau",
"rdT_M": "Offre toujours le pire cadeau possible",
"rdT_C": "Des mains de chirurgien",
"rdT_G": "A dompté le plus gros morceau",
"tu_rd1": "Pose ton objet sur le radeau. S'il tient, tu gagnes ses points.",
"tu_rd2": "Puis choisis l'objet de la personne suivante : facile et peu payé, ou terrible mais généreux ?",
"tu_rd3": "Glisse pour déplacer, tourne avec ↺ ↻, puis lâche.",
"tu_rd4": "Le radeau penche vraiment ! Chaque objet tombé à ton tour te coûte 2 points, 6 au maximum.",
"lg_rdxF": "{a} a coulé la moitié du mobilier du Radeau"
},
"en": {
"n_rdx": "The Tipsy Raft",
"d_rdx": "Balance a piano on a watermelon, then choose the next person's nightmare",
"r_rdx": "Take turns placing an object on the raft without knocking anything off. The harder it is, the more it's worth. Then you choose the next person's object! Every object lost to the water costs 2 points.",
"rdC": "Choose what {n} has to place",
"rdCw": "{n} is choosing {w}'s object…",
"rdCh": "Choose the next object",
"rdP": "Slide, turn, drop!",
"rdPw": "{n} is taking aim…",
"rdHw": "{n} is playing…",
"rdGo": "Drop",
"rdL": "Turn left",
"rdR": "Turn right",
"rdOk": "{n}: it holds!",
"rdF": "{n}: splash!",
"rdE": "End of the crossing",
"rdH": "Slide anywhere on the scene to move the object. The raft leans towards the heavier side.",
"rdO_caisse": "Crate",
"rdO_livre": "Big book",
"rdO_pizza": "Pizza",
"rdO_pasteque": "Watermelon",
"rdO_frigo": "Fridge",
"rdO_canape": "Sofa",
"rdO_bain": "Bathtub",
"rdO_cactus": "Cactus",
"rdO_enclume": "Anvil",
"rdO_tortue": "Turtle",
"rdO_planche": "Plank",
"rdO_piano": "Piano",
"rdO_canard": "Giant duck",
"rdO_etoile": "Starfish",
"rdO_elephant": "Elephant",
"rdO_girafe": "Giraffe",
"rdT_F": "Public menace: {v} objects in the water",
"rdT_M": "Always gives the worst possible gift",
"rdT_C": "The hands of a surgeon",
"rdT_G": "Tamed the toughest piece",
"tu_rd1": "Place your object on the raft. If it holds, you score its points.",
"tu_rd2": "Then choose the next person's object: easy and cheap, or awful but generous?",
"tu_rd3": "Slide to move, turn with ↺ ↻, then drop.",
"tu_rd4": "The raft really does tip! Every object that falls on your turn costs you 2 points, 6 at most.",
"lg_rdxF": "{a} sank half the Raft's furniture"
},
"es": {
"n_rdx": "La Balsa Inclinada",
"d_rdx": "Pon un piano sobre una sandía y elige la pesadilla de quien sigue",
"r_rdx": "Por turnos, poned un objeto en la balsa sin que se caiga nada. Cuanto más difícil, más puntos. ¡Después eliges el objeto de quien sigue! Cada objeto caído al agua cuesta 2 puntos.",
"rdC": "Elige lo que tendrá que poner {n}",
"rdCw": "{n} elige el objeto de {w}…",
"rdCh": "Elige el próximo objeto",
"rdP": "¡Desliza, gira y suelta!",
"rdPw": "{n} apunta…",
"rdHw": "Juega {n}…",
"rdGo": "Soltar",
"rdL": "Girar a la izquierda",
"rdR": "Girar a la derecha",
"rdOk": "{n}: ¡aguanta!",
"rdF": "{n}: ¡al agua!",
"rdE": "Fin de la travesía",
"rdH": "Desliza por cualquier parte de la escena para mover el objeto. La balsa se inclina hacia el lado más pesado.",
"rdO_caisse": "Caja",
"rdO_livre": "Librote",
"rdO_pizza": "Pizza",
"rdO_pasteque": "Sandía",
"rdO_frigo": "Nevera",
"rdO_canape": "Sofá",
"rdO_bain": "Bañera",
"rdO_cactus": "Cactus",
"rdO_enclume": "Yunque",
"rdO_tortue": "Tortuga",
"rdO_planche": "Tablón",
"rdO_piano": "Piano",
"rdO_canard": "Pato gigante",
"rdO_etoile": "Estrella de mar",
"rdO_elephant": "Elefante",
"rdO_girafe": "Jirafa",
"rdT_F": "Peligro público: {v} objetos al agua",
"rdT_M": "Siempre hace el peor regalo posible",
"rdT_C": "Manos de cirujano",
"rdT_G": "Domó la pieza más difícil",
"tu_rd1": "Pon tu objeto en la balsa. Si aguanta, ganas sus puntos.",
"tu_rd2": "Luego elige el objeto de quien sigue: ¿fácil y poco pagado, o terrible pero generoso?",
"tu_rd3": "Desliza para mover, gira con ↺ ↻ y suelta.",
"tu_rd4": "¡La balsa se inclina de verdad! Cada objeto que cae en tu turno te cuesta 2 puntos, 6 como mucho.",
"lg_rdxF": "{a} hundió medio mobiliario de la Balsa"
},
"it": {
"n_rdx": "La Zattera Pendente",
"d_rdx": "Metti un pianoforte su un'anguria e scegli l'incubo di chi viene dopo",
"r_rdx": "A turno, posate un oggetto sulla zattera senza far cadere nulla. Più è difficile, più vale. Poi scegli l'oggetto di chi viene dopo! Ogni oggetto caduto in acqua costa 2 punti.",
"rdC": "Scegli cosa dovrà posare {n}",
"rdCw": "{n} sceglie l'oggetto di {w}…",
"rdCh": "Scegli il prossimo oggetto",
"rdP": "Scorri, gira, lascia!",
"rdPw": "{n} prende la mira…",
"rdHw": "Gioca {n}…",
"rdGo": "Lascia",
"rdL": "Gira a sinistra",
"rdR": "Gira a destra",
"rdOk": "{n}: regge!",
"rdF": "{n}: in acqua!",
"rdE": "Fine della traversata",
"rdH": "Scorri ovunque sulla scena per spostare l'oggetto. La zattera pende dal lato più pesante.",
"rdO_caisse": "Cassa",
"rdO_livre": "Librone",
"rdO_pizza": "Pizza",
"rdO_pasteque": "Anguria",
"rdO_frigo": "Frigo",
"rdO_canape": "Divano",
"rdO_bain": "Vasca",
"rdO_cactus": "Cactus",
"rdO_enclume": "Incudine",
"rdO_tortue": "Tartaruga",
"rdO_planche": "Asse",
"rdO_piano": "Pianoforte",
"rdO_canard": "Papera gigante",
"rdO_etoile": "Stella marina",
"rdO_elephant": "Elefante",
"rdO_girafe": "Giraffa",
"rdT_F": "Pericolo pubblico: {v} oggetti in acqua",
"rdT_M": "Fa sempre il peggior regalo possibile",
"rdT_C": "Mani da chirurgo",
"rdT_G": "Ha domato il pezzo più difficile",
"tu_rd1": "Posa il tuo oggetto sulla zattera. Se regge, prendi i suoi punti.",
"tu_rd2": "Poi scegli l'oggetto di chi viene dopo: facile e poco pagato, o terribile ma generoso?",
"tu_rd3": "Scorri per spostare, gira con ↺ ↻, poi lascia.",
"tu_rd4": "La zattera pende davvero! Ogni oggetto caduto nel tuo turno ti costa 2 punti, 6 al massimo.",
"lg_rdxF": "{a} ha affondato metà dell'arredamento della Zattera"
},
"de": {
"n_rdx": "Das Schiefe Floß",
"d_rdx": "Stell ein Klavier auf eine Melone und such den Albtraum für die nächste Person aus",
"r_rdx": "Stellt reihum einen Gegenstand aufs Floß, ohne dass etwas herunterfällt. Je schwieriger, desto mehr Punkte. Danach suchst du den Gegenstand für die nächste Person aus! Alles, was ins Wasser fällt, kostet je 2 Punkte.",
"rdC": "Such aus, was {n} hinstellen muss",
"rdCw": "{n} sucht den Gegenstand für {w} aus…",
"rdCh": "Such den nächsten Gegenstand aus",
"rdP": "Schieben, drehen, loslassen!",
"rdPw": "{n} zielt…",
"rdHw": "{n} spielt…",
"rdGo": "Loslassen",
"rdL": "Nach links drehen",
"rdR": "Nach rechts drehen",
"rdOk": "{n}: Es hält!",
"rdF": "{n}: ab ins Wasser!",
"rdE": "Ende der Überfahrt",
"rdH": "Wisch irgendwo über die Szene, um den Gegenstand zu bewegen. Das Floß neigt sich zur schwereren Seite.",
"rdO_caisse": "Kiste",
"rdO_livre": "Dickes Buch",
"rdO_pizza": "Pizza",
"rdO_pasteque": "Melone",
"rdO_frigo": "Kühlschrank",
"rdO_canape": "Sofa",
"rdO_bain": "Badewanne",
"rdO_cactus": "Kaktus",
"rdO_enclume": "Amboss",
"rdO_tortue": "Schildkröte",
"rdO_planche": "Brett",
"rdO_piano": "Klavier",
"rdO_canard": "Riesenente",
"rdO_etoile": "Seestern",
"rdO_elephant": "Elefant",
"rdO_girafe": "Giraffe",
"rdT_F": "Gefahr auf hoher See: {v} Gegenstände im Wasser",
"rdT_M": "Verschenkt immer das Schlimmste",
"rdT_C": "Hände wie in der Chirurgie",
"rdT_G": "Hat das schwierigste Stück gezähmt",
"tu_rd1": "Stell deinen Gegenstand aufs Floß. Hält er, bekommst du seine Punkte.",
"tu_rd2": "Dann suchst du den nächsten Gegenstand aus: leicht und wenig wert oder schrecklich, aber lohnend?",
"tu_rd3": "Wischen zum Bewegen, mit ↺ ↻ drehen, dann loslassen.",
"tu_rd4": "Das Floß kippt wirklich! Jeder Gegenstand, der in deinem Zug fällt, kostet dich 2 Punkte, höchstens 6.",
"lg_rdxF": "{a} hat das halbe Mobiliar des Floßes versenkt"
},
"ru": {
"n_rdx": "Кривой плот",
"d_rdx": "Поставь пианино на арбуз и выбери кошмар для следующего",
"r_rdx": "По очереди ставьте предметы на плот, ничего не уронив. Чем труднее предмет, тем больше очков. Потом ты выбираешь предмет для следующего! Каждый упавший в воду предмет стоит 2 очка.",
"rdC": "Выбери, что придётся ставить игроку {n}",
"rdCw": "{n} выбирает предмет для {w}…",
"rdCh": "Выбери следующий предмет",
"rdP": "Двигай, крути, бросай!",
"rdPw": "{n} целится…",
"rdHw": "Ходит {n}…",
"rdGo": "Бросить",
"rdL": "Повернуть влево",
"rdR": "Повернуть вправо",
"rdOk": "{n}: держится!",
"rdF": "{n}: бултых!",
"rdE": "Конец переправы",
"rdH": "Веди пальцем в любом месте сцены, чтобы двигать предмет. Плот кренится в тяжёлую сторону.",
"rdO_caisse": "Ящик",
"rdO_livre": "Толстая книга",
"rdO_pizza": "Пицца",
"rdO_pasteque": "Арбуз",
"rdO_frigo": "Холодильник",
"rdO_canape": "Диван",
"rdO_bain": "Ванна",
"rdO_cactus": "Кактус",
"rdO_enclume": "Наковальня",
"rdO_tortue": "Черепаха",
"rdO_planche": "Доска",
"rdO_piano": "Пианино",
"rdO_canard": "Гигантская утка",
"rdO_etoile": "Морская звезда",
"rdO_elephant": "Слон",
"rdO_girafe": "Жираф",
"rdT_F": "Угроза мореплаванию: {v} предметов в воде",
"rdT_M": "Всегда дарит худшее из возможного",
"rdT_C": "Руки хирурга",
"rdT_G": "Справился с самым трудным предметом",
"tu_rd1": "Поставь предмет на плот. Если устоит, получишь его очки.",
"tu_rd2": "Затем выбери предмет для следующего: лёгкий и дешёвый или ужасный, но щедрый?",
"tu_rd3": "Двигай пальцем, крути кнопками ↺ ↻ и бросай.",
"tu_rd4": "Плот правда кренится! Каждый предмет, упавший в твой ход, стоит 2 очка, но не больше 6.",
"lg_rdxF": "{a}: половина мебели с Плота на дне"
},
"zh": {
"n_rdx": "歪歪木筏",
"d_rdx": "把钢琴放在西瓜上，再为下一位挑选噩梦",
"r_rdx": "轮流把物品放上木筏，别让任何东西掉下去。越难放分数越高。然后由你为下一位挑选物品！每掉进水里一件扣 2 分。",
"rdC": "选择 {n} 要放的物品",
"rdCw": "{n} 正在为 {w} 挑选物品…",
"rdCh": "选择下一件物品",
"rdP": "滑动、旋转、放下！",
"rdPw": "{n} 正在瞄准…",
"rdHw": "轮到 {n}…",
"rdGo": "放下",
"rdL": "向左转",
"rdR": "向右转",
"rdOk": "{n}：稳住了！",
"rdF": "{n}：落水了！",
"rdE": "本次航行结束",
"rdH": "在画面任意处滑动即可移动物品。木筏会向较重的一侧倾斜。",
"rdO_caisse": "木箱",
"rdO_livre": "大厚书",
"rdO_pizza": "披萨",
"rdO_pasteque": "西瓜",
"rdO_frigo": "冰箱",
"rdO_canape": "沙发",
"rdO_bain": "浴缸",
"rdO_cactus": "仙人掌",
"rdO_enclume": "铁砧",
"rdO_tortue": "乌龟",
"rdO_planche": "木板",
"rdO_piano": "钢琴",
"rdO_canard": "巨型鸭子",
"rdO_etoile": "海星",
"rdO_elephant": "大象",
"rdO_girafe": "长颈鹿",
"rdT_F": "公共危险：{v} 件物品落水",
"rdT_M": "总是送出最糟糕的礼物",
"rdT_C": "外科医生般的手",
"rdT_G": "驯服了最难的大家伙",
"tu_rd1": "把物品放上木筏。稳住了就得到它的分数。",
"tu_rd2": "然后为下一位挑物品：简单但分少，还是可怕但分多？",
"tu_rd3": "滑动来移动，用 ↺ ↻ 旋转，然后放下。",
"tu_rd4": "木筏真的会倾斜！你的回合每掉一件扣 2 分，最多扣 6 分。",
"lg_rdxF": "{a} 让木筏上一半的家具沉入海底"
},
"he": {
"n_rdx": "הרפסודה העקומה",
"d_rdx": "מניחים פסנתר על אבטיח, ובוחרים את הסיוט של הבא בתור",
"r_rdx": "מניחים בתור חפץ על הרפסודה בלי להפיל כלום. ככל שקשה יותר, שווה יותר. אחר כך בוחרים את החפץ של הבא בתור! כל חפץ שנופל למים עולה 2 נקודות.",
"rdC": "בחירת החפץ ש-{n} יצטרכו להניח",
"rdCw": "{n} בוחרים את החפץ של {w}…",
"rdCh": "בחירת החפץ הבא",
"rdP": "להזיז, לסובב, לשחרר!",
"rdPw": "{n} מכוונים…",
"rdHw": "{n} בתור…",
"rdGo": "לשחרר",
"rdL": "סיבוב שמאלה",
"rdR": "סיבוב ימינה",
"rdOk": "{n}: מחזיק!",
"rdF": "{n}: למים!",
"rdE": "סוף ההפלגה",
"rdH": "החלקה בכל מקום בתמונה מזיזה את החפץ. הרפסודה נוטה לצד הכבד.",
"rdO_caisse": "ארגז",
"rdO_livre": "ספר עבה",
"rdO_pizza": "פיצה",
"rdO_pasteque": "אבטיח",
"rdO_frigo": "מקרר",
"rdO_canape": "ספה",
"rdO_bain": "אמבטיה",
"rdO_cactus": "קקטוס",
"rdO_enclume": "סדן",
"rdO_tortue": "צב",
"rdO_planche": "קרש",
"rdO_piano": "פסנתר",
"rdO_canard": "ברווז ענק",
"rdO_etoile": "כוכב ים",
"rdO_elephant": "פיל",
"rdO_girafe": "ג'ירפה",
"rdT_F": "סכנה ציבורית: {v} חפצים במים",
"rdT_M": "תמיד המתנה הכי גרועה שאפשר",
"rdT_C": "ידיים של מנתח",
"rdT_G": "השתלטות על החפץ הכי קשה",
"tu_rd1": "מניחים את החפץ על הרפסודה. אם הוא מחזיק, מקבלים את הנקודות שלו.",
"tu_rd2": "ואז בוחרים את החפץ של הבא בתור: קל וזול, או נורא אבל משתלם?",
"tu_rd3": "מחליקים כדי להזיז, מסובבים עם ↺ ↻, ומשחררים.",
"tu_rd4": "הרפסודה באמת נוטה! כל חפץ שנופל בתור שלך עולה 2 נקודות, לכל היותר 6.",
"lg_rdxF": "{a}: חצי מהריהוט של הרפסודה בקרקעית"
},
"pt": {
"n_rdx": "A Jangada Torta",
"d_rdx": "Equilibre um piano numa melancia e escolha o pesadelo de quem vem depois",
"r_rdx": "Cada um na sua vez, coloquem um objeto na jangada sem derrubar nada. Quanto mais difícil, mais vale. Depois você escolhe o objeto de quem vem a seguir! Cada objeto que cai na água custa 2 pontos.",
"rdC": "Escolha o que {n} vai ter que colocar",
"rdCw": "{n} escolhe o objeto de {w}…",
"rdCh": "Escolha o próximo objeto",
"rdP": "Deslize, gire, solte!",
"rdPw": "{n} mira…",
"rdHw": "{n} joga…",
"rdGo": "Soltar",
"rdL": "Girar para a esquerda",
"rdR": "Girar para a direita",
"rdOk": "{n}: segurou!",
"rdF": "{n}: na água!",
"rdE": "Fim da travessia",
"rdH": "Deslize em qualquer lugar da cena para mover o objeto. A jangada inclina para o lado mais pesado.",
"rdO_caisse": "Caixote",
"rdO_livre": "Livrão",
"rdO_pizza": "Pizza",
"rdO_pasteque": "Melancia",
"rdO_frigo": "Geladeira",
"rdO_canape": "Sofá",
"rdO_bain": "Banheira",
"rdO_cactus": "Cacto",
"rdO_enclume": "Bigorna",
"rdO_tortue": "Tartaruga",
"rdO_planche": "Tábua",
"rdO_piano": "Piano",
"rdO_canard": "Pato gigante",
"rdO_etoile": "Estrela-do-mar",
"rdO_elephant": "Elefante",
"rdO_girafe": "Girafa",
"rdT_F": "Perigo público: {v} objetos na água",
"rdT_M": "Sempre dá o pior presente possível",
"rdT_C": "Mãos de cirurgião",
"rdT_G": "Domou a peça mais difícil",
"tu_rd1": "Coloque seu objeto na jangada. Se ele segurar, você ganha os pontos.",
"tu_rd2": "Depois escolha o objeto de quem vem a seguir: fácil e barato, ou terrível mas generoso?",
"tu_rd3": "Deslize para mover, gire com ↺ ↻ e solte.",
"tu_rd4": "A jangada inclina de verdade! Cada objeto que cai na sua vez custa 2 pontos, no máximo 6.",
"lg_rdxF": "{a} afundou metade da mobília da Jangada"
}
};
for(const l in TX)if(GI18N[l])Object.assign(GI18N[l].ui,TX[l]);
/* ---------- physique 2D maison : corps rigides convexes (ou assemblés), contacts par axes séparateurs, impulsions répétées ----------
   Unités : pixels du dessin (radeau 300 de large, y vers le bas, eau à WY). Tourne chez l'hôte seulement ; les autres
   rejouent les images enregistrées : tout le monde voit exactement la même chute. */
const RX={W:400,H:430,WY:352,RW:270,RH:16,DT:1/120,G:900,IT:13};
const rP=(...a)=>{const r=[];for(let i=0;i<a.length;i+=2)r.push([a[i],a[i+1]]);return r},rB=(x,y,w,h)=>rP(x,y,x+w,y,x+w,y+h,x,y+h),rO=(cx,cy,rx,ry,n=12)=>[...Array(n)].map((_,i)=>[cx+rx*Math.cos(i*2*Math.PI/n),cy+(ry||rx)*Math.sin(i*2*Math.PI/n)]);
/* objets : v = points, d = densité, p = morceaux convexes (repère libre, recentré sur le centre de masse) */
const RO={
 caisse:{v:1,d:1,p:[rB(0,0,44,44)]},
 livre:{v:1,d:1.2,p:[rB(0,0,74,17)]},
 pizza:{v:2,d:.8,p:[rP(0,0,64,0,32,56)]},
 pasteque:{v:2,d:1,p:[rO(0,0,23,0,16)]},
 frigo:{v:2,d:1.3,p:[rB(0,0,38,78)]},
 canape:{v:2,d:.9,p:[rB(0,22,92,22),rB(0,4,15,18),rB(77,4,15,18)]},
 bain:{v:3,d:1,p:[rB(8,30,72,12),rP(0,0,10,0,20,30,8,30),rP(78,0,88,0,80,30,68,30)]},
 cactus:{v:3,d:.9,p:[rB(18,0,20,80),rB(0,34,18,12),rB(0,16,11,18),rB(38,44,18,12),rB(45,26,11,18)]},
 enclume:{v:3,d:2.4,p:[rB(0,0,66,17),rB(23,17,22,15),rB(12,32,44,12)]},
 tortue:{v:3,d:1,p:[rP(4,30,14,11,32,2,50,11,60,30),rB(58,15,19,13),rB(8,30,12,8),rB(44,30,12,8)]},
 planche:{v:3,d:.8,p:[rB(0,0,136,11)]},
 piano:{v:4,d:1.5,p:[rB(0,0,30,70),rB(30,30,38,14),rB(56,44,9,26)]},
 canard:{v:4,d:.8,p:[rP(0,34,12,28,60,28,66,42,52,60,14,60),rO(50,16,16,0,10),rP(64,12,78,17,64,23)]},
 etoile:{v:4,d:.9,p:[rP(32,0,41,24,23,24),rP(64,24,46,42,41,24),rP(52,62,32,50,46,42),rP(12,62,18,42,32,50),rP(0,24,23,24,18,42),rP(23,24,41,24,46,42,32,50,18,42)]},
 elephant:{v:5,d:1.4,p:[rP(10,12,26,4,66,4,78,14,78,44,10,44),rB(14,44,15,18),rB(58,44,15,18),rP(76,2,98,0,106,14,102,34,78,34),rB(96,34,10,22)]},
 girafe:{v:5,d:1.1,p:[rB(0,56,50,24),rB(2,80,9,28),rB(38,80,9,28),rP(34,12,46,12,50,56,36,56),rP(34,0,52,0,66,8,66,16,34,16)]}};
/* masse, centre, inertie ; géométrie finale mise en cache (RG) */
const rAr=P=>{let a=0,x=0,y=0,I=0;for(let i=0;i<P.length;i++){const[p,q]=P[i],[r,s]=P[(i+1)%P.length],c=p*s-r*q;a+=c;x+=(p+r)*c;y+=(q+s)*c;I+=c*(p*p+p*r+r*r+q*q+q*s+s*s)}return[a/2,x/(3*a),y/(3*a),I/12]};
const RG={};for(const k in RO){const o=RO[k];let m=0,x=0,y=0;o.p.forEach(P=>{const[a,cx,cy]=rAr(P);m+=a;x+=a*cx;y+=a*cy});x/=m;y/=m;const p=o.p.map(P=>P.map(([a,b])=>[a-x,b-y]));let I=0;p.forEach(P=>I+=rAr(P)[3]);RG[k]={p,m:m*o.d/1000,I:I*o.d/1000,c:[x,y],r:Math.max(...p.flat().map(([a,b])=>Math.hypot(a,b)))}}
const rBody=(k,x,y,a)=>({k,x,y,a,vx:0,vy:0,w:0,m:1/RG[k].m,i:1/RG[k].I,g:RG[k]});
const RAFT=()=>{const g={p:[rB(-RX.RW/2,-RX.RH/2,RX.RW,RX.RH)],r:RX.RW/2+10};return{k:'~',x:RX.W/2,y:RX.WY-8,a:0,vx:0,vy:0,w:0,m:1/26,i:1/190000,g,raft:1}};
function rPoly(b){const c=Math.cos(b.a),s=Math.sin(b.a);return b.g.p.map(P=>P.map(([x,y])=>[b.x+x*c-y*s,b.y+x*s+y*c]))}
/* contact entre deux convexes : normale de A vers B, 1 ou 2 points */
function rSep(A,B){let best=-1e9,e=0;for(let i=0;i<A.length;i++){const[p,q]=A[i],[r,s]=A[(i+1)%A.length];let nx=s-q,ny=p-r;const l=Math.hypot(nx,ny);nx/=l;ny/=l;let m=1e9;for(const[x,y]of B){const d=(x-p)*nx+(y-q)*ny;if(d<m)m=d}if(m>best){best=m;e=i;if(m>0)break}}return[best,e]}
function rHit(A,B,out){const[a,ea]=rSep(A,B);if(a>0)return;const[b,eb]=rSep(B,A);if(b>0)return;let R=A,I=B,e=ea,f=1;if(b>a+.05){R=B;I=A;e=eb;f=-1}
 const[p,q]=R[e],[r,s]=R[(e+1)%R.length];const l=Math.hypot(r-p,s-q),tx=(r-p)/l,ty=(s-q)/l,nx=ty,ny=-tx;let k=0,mn=1e9;for(let i=0;i<I.length;i++){const[x,y]=I[i],[u,v]=I[(i+1)%I.length],L=Math.hypot(u-x,v-y),d=((v-y)*nx+(x-u)*ny)/L;if(d<mn){mn=d;k=i}}
 let P=[I[k],I[(k+1)%I.length]];const cl=(P,nx,ny,o)=>{const O=[],d0=P[0][0]*nx+P[0][1]*ny-o,d1=P[1][0]*nx+P[1][1]*ny-o;if(d0<=0)O.push(P[0]);if(d1<=0)O.push(P[1]);if(d0*d1<0){const t=d0/(d0-d1);O.push([P[0][0]+(P[1][0]-P[0][0])*t,P[0][1]+(P[1][1]-P[0][1])*t])}return O};
 P=cl(P,-tx,-ty,-(p*tx+q*ty));if(P.length<2)return;P=cl(P,tx,ty,r*tx+s*ty);if(P.length<2)return;
 for(const[x,y]of P){const d=(x-p)*nx+(y-q)*ny;if(d<=0)out.push([x,y,nx*f,ny*f,-d])}}
/* un pas de temps ; W = {b:[corps], c:Map impulsions gardées d'un pas à l'autre} */
function rStep(W){const B=W.b,dt=RX.DT;for(const b of B){if(b.raft){/* flottaison : ressorts vertical et angulaire, amortis */b.vy+=(-(b.y-(RX.WY-8))*110-b.vy*9)*dt;b.vx=0;b.w+=(-b.a*30-b.w*4.5)*dt}else{b.vy+=RX.G*dt;if(b.wet){b.vy*=.93;b.vx*=.95;b.w*=.96;b.vy-=RX.G*.8*dt}}}
 const PP=B.map(rPoly),C=[],N=new Map();for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j];if(a.wet||b.wet)continue;if(Math.hypot(a.x-b.x,a.y-b.y)>a.g.r+b.g.r)continue;
  for(let u=0;u<PP[i].length;u++)for(let v=0;v<PP[j].length;v++){const O=[];rHit(PP[i][u],PP[j][v],O);O.forEach(([x,y,nx,ny,d],q)=>{const key=i*64+j+'.'+u+'.'+v+'.'+q,old=W.c.get(key);const c={key,a,b,nx,ny,d,rax:x-a.x,ray:y-a.y,rbx:x-b.x,rby:y-b.y,jn:0,jt:0};
   const rn=c.rax*ny-c.ray*nx,sn=c.rbx*ny-c.rby*nx,rt=c.rax*nx+c.ray*ny,st=c.rbx*nx+c.rby*ny;c.kn=1/(a.m+b.m+rn*rn*a.i+sn*sn*b.i);c.kt=1/(a.m+b.m+rt*rt*a.i+st*st*b.i);
   c.bi=Math.min(60,Math.max(0,d-.4)*14);if(old){c.jn=old[0];c.jt=old[1]}C.push(c)})}}
 const ap=(c,px,py)=>{c.a.vx-=px*c.a.m;c.a.vy-=py*c.a.m;c.a.w-=(c.rax*py-c.ray*px)*c.a.i;c.b.vx+=px*c.b.m;c.b.vy+=py*c.b.m;c.b.w+=(c.rbx*py-c.rby*px)*c.b.i};
 for(const c of C)ap(c,c.nx*c.jn-c.ny*c.jt,c.ny*c.jn+c.nx*c.jt);
 for(let k=0;k<RX.IT;k++)for(const c of C){const{a,b,nx,ny}=c;let dx=b.vx-b.w*c.rby-a.vx+a.w*c.ray,dy=b.vy+b.w*c.rbx-a.vy-a.w*c.rax;let vt=-dx*ny+dy*nx,jt=-vt*c.kt;const mx=.75*c.jn,o=c.jt;c.jt=Math.max(-mx,Math.min(mx,o+jt));jt=c.jt-o;ap(c,-ny*jt,nx*jt);
  dx=b.vx-b.w*c.rby-a.vx+a.w*c.ray;dy=b.vy+b.w*c.rbx-a.vy-a.w*c.rax;let jn=-(dx*nx+dy*ny-c.bi)*c.kn;const p=c.jn;c.jn=Math.max(0,p+jn);jn=c.jn-p;ap(c,nx*jn,ny*jn)}
 for(const c of C)N.set(c.key,[c.jn,c.jt]);W.c=N;
 for(const b of B){if(b.raft){b.y+=b.vy*dt;b.a+=b.w*dt}else{b.vx*=.9995;b.w*=.998;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.w*dt;if(!b.wet&&b.y>RX.WY+14)b.wet=1}}}
/* pose d'un objet : simule jusqu'au repos (ou 7 s), renvoie les images (25/s) et ce qui est tombé. K = objets déjà là */
function rDrop(K,nw,raft){const W={b:[Object.assign(RAFT(),raft||{}),...K.map(o=>rBody(o.k,o.x,o.y,o.a)),rBody(nw.k,nw.x,nw.y,nw.a)],c:new Map()},F=[],q=v=>Math.round(v*10)/10,sn=()=>F.push(W.b.map(b=>b.y>RX.H+80?0:[q(b.x),q(b.y),Math.round(b.a*1000)/1000]));
 sn();let st=0,i=0,wr=0;for(;i<120*7;i++){rStep(W);const r=W.b[0];if(Math.abs(r.a)>.42&&!wr){wr=1;W.b.forEach(b=>{if(!b.raft)b.wet=b.wet||0})}if(i%5==4)sn();
  const mv=W.b.some(b=>b.wet?b.y<RX.H+60:Math.abs(b.vx)+Math.abs(b.vy)+Math.abs(b.w)*30>(b.raft?3:5));st=mv?0:st+1;if(st>30&&i>60)break}
 const r=W.b[0],keep=[],lost=[];W.b.slice(1).forEach((b,j)=>(b.wet||b.y>RX.WY+10?lost:keep).push({k:b.k,x:b.x,y:b.y,a:b.a,j}));return{F,keep,lost,raft:{y:r.y,a:r.a,vy:0,w:0},t:i/120,W}}
/* hauteur de lâcher : juste au-dessus du tas, sous l'objet */
function rTop(K,k,a,x,raft){const b=rBody(k,x,0,a),P=rPoly(b).flat(),lo=Math.max(...P.map(p=>p[1])),L=Math.min(...P.map(p=>p[0])),R=Math.max(...P.map(p=>p[0]));let t=Object.assign(RAFT(),raft||{}).y-30;
 K.forEach(o=>rPoly(rBody(o.k,o.x,o.y,o.a)).forEach(Q=>{const xs=Q.map(p=>p[0]);if(Math.max(...xs)>L&&Math.min(...xs)<R)t=Math.min(t,...Q.map(p=>p[1]))}));return t-lo-22}
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
/* ---------- dessins des objets : mêmes coordonnées que la physique (ce qu'on voit est ce qui touche) ---------- */
const ey=(x,y,r=2.6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="none"/><circle cx="${x+.5}" cy="${y+.3}" r="${r*.55}" fill="#2b1d16" stroke="none"/>`,sm=(x,y,w=5)=>`<path d="M${x-w/2} ${y}Q${x} ${y+w*.6} ${x+w/2} ${y}" fill="none" stroke-width="1.600"/>`,ck=(x,y)=>`<circle cx="${x}" cy="${y}" r="2.200" fill="#ff7b7b" fill-opacity=".6" stroke="none"/>`;
const ART={
caisse:`<rect width="44" height="44" rx="3" fill="#c98a4b"/><path d="M5 5L39 39M39 5L5 39" stroke="#9c6230" stroke-width="5"/><rect x="3.500" y="3.500" width="37" height="37" fill="none" stroke="#9c6230" stroke-width="4"/>`,
livre:`<rect width="74" height="17" rx="3" fill="#8b5cd6"/><path d="M8 4H74V13H8Z" fill="#fff6df" stroke="none"/><path d="M10 7H72M10 10H72" stroke="#d9c9a2" stroke-width="1"/><path d="M4 0V17" stroke="#ffd76a" stroke-width="2.500"/>`,
pizza:`<path d="M0 0H64L32 56Z" fill="#ffcf5a"/><path d="M1 1H63L58 10H6Z" fill="#d88a3c" stroke="none"/><circle cx="24" cy="20" r="5" fill="#e0523f" stroke="none"/><circle cx="42" cy="18" r="4.500" fill="#e0523f" stroke="none"/><circle cx="33" cy="36" r="4.500" fill="#e0523f" stroke="none"/><path d="M0 0H64L32 56Z" fill="none"/>`,
pasteque:`<circle r="23" fill="#3fae5a"/><path d="M-9 -21Q-16 0 -9 21M0 -23V23M9 -21Q16 0 9 21" fill="none" stroke="#1f7a3d" stroke-width="3.500"/>${ey(-7,-3)}${ey(7,-3)}${sm(0,4,8)}`,
frigo:`<rect width="38" height="78" rx="5" fill="#dfeef2"/><path d="M0 28H38" /><path d="M31 10V21M31 35V52" stroke="#7f9aa6" stroke-width="3"/><rect x="7" y="36" width="10" height="9" rx="1" fill="#ffd76a" stroke="none"/><path d="M9 50C9 46 15 46 15 50L12 54Z" fill="#ff5d6c" stroke="none"/>`,
canape:`<path d="M0 9Q0 4 5 4H10Q15 4 15 9V22H77V9Q77 4 82 4H87Q92 4 92 9V44H0Z" fill="#ef5d72"/><path d="M15 22H77V32H15Z" fill="#ff8a98" stroke="none"/><path d="M46 22V32"/><path d="M0 34H92" stroke-opacity=".5"/>`,
bain:`<path d="M0 0H10L20 30H68L78 0H88L80 30V38Q80 42 76 42H12Q8 42 8 38V30Z" fill="#f4fbff"/><path d="M11 3L20 30H68L77 3" fill="none" stroke="#9fc3d0"/><path d="M14 36H74" stroke="#9fc3d0" stroke-width="2"/><circle cx="83" cy="-1" r="0" />`,
cactus:`<path d="M18 80V46H4Q0 46 0 42V16H11V34H18V4Q18 0 22 0H34Q38 0 38 4V44H45V26H56V52Q56 56 52 56H38V80Z" fill="#4cb568"/><path d="M28 8V72M5.500 22V38M50.500 32V48" stroke="#2c8447" stroke-width="2" stroke-dasharray="4 4"/>${ey(24,22)}${ey(33,22)}${sm(28.5,28,6)}<circle cx="28" cy="0" r="4" fill="#ff6fae" stroke="none"/>`,
enclume:`<path d="M0 0H66V17H45V32H56V44H12V32H23V17H6Q0 12 0 0Z" fill="#69778a"/><path d="M4 4H62" stroke="#aab7c6" stroke-width="3"/>`,
tortue:`<rect x="8" y="28" width="12" height="10" rx="3" fill="#8fd08a"/><rect x="44" y="28" width="12" height="10" rx="3" fill="#8fd08a"/><rect x="56" y="15" width="21" height="13" rx="6" fill="#8fd08a"/><path d="M4 30L14 11 32 2 50 11 60 30Z" fill="#3b8f63" stroke-linejoin="round"/><path d="M22 14L32 8 42 14 38 24H26Z" fill="#6cc08d" stroke="none"/>${ey(69,19.5,2.3)}${sm(73,24,4)}`,
planche:`<rect width="136" height="11" rx="2" fill="#d9a562"/><path d="M8 4H60M72 7H128M30 8H50" stroke="#a87436" stroke-width="1.500"/>`,
piano:`<path d="M0 0H30V30H68V44H65V70H56V44H30V70H0Z" fill="#33303f"/><rect x="31" y="30" width="36" height="7" fill="#fff" stroke="none"/><path d="M36 30V35M41 30V35M46 30V35M51 30V35M56 30V35M61 30V35" stroke="#33303f" stroke-width="2.400"/><path d="M6 8H24M6 14H24" stroke="#ffd76a" stroke-width="2"/>`,
canard:`<path d="M0 34L12 28H37Q33 24 34 16A16 16 0 0 1 66 16Q66 24 62 29L66 42 52 60H14Z" fill="#ffd23f"/><path d="M64 12L78 17 64 23Z" fill="#ff8a3d"/><path d="M14 40Q28 54 42 40" fill="none" stroke="#d99a12" stroke-width="3"/>${ey(55,12,3.2)}${ck(58,21)}`,
etoile:`<path d="M32 0L41 24H64L46 42 52 62 32 50 12 62 18 42 0 24H23Z" fill="#ff8f5a"/>${ey(27,28)}${ey(37,28)}${sm(32,34,7)}<circle cx="32" cy="12" r="2" fill="#ffc09a" stroke="none"/><circle cx="12" cy="28" r="2" fill="#ffc09a" stroke="none"/><circle cx="52" cy="28" r="2" fill="#ffc09a" stroke="none"/>`,
elephant:`<rect x="14" y="40" width="15" height="22" rx="3" fill="#8fa5bd"/><rect x="58" y="40" width="15" height="22" rx="3" fill="#8fa5bd"/><path d="M10 12L26 4H66L78 14V44H10Z" fill="#a9bdd2" stroke-linejoin="round"/><path d="M76 2L98 0 106 14V52Q106 56 102 56H99Q96 56 96 52V34H78Z" fill="#a9bdd2" stroke-linejoin="round"/><path d="M74 6Q62 8 66 24 72 32 82 24Z" fill="#8fa5bd"/><path d="M10 16Q4 22 6 30" fill="none" stroke-width="3"/>${ey(92,12,3)}${ck(88,20)}`,
girafe:`<rect x="2" y="76" width="9" height="32" rx="2" fill="#f2b84b"/><rect x="38" y="76" width="9" height="32" rx="2" fill="#f2b84b"/><path d="M0 60Q0 56 4 56H36L34 16V4Q34 0 38 0H52L66 8V16H47L50 56V80H0Z" fill="#ffcf5a" stroke-linejoin="round"/><path d="M8 62h9v8h-9zM24 66h10v8h-10zM38 30h6v8h-6zM39 46h7v7h-7z" fill="#c77d2e" stroke="none"/>${ey(51,6,2.5)}${sm(60,12,5)}`};
const pic=(k,s=46)=>{const P=RO[k].p.flat(),x=Math.min(...P.map(p=>p[0])),y=Math.min(...P.map(p=>p[1])),X=Math.max(...P.map(p=>p[0])),Y=Math.max(...P.map(p=>p[1]));return `<svg class="rdk-p" width="${s}" height="${s}" viewBox="${x-5} ${y-5} ${X-x+10} ${Y-y+10}">${ART[k]}</svg>`};
const tf=(x,y,a)=>`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a*180/Math.PI).toFixed(2)})`,obj=(k,c='',d='')=>`<g class="rdk-o ${c}" ${d}><g transform="translate(${-RG[k].c[0]} ${-RG[k].c[1]})">${ART[k]}</g></g>`;
/* ---------- partie ---------- */
const RN={2:[2,12],3:[3,9],4:[2,12],5:[2,10],6:[2,12],7:[2,14],8:[2,16]},RTC=16,RTP=30,RK=Object.keys(RO);
/* images compactes : seulement ce qui bouge */
function rPack(F){const L=[];return F.map(f=>{const o=[];f.forEach((p,i)=>{const t=String(p);if(L[i]!==t){L[i]=t;o.push(p?[i,...p]:[i])}});return o})}
const rUn=(P,n)=>{let c=Array(n).fill(0);return P.map(f=>{c=c.slice();f.forEach(([i,...p])=>c[i]=p.length?p:0);return c})};
/* absente depuis plus que le délai de grâce : on saute son tour au lieu de lâcher un objet à sa place */
const here=s=>{const L=X.gWt(s);return L.length?L:s.order};
GAMES.rdx={icon:'🛟',min:2,max:8,dur:9,tags:['skill','coop'].slice(0,1),core:{RX,rDrop,rTop,RO,GV},
 init(s){const g=s.game,[r,l]=RN[s.order.length]||[2,16];g.n=r;g.r=0;g.L=l;g.so=s.order.slice();for(let i=g.so.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[g.so[i],g.so[j]]=[g.so[j],g.so[i]]}g.x={};s.order.forEach(n=>g.x[n]={f:0,k:0,g:0,c:0,b:0});this.round(s)},
 round(s){const g=s.game;g.K=[];g.rf=null;g.F=null;g.i=0;g.res=null;/* une traversée sur deux dans l'autre sens : personne ne pose toujours au calme */const o=g.r%2?g.so.slice().reverse():g.so.slice(g.r%g.so.length).concat(g.so.slice(0,g.r%g.so.length));g.tu=o.filter(n=>s.order.includes(n));this.ask(s)},
 cur(s){const g=s.game,on=here(s);for(let t=0;t<g.tu.length;t++){const n=g.tu[(g.i+t)%g.tu.length];if(on.includes(n))return n}return s.order[0]},
 ask(s){const g=s.game,w=this.cur(s),T=g.tu.filter(n=>here(s).includes(n)||n==w),by=T[(T.indexOf(w)-1+T.length)%T.length];g.w=w;g.by=by;const pk=(a,b)=>{const L=RK.filter(k=>RO[k].v>=a&&RO[k].v<=b&&!(g.of||[]).includes(k));return L[Math.floor(Math.random()*L.length)]};
  g.of=[pk(1,2),pk(3,3),pk(4,5)];g.ch=null;g.am=null;gWait(g,RTC+(g.F?g.F.length/25:0),'c');g.need=[by]},
 act(s,from,a){const g=s.game;
  if(g.st=='c'){if(from!=g.by||!g.of.includes(a.c))return false;g.ch=a.c;g.done[from]=1;return true}
  if(g.st=='p'){if(from!=g.w)return false;const x=+a.x,r=+a.a;if(!isFinite(x)||!isFinite(r))return false;g.am={x:Math.max(40,Math.min(RX.W-40,x)),a:r%(2*Math.PI)};if(a.go)g.done[from]=1;return true}
  return false},
 next(s){const g=s.game;
  if(g.st=='c'){const k=g.ch||g.of[1];g.ob=k;g.F=null;if(g.ch&&g.x[g.by]){g.x[g.by].b+=RO[k].v;g.x[g.by].c++}if(!s.order.includes(g.w)){this.ask(s);return}gWait(g,RTP,'p');g.need=[g.w];return}
  if(g.st=='p'){const w=g.w,k=g.ob,v=RO[k].v;if(!s.order.includes(w)){this.ask(s);return}const am=g.am||{x:RX.W/2,a:0},y=rTop(g.K,k,am.a,am.x,g.rf),R=rDrop(g.K,{k,x:am.x,y,a:am.a},g.rf);
   g.F=rPack(R.F);g.FK=[...g.K.map(o=>o.k),k];g.K=R.keep.map(({k,x,y,a})=>({k,x:+x.toFixed(2),y:+y.toFixed(2),a:+a.toFixed(4)}));g.rf={y:+R.raft.y.toFixed(2),a:+R.raft.a.toFixed(4)};
   const l=R.lost.length,p=l?-Math.min(6,2*l):v,o0=g.sc[w]||0;g.sc[w]=Math.max(0,(g.sc[w]||0)+p);const X=g.x[w];if(X){X.k++;X.f+=l;X.g=Math.max(X.g,l?0:v)}g.res={n:w,p,l,k,by:g.by,o:o0};g.i++;
   if(g.i>=g.L){gWait(g,6+g.F.length/25,'r',1);return}this.ask(s);return}
  g.r++;if(g.r>=g.n){g.r=g.n-1;g.over=1;return}this.round(s)},
 fin:()=>({}),
 log(s){const g=s.game,L=[],m=Math.max(0,...s.order.map(n=>g.x[n]?g.x[n].f:0)),W=s.order.filter(n=>g.x[n]&&g.x[n].f==m);if(m>=5&&W.length==1)L.push({k:'rdxF',n:W});return L},
 view(s){const g=s.game,m=meN(),my=g.st=='p'&&g.w==m,ch=g.st=='c'&&g.by==m,key=s.gid+'.'+g.k;
  if(g.F&&GV.rxk!==key){GV.rxk=key;GV.rx={F:rUn(g.F,g.FK.length+1),K:g.FK,t0:performance.now(),res:g.res,h:0}}
  if(!g.F&&g.st=='c'&&!g.i)GV.rx=null;
  if(my&&GV.rxa!==key){GV.rxa=key;GV.ra={x:RX.W/2,a:0}}
  const res=g.res,msg=g.st=='r'?GT('rdE'):g.st=='c'?ch?GT('rdC',{n:B(g.w)}):GT('rdCw',{n:B(g.by),w:B(g.w)}):my?GT('rdO_'+g.ob):GT('rdPw',{n:B(g.w)});
  const bar=`<div class="rdk-s">${s.order.map(n=>`<span class="${n==g.w&&g.st!='r'?'cu':''} ${n==m?'me':''}" data-rxp="${esc(n)}">${DT(n)}<span>${esc(n)}</span>${/* le score attend la fin de la chute */res&&res.n==n&&g.st!='p'?`<b class="rdk-o0">${res.o}</b><b class="rdk-o1">${g.sc[n]||0}</b>`:`<b>${g.sc[n]||0}</b>`}</span>`).join('')}</div>`;
  const rs=res&&g.st!='p'?`<p class="rdk-r ${res.l?'bad':'good'}"><span>${res.l?'💦':'✨'} ${GT(res.l?'rdF':'rdOk',{n:B(res.n),v:res.l})} <b dir="ltr">${res.p>0?'+':''}${res.p}</b></span></p>`:'';
  const low=ch?`<div class="rdk-c">${g.of.map(k=>`<button data-rc="${k}">${pic(k,54)}<span>${GT('rdO_'+k)}</span><b dir="ltr">+${RO[k].v}</b></button>`).join('')}</div>`:my?`<div class="rdk-b"><button data-rr="-1" aria-label="${esc(GT('rdL'))}">↺</button><button class="pri" id="rxgo">${GT('rdGo')}</button><button data-rr="1" aria-label="${esc(GT('rdR'))}">↻</button></div>`:'';
  return{html:`<div class="card c rdk-w"><p class="rdk-m">${msg}${g.st=='p'?` <b class="rdk-v" dir="ltr">+${RO[g.ob].v}</b>`:''}</p><div class="rdk-sea" data-gan>${scene(g)}</div>${rs}${low}${bar}${g.i<2&&g.st=='c'&&!res?`<p class="gsub">${GT('rdH')}</p>`:''}</div>`,mine:my||ch,hint:my?GT('rdP'):ch?GT('rdCh'):GT('rdHw',{n:B(g.st=='p'?g.w:g.by)}),
   bind(){$$('[data-rc]').forEach(b=>b.onclick=()=>gs({c:b.dataset.rc}));live(s,my)}}},
 endView(s){const g=s.game,A=[],U=new Set(),T=[['F','🌊',n=>g.x[n].f],['M','😈',n=>g.x[n].c?g.x[n].b/g.x[n].c:0],['C','🎯',n=>g.x[n].k?1-g.x[n].f/g.x[n].k:0],['G','🐘',n=>g.x[n].g]];
  T.forEach(([k,ic,f])=>{const P=s.order.filter(n=>g.x[n]&&!U.has(n)&&f(n)>0).sort((a,b)=>f(b)-f(a));if(P.length&&(P.length<2||f(P[0])>f(P[1]))){U.add(P[0]);A.push([k,ic,P[0]])}});
  return A.length?`<div class="rdk-t">${A.map(([k,ic,n],i)=>`<div class="ga" ${dl(i+2,.3)}><i>${ic}</i><span><b>${B(n)}</b><small>${GT('rdT_'+k,{v:g.x[n].f})}</small></span></div>`).join('')}</div>`:''}};
/* scène */
function scene(g){const R=GV.rx,K=R?R.K:(g.K||[]).map(o=>o.k);const wv=(y,a,c,o,d)=>`<path class="rdk-wv ${c}" style="fill-opacity:${o}" d="M-640 ${y}${[...Array(44)].map((_,i)=>`q20 ${i%2?a:-a} 40 0`).join('')}V900H-640Z"/>`;
 return `<svg class="rdk-g" viewBox="0 0 ${RX.W} ${RX.H}">${wv(RX.WY+6,7,'w1',.35)}<g id="rxL"></g><g id="rxB"><g class="rdk-o" data-b="0"><path d="M0 -88V-8" stroke="#8a5a2c" stroke-width="0"/>${[0,1].map(i=>`<rect x="${-RX.RW/2}" y="${-8+i*8}" width="${RX.RW}" height="8" rx="4" fill="${i?'#a86d35':'#c98a4b'}"/>`).join('')}${[-108,-36,36,108].map(x=>`<path d="M${x} -9V9" stroke="#f6e3b4" stroke-width="5"/>`).join('')}</g>${K.map((k,i)=>obj(k,'',`data-b="${i+1}"`)).join('')}</g><g id="rxA"></g>${wv(RX.WY+12,8,'w2',.75)}${wv(RX.WY+34,9,'w1',.9)}<g id="rxS"></g></svg>`}
/* boucle d'affichage : rejoue la chute, puis montre l'objet à poser */
function live(s,my){const g=s.game,box=$('.rdk-sea'),sv=box&&box.querySelector('.rdk-g');if(!sv)return;const E=[...sv.querySelectorAll('[data-b]')],put=(i,p)=>{const e=E[i];if(!e)return;if(!p){e.style.display='none';return}e.style.display='';e.setAttribute('transform',tf(p[0],p[1],p[2]))};
 let vt=sv._v||0;const R=GV.rx,rest=()=>{const r=Object.assign(RAFT(),g.rf||{});put(0,[r.x,r.y,r.a]);if(!R)g.K.forEach((o,i)=>put(i+1,[o.x,o.y,o.a]))};
 const view=top=>{vt+=(Math.min(0,top-30)-vt)*.15;if(Math.abs(Math.min(0,top-30)-vt)<.5)vt=Math.min(0,top-30);GV.rvt=vt;const h=RX.H-vt,w=Math.max(RX.W,h*.93);sv.setAttribute('viewBox',`${((RX.W-w)/2).toFixed(1)} ${vt.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`)};vt=GV.rvt||0;
 const topK=()=>Math.min(RX.WY-60,...g.K.map(o=>o.y-RG[o.k].r));const ga=sv.querySelector('#rxA'),ln=sv.querySelector('#rxL');
 const ghost=(x,a)=>{const k=g.ob,y=rTop(g.K,k,a,x,g.rf);if(!ga.firstChild){ga.innerHTML=obj(k,my?'gh':'gh ot');ln.innerHTML='<line class="rdk-ln"/>'}ga.firstChild.setAttribute('transform',tf(x,y,a));const l=ln.firstChild;l.setAttribute('x1',x);l.setAttribute('x2',x);l.setAttribute('y1',y);l.setAttribute('y2',RX.WY-10);return y-RG[k].r};
 const splash=R=>{/* éclaboussures : là où un objet passe sous l'eau */const G=sv.querySelector('#rxS');R.K.forEach((k,j)=>{const i=j+1;let f=-1;for(let q=1;q<R.F.length;q++)if(R.F[q][i]&&R.F[q][i][1]>RX.WY+14&&(!R.F[q-1][i]||R.F[q-1][i][1]<=RX.WY+14)){f=q;break}if(f>0)(R.sp=R.sp||[]).push([f,R.F[f][i][0],0])});R.sp=R.sp||[];R.G=G};
 if(R&&!R.sp)splash(R);let raf;const tick=now=>{if(!sv.isConnected)return;const t=R?Math.max(0,now-R.t0)/40:1e9,end=!R||t>=R.F.length-1||RM();
  if(!end){const i=Math.floor(t),u=t-i,A=R.F[i],C=R.F[i+1];A.forEach((p,j)=>{const q=C[j];put(j,p&&q?[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u,p[2]+(q[2]-p[2])*u]:p)});view(Math.min(RX.WY-60,...A.slice(1).map((p,j)=>p?p[1]-RG[R.K[j]].r:999)));
   R.sp.forEach(S=>{if(!S[2]&&i>=S[0]){S[2]=1;const G=sv.querySelector('#rxS');if(G){G.insertAdjacentHTML('beforeend',`<g class="rdk-sp" transform="translate(${S[1]} ${RX.WY+12})">${[-34,-18,0,18,34].map((x,q)=>`<circle r="${5-Math.abs(q-2)}" style="--x:${x}px;--y:${-46+Math.abs(x)*.7}px"/>`).join('')}</g>`)}try{ftone([[220,0,.08],[140,.07,.18]])}catch(e){}}})}
  else{if(R&&!R.h){R.h=1;R.F[R.F.length-1].forEach((p,j)=>put(j,p&&(j==0||p[1]<RX.WY+14)?p:0));if(g.res&&!g.res.l)try{ftone([[523,0,.06],[784,.07,.12]])}catch(e){}box.closest('.rdk-w').classList.add('rdy')}else if(R)R.F[R.F.length-1].forEach((p,j)=>put(j,p&&(j==0||p[1]<RX.WY+14)?p:0));else rest();
   if(g.st=='p'){const a=my?GV.ra:g.am||{x:RX.W/2,a:0};const top=ghost(a.x,a.a);view(Math.min(topK(),top))}else view(topK())}
  raf=requestAnimationFrame(tick)};
 if(!R||RM()||(performance.now()-R.t0)/40>=R.F.length-1)box.closest('.rdk-w').classList.add('rdy');tick(performance.now());
 if(!my)return;const aim=()=>gs({x:+GV.ra.x.toFixed(1),a:+GV.ra.a.toFixed(4)}),cl=x=>Math.max(40,Math.min(RX.W-40,x)),rot=d=>{GV.ra.a+=d*Math.PI/12;clearTimeout(GV.rat);GV.rat=setTimeout(aim,350)};
 sv.onpointerdown=e=>{e.preventDefault();const r=sv.getBoundingClientRect(),vb=sv.viewBox.baseVal,q=Math.max(vb.width/r.width,vb.height/r.height),x0=e.clientX,a0=GV.ra.x;try{sv.setPointerCapture(e.pointerId)}catch(_){}/* glisser n'importe où : le doigt ne cache pas l'objet */sv.onpointermove=m=>{GV.ra.x=cl(a0+(m.clientX-x0)*q)};sv.onpointerup=sv.onpointercancel=()=>{sv.onpointermove=sv.onpointerup=sv.onpointercancel=null;aim()}};
 sv.onwheel=e=>{e.preventDefault();rot(e.deltaY>0?1:-1)};
 $$('[data-rr]').forEach(b=>{let t;const d=+b.dataset.rr;b.onpointerdown=e=>{e.preventDefault();rot(d);t=setInterval(()=>b.isConnected?rot(d):clearInterval(t),130)};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>clearInterval(t);b.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();rot(d)}}});
 const go=$('#rxgo');if(go)go.onclick=()=>{clearTimeout(GV.rat);gs({x:+GV.ra.x.toFixed(1),a:+GV.ra.a.toFixed(4),go:1})};
 GV.rkey=e=>{if(!sv.isConnected||/TEXTAREA|INPUT/.test((document.activeElement||{}).tagName||''))return;const k=e.key;if(k=='ArrowLeft'||k=='ArrowRight'){GV.ra.x=cl(GV.ra.x+(k=='ArrowLeft'?-1:1)*(e.shiftKey?1:4));clearTimeout(GV.rat);GV.rat=setTimeout(aim,350)}else if(k=='ArrowUp'||k=='ArrowDown')rot(k=='ArrowUp'?-1:1);else return;e.preventDefault()}}
if(typeof document!='undefined')document.addEventListener('keydown',e=>{if(GV.rkey&&typeof st!='undefined'&&st&&st.game&&st.game.id=='rdx'&&st.game.st=='p'&&st.game.w==meN())GV.rkey(e)});
/* ---------- guide animé ---------- */
const tr=a=>`<svg class="tub" viewBox="0 0 300 180"><g transform="rotate(${a||0} 150 140)"><rect x="60" y="134" width="180" height="12" rx="6" fill="#c98a4b"/></g><rect x="0" y="146" width="300" height="34" fill="#2a8fae" fill-opacity=".8"/></svg>`,tp=(k,s)=>pic(k,s);
GAMES.rdx.tut=[
 {k:'tu_rd1',d:7,s:()=>tr()+TU.mv(150,20,150,103,tp('elephant',66),.6)+TU.e(150,40,TU.pt('+5'),2.2,'p')},
 {k:'tu_rd2',d:7,s:()=>TU.e(55,40,TU.av(0,false),0,'p')+['livre','bain','girafe'].map((k,i)=>TU.e(70+80*i,100,tp(k,52),.4+.3*i,'p')+TU.e(70+80*i,145,TU.cd(['+1','+3','+5'][i]),.5+.3*i,'p')).join('')+TU.e(150,40,'😈 →',1.8,'p')+TU.e(245,40,TU.av(1,false),2.2,'p')},
 {k:'tu_rd3',d:7,s:()=>tr()+TU.mv(60,50,190,50,tp('canard',52),.5,'o','--o:2.3s')+TU.mv(190,50,190,110,tp('canard',52),2.3,'','--op0:0')+TU.e(110,22,'👆 ↔',.5,'p')+TU.e(220,22,'↻',1.3,'p')},
 {k:'tu_rd4',d:7,s:()=>tr(8)+TU.mv(190,104,262,170,tp('piano',52),1,'o','--o:2s')+TU.mv(140,108,240,172,tp('caisse',36),1.3,'o','--o:2.4s')+TU.e(255,130,'💦',2.1,'p big')+TU.e(150,40,TU.cd('−2 · −2','no'),2.6,'p')}];
if(typeof document!='undefined'){const c=document.createElement('style');c.id='rdx-css';c.textContent=`
.rdk-g,.rdk-p{overflow:visible}.rdk-g .rdk-o,.rdk-p{stroke:#2b1d16;stroke-width:2;stroke-linejoin:round}.rdk-sea{position:relative;max-width:560px;margin:6px auto;border-radius:18px;overflow:hidden;background:linear-gradient(#bfe9f5,#eafaf6 70%)}[data-theme=dark] .rdk-sea{background:linear-gradient(#17395a,#2a6a86 75%)}
.rdk-g{display:block;width:100%;height:clamp(200px,100vh - 500px,540px);height:clamp(200px,100dvh - 500px,540px);touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}.rdk-g:active{cursor:grabbing}
.rdk-wv{stroke:none}.rdk-wv.w1{fill:#2a8fae;animation:rdk-w 5s linear infinite}.rdk-wv.w2{fill:#1f7896;animation:rdk-w 3.600s linear infinite reverse}@keyframes rdk-w{to{transform:translateX(80px)}}
.rdk-o.gh{opacity:.95;filter:drop-shadow(0 4px 5px #0005)}.rdk-o.ot{opacity:.65}.rdk-ln{stroke:#fff;stroke-width:2;stroke-dasharray:3 7;stroke-linecap:round}
.rdk-sp circle{fill:#fff;animation:rdk-sp .7s ease-out both}@keyframes rdk-sp{60%{transform:translate(var(--x),var(--y));opacity:1}to{transform:translate(calc(var(--x)*1.3),10px);opacity:0}}
.rdk-m{font:600 17px/1.3 Fredoka,Nunito,Rubik,sans-serif;margin:0 0 4px}.rdk-v,.rdk-c b{background:#2aa36b;color:#fff;border-radius:99px;padding:1px 9px;font:800 13px/1.5 Nunito,Rubik,sans-serif}
.rdk-r{margin:8px 0 2px;font-weight:800;min-height:24px;opacity:0;transition:opacity .25s}.rdy .rdk-r{opacity:1}.rdk-r b{font:600 18px Fredoka,Nunito,Rubik,sans-serif}.rdk-r.good b{color:var(--okt)}.rdk-r.bad b{color:var(--bad,#d9534f)}
.rdk-c{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}.gw .rdk-c button{display:grid;justify-items:center;gap:4px;padding:10px 4px;border-radius:14px;min-width:0}.rdk-c span{font:700 13px/1.15 Nunito,Rubik,sans-serif;overflow-wrap:anywhere}
.rdk-b{display:flex;justify-content:center;gap:10px;margin:10px 0}.gw .rdk-b button{min-height:52px;touch-action:none}.gw .rdk-b [data-rr]{flex:none;width:clamp(48px,16vw,60px);padding:0;font-size:25px;line-height:1}.rdk-c .rdk-p{overflow:hidden}.gw .rdk-b .pri{flex:1;min-width:0;padding-inline:8px;white-space:nowrap;max-width:240px;touch-action:manipulation}
.rdk-s{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:10px}.rdk-s>span{display:inline-flex;align-items:center;gap:5px;max-width:170px;padding:4px 10px;border-radius:99px;background:var(--paper2);border:2px solid transparent;font-weight:700;font-size:13.5px}.rdk-s>span>span:nth-child(2){overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rdk-s .cu{border-color:var(--gold,#e8a33a)}.rdk-s b{font:700 15px Fredoka,Nunito,Rubik,sans-serif}
.rdk-o1,.rdy .rdk-o0{display:none}.rdy .rdk-o1{display:inline}
.rdk-t{display:grid;gap:6px;margin:12px 0}.rdk-t>div{display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:12px;background:var(--paper2);text-align:start}.rdk-t i{font-style:normal;font-size:24px}.rdk-t small{display:block;color:var(--mut)}
@media(prefers-reduced-motion:reduce){.rdk-wv,.rdk-sp circle{animation:none}}
@media(orientation:landscape) and (max-height:480px){.rdk-g{height:56vh}.rdk-w{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:4px 14px;align-content:start}.rdk-w>*{grid-column:2}.rdk-w>.rdk-sea{grid-column:1;grid-row:1/9;width:100%;margin:0;align-self:start}.rdk-c button{padding:6px 2px}.gw .rdk-b{gap:6px;margin:4px 0}}
`;document.head.appendChild(c)}
})();
