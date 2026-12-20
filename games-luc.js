/* =====================================================================
   🏮 LES LUCIOLES — fiche (coopératif long, 2 à 8, ~1 h ou ~2 h)
   Forêt de 61 hexagones ; l'ombre avance chaque nuit dans le sens du vent (connu 3 nuits à l'avance), depuis les puits 🕳️
     et les cases déjà sombres. Tout le monde joue en même temps, en direct (actions visibles), « annuler » tant que
     personne n'a joué depuis. Village à 3 d'ombre = perdu (−1 ❤️). Bêtes perdues à ramener au village.
   4 ou 8 forêts de 10 jours ; bénédiction votée entre deux forêts. Équilibre : .sim/luc_sim.js. Sauvegarde : terra:luc.
   ===================================================================== */
(function(){
const W=window,GAMES=W.GAMES,GI18N=W.GI18N,GT=W.GT,X=W.GKit;if(!GAMES||!X)return;
const {gWait,gs,meN,DT,dl,GV,TU}=X;
const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const TX={
"fr": {
"n_luc": "Les Lucioles",
"d_luc": "Ensemble, repoussez l'ombre qui envahit la forêt",
"r_luc": "L'ombre avance chaque nuit avec le vent, et l'on sait d'avance où elle ira. Protégez les villages et ramenez les petites bêtes perdues, en vous organisant à voix haute.",
"coop_luc": "Lumière gardée",
"lg_lucW": "La forêt brille encore grâce à {a} et aux autres",
"lucLT": "Durée",
"lucL": "Grande veillée, 8 forêts, environ 2 h",
"lucL0": "Veillée, 4 forêts, environ 1 h",
"lucLD": "La partie est gardée : vous pouvez l'arrêter et la reprendre un autre jour",
"lcRsD": "Votre veillée vous attend depuis le {d} (forêt {a} sur {b}).",
"lcMap": "Forêt",
"lcGo": "Aller ici",
"lcWd": "Vent cette nuit",
"lcV": "Une bénédiction pour la forêt suivante",
"lcVh": "La majorité choisit, et ça dure jusqu'au bout",
"lcB_ap": "Un pas de plus chaque jour, pour tout le monde",
"lcB_lt": "Les lanternes brillent 5 nuits",
"lcB_sd": "Chacun peut porter 5 graines",
"lcB_s2": "Deux graines d'avance pour chacun",
"lcB_fl": "Les fleurs repoussent dès le lendemain",
"lcB_cl": "Le balai magique : nettoyer retire 2 ombres",
"lcSv": "sauvé par {n} !",
"lcVl": "Villages tombés dans l'ombre : {v}",
"lcLs": "perdu dans le noir",
"lcNw": "Nouvelles petites bêtes égarées : {v}",
"lcCalm": "Une nuit calme",
"lcOver": "L'ombre a gagné cette fois",
"lcEnd": "L'aube se lève ! Villages debout : {v}",
"lcCl": "Nettoyer l'ombre ici",
"lcPk": "Cueillir une graine",
"lcPkW": "La fleur repousse ({v} 🌙)",
"lcLt": "Allumer une lanterne",
"lcSe": "Boucher le puits d'ombre ({a}/{b})",
"lcGv": "Donner une graine à {n}",
"lcUn": "Annuler",
"lcOk": "Finir ma journée",
"lcLook": "Les lucioles s'activent",
"lcHi": "Touche une case voisine pour avancer",
"lcNoAp": "Plus de pas aujourd'hui : aide les autres à voix haute",
"lcAp": "Pas du jour",
"lcSd": "Graines",
"lcFc": "sera noire cette nuit",
"lcPr": "protège autour d'elle",
"lcH": "Prépare la nuit avec les autres",
"lcFs": "petites bêtes sauvées",
"lcFv": "villages gardés à l'aube",
"tu_lc1": "Chaque nuit, l'ombre suit le vent. Le vent des prochaines nuits est connu.",
"tu_lc2": "Le jour, tout le monde joue en même temps : nettoyer, cueillir, éclairer",
"tu_lc3": "Une lanterne arrête l'ombre autour d'elle pendant 3 nuits",
"tu_lc4": "Une petite bête perdue suit la luciole qui passe. Au village, elle est sauvée.",
"tu_lc5": "À deux graines, bouchez un puits d'ombre pour de bon"
},
"en": {
"n_luc": "The Fireflies",
"d_luc": "Together, push back the darkness creeping over the forest",
"r_luc": "Each night the darkness moves with the wind, and you know in advance where it will go. Protect the villages and bring the lost little animals home, planning out loud.",
"coop_luc": "Light kept",
"lg_lucW": "The forest still glows thanks to {a} and friends",
"lucLT": "Length",
"lucL": "Long vigil, 8 forests, about 2 h",
"lucL0": "Vigil, 4 forests, about 1 h",
"lucLD": "The game is saved: you can stop and pick it up another day",
"lcRsD": "Your vigil has been waiting since {d} (forest {a} of {b}).",
"lcMap": "Forest",
"lcGo": "Go here",
"lcWd": "Wind tonight",
"lcV": "A blessing for the next forest",
"lcVh": "The majority chooses, and it lasts to the end",
"lcB_ap": "One more step each day, for everyone",
"lcB_lt": "Lanterns shine for 5 nights",
"lcB_sd": "Everyone can carry 5 seeds",
"lcB_s2": "Two extra seeds for everyone",
"lcB_fl": "Flowers grow back the next day",
"lcB_cl": "Magic broom: cleaning removes 2 darkness",
"lcSv": "saved by {n}!",
"lcVl": "Villages lost to darkness: {v}",
"lcLs": "lost in the dark",
"lcNw": "New lost little animals: {v}",
"lcCalm": "A quiet night",
"lcOver": "The darkness won this time",
"lcEnd": "Dawn breaks! Villages standing: {v}",
"lcCl": "Clear the darkness here",
"lcPk": "Pick a seed",
"lcPkW": "The flower is regrowing ({v} 🌙)",
"lcLt": "Light a lantern",
"lcSe": "Seal the shadow well ({a}/{b})",
"lcGv": "Give a seed to {n}",
"lcUn": "Undo",
"lcOk": "End my day",
"lcLook": "The fireflies are busy",
"lcHi": "Tap a neighbouring space to move",
"lcNoAp": "No steps left today: help the others out loud",
"lcAp": "Steps today",
"lcSd": "Seeds",
"lcFc": "goes black tonight",
"lcPr": "protects around it",
"lcH": "Get ready for the night together",
"lcFs": "little animals saved",
"lcFv": "villages kept at dawn",
"tu_lc1": "Each night, the darkness follows the wind. The coming nights' wind is known.",
"tu_lc2": "By day everyone plays at once: clear, pick, light up",
"tu_lc3": "A lantern stops the darkness around it for 3 nights",
"tu_lc4": "A lost little animal follows the firefly that comes by. At the village, it's safe.",
"tu_lc5": "With two seeds, seal a shadow well for good"
},
"es": {
"n_luc": "Las Luciérnagas",
"d_luc": "Juntos, haced retroceder la sombra que invade el bosque",
"r_luc": "Cada noche la sombra avanza con el viento, y se sabe de antemano adónde irá. Proteged los pueblos y llevad a casa a los animalitos perdidos, organizándoos en voz alta.",
"coop_luc": "Luz guardada",
"lg_lucW": "El bosque aún brilla gracias a {a} y compañía",
"lucLT": "Duración",
"lucL": "Gran vigilia, 8 bosques, unas 2 h",
"lucL0": "Vigilia, 4 bosques, alrededor de 1 h",
"lucLD": "La partida se guarda: podéis parar y seguir otro día",
"lcRsD": "Vuestra vigilia os espera desde el {d} (bosque {a} de {b}).",
"lcMap": "Bosque",
"lcGo": "Ir aquí",
"lcWd": "Viento esta noche",
"lcV": "Una bendición para el próximo bosque",
"lcVh": "Elige la mayoría, y dura hasta el final",
"lcB_ap": "Un paso más cada día, para todos",
"lcB_lt": "Los faroles brillan 5 noches",
"lcB_sd": "Cada uno puede llevar 5 semillas",
"lcB_s2": "Dos semillas extra para cada uno",
"lcB_fl": "Las flores rebrotan al día siguiente",
"lcB_cl": "Escoba mágica: limpiar quita 2 sombras",
"lcSv": "¡salvado por {n}!",
"lcVl": "Pueblos perdidos en la sombra: {v}",
"lcLs": "perdido en la oscuridad",
"lcNw": "Nuevos animalitos perdidos: {v}",
"lcCalm": "Una noche tranquila",
"lcOver": "Esta vez ganó la sombra",
"lcEnd": "¡Amanece! Pueblos en pie: {v}",
"lcCl": "Limpiar la sombra aquí",
"lcPk": "Recoger una semilla",
"lcPkW": "La flor rebrota ({v} 🌙)",
"lcLt": "Encender un farol",
"lcSe": "Tapar el pozo de sombra ({a}/{b})",
"lcGv": "Dar una semilla a {n}",
"lcUn": "Deshacer",
"lcOk": "Terminar mi día",
"lcLook": "Las luciérnagas se afanan",
"lcHi": "Toca una casilla vecina para avanzar",
"lcNoAp": "No te quedan pasos hoy: ayuda a los demás de viva voz",
"lcAp": "Pasos de hoy",
"lcSd": "Semillas",
"lcFc": "quedará negra esta noche",
"lcPr": "protege alrededor",
"lcH": "Preparad la noche juntos",
"lcFs": "animalitos salvados",
"lcFv": "pueblos salvados al amanecer",
"tu_lc1": "Cada noche, la sombra sigue al viento. Se conoce el viento de las próximas noches.",
"tu_lc2": "De día todos juegan a la vez: limpiar, recoger, iluminar",
"tu_lc3": "Un farol detiene la sombra a su alrededor durante 3 noches",
"tu_lc4": "Un animalito perdido sigue a la luciérnaga que pasa. En el pueblo, está a salvo.",
"tu_lc5": "Con dos semillas, tapad un pozo de sombra para siempre"
},
"it": {
"n_luc": "Le Lucciole",
"d_luc": "Insieme, respingete l'ombra che invade la foresta",
"r_luc": "Ogni notte l'ombra avanza col vento, e si sa in anticipo dove andrà. Proteggete i villaggi e riportate a casa gli animaletti smarriti, organizzandovi a voce.",
"coop_luc": "Luce custodita",
"lg_lucW": "La foresta brilla ancora grazie a {a} e compagnia",
"lucLT": "Durata",
"lucL": "Grande veglia, 8 foreste, circa 2 h",
"lucL0": "Veglia, 4 foreste, circa 1 h",
"lucLD": "La partita viene salvata: potete fermarvi e riprenderla un altro giorno",
"lcRsD": "La vostra veglia vi aspetta dal {d} (foresta {a} di {b}).",
"lcMap": "Foresta",
"lcGo": "Vai qui",
"lcWd": "Vento stanotte",
"lcV": "Una benedizione per la prossima foresta",
"lcVh": "Sceglie la maggioranza, e dura fino alla fine",
"lcB_ap": "Un passo in più ogni giorno, per tutti",
"lcB_lt": "Le lanterne brillano 5 notti",
"lcB_sd": "Ognuno può portare 5 semi",
"lcB_s2": "Due semi in più a testa",
"lcB_fl": "I fiori ricrescono il giorno dopo",
"lcB_cl": "Scopa magica: pulire toglie 2 ombre",
"lcSv": "salvato da {n}!",
"lcVl": "Villaggi caduti nell'ombra: {v}",
"lcLs": "perso nel buio",
"lcNw": "Nuovi animaletti smarriti: {v}",
"lcCalm": "Una notte tranquilla",
"lcOver": "Stavolta ha vinto l'ombra",
"lcEnd": "Sorge l'alba! Villaggi in piedi: {v}",
"lcCl": "Pulire l'ombra qui",
"lcPk": "Cogliere un seme",
"lcPkW": "Il fiore ricresce ({v} 🌙)",
"lcLt": "Accendere una lanterna",
"lcSe": "Chiudere il pozzo d'ombra ({a}/{b})",
"lcGv": "Dare un seme a {n}",
"lcUn": "Annulla",
"lcOk": "Finire la mia giornata",
"lcLook": "Le lucciole sono all'opera",
"lcHi": "Tocca una casella vicina per spostarti",
"lcNoAp": "Niente più passi oggi: aiuta gli altri a voce",
"lcAp": "Passi di oggi",
"lcSd": "Semi",
"lcFc": "diventerà nera stanotte",
"lcPr": "protegge intorno",
"lcH": "Preparate la notte insieme",
"lcFs": "animaletti salvati",
"lcFv": "villaggi salvati all'alba",
"tu_lc1": "Ogni notte l'ombra segue il vento. Il vento delle prossime notti è noto.",
"tu_lc2": "Di giorno tutti giocano insieme: pulire, cogliere, illuminare",
"tu_lc3": "Una lanterna ferma l'ombra intorno a sé per 3 notti",
"tu_lc4": "Un animaletto smarrito segue la lucciola che passa. Al villaggio è salvo.",
"tu_lc5": "Con due semi chiudete per sempre un pozzo d'ombra"
},
"de": {
"n_luc": "Die Glühwürmchen",
"d_luc": "Drängt gemeinsam die Dunkelheit zurück, die den Wald überzieht",
"r_luc": "Jede Nacht zieht die Dunkelheit mit dem Wind weiter, und man weiß vorher, wohin. Schützt die Dörfer und bringt die verirrten Tierchen heim – sprecht euch laut ab.",
"coop_luc": "Bewahrtes Licht",
"lg_lucW": "Der Wald leuchtet noch dank {a} und den anderen",
"lucLT": "Dauer",
"lucL": "Lange Nachtwache, 8 Wälder, etwa 2 Std.",
"lucL0": "Nachtwache, 4 Wälder, etwa 1 Std.",
"lucLD": "Die Partie wird gespeichert: Ihr könnt aufhören und an einem anderen Tag weiterspielen",
"lcRsD": "Eure Nachtwache wartet seit dem {d} (Wald {a} von {b}).",
"lcMap": "Wald",
"lcGo": "Hierhin gehen",
"lcWd": "Wind heute Nacht",
"lcV": "Ein Segen für den nächsten Wald",
"lcVh": "Die Mehrheit wählt, und es gilt bis zum Schluss",
"lcB_ap": "Ein Schritt mehr pro Tag, für alle",
"lcB_lt": "Laternen leuchten 5 Nächte",
"lcB_sd": "Jeder kann 5 Samen tragen",
"lcB_s2": "Zwei Samen extra für alle",
"lcB_fl": "Blumen wachsen am nächsten Tag nach",
"lcB_cl": "Zauberbesen: Putzen entfernt 2 Dunkelheit",
"lcSv": "gerettet von {n}!",
"lcVl": "An die Dunkelheit verlorene Dörfer: {v}",
"lcLs": "in der Dunkelheit verloren",
"lcNw": "Neue verirrte Tierchen: {v}",
"lcCalm": "Eine ruhige Nacht",
"lcOver": "Diesmal hat die Dunkelheit gewonnen",
"lcEnd": "Der Morgen graut! Stehende Dörfer: {v}",
"lcCl": "Hier die Dunkelheit wegputzen",
"lcPk": "Einen Samen pflücken",
"lcPkW": "Die Blume wächst nach ({v} 🌙)",
"lcLt": "Eine Laterne anzünden",
"lcSe": "Den Schattenbrunnen verschließen ({a}/{b})",
"lcGv": "{n} einen Samen geben",
"lcUn": "Rückgängig",
"lcOk": "Meinen Tag beenden",
"lcLook": "Die Glühwürmchen sind fleißig",
"lcHi": "Tippe auf ein Nachbarfeld, um weiterzugehen",
"lcNoAp": "Heute keine Schritte mehr: hilf den anderen mit Worten",
"lcAp": "Schritte heute",
"lcSd": "Samen",
"lcFc": "wird heute Nacht schwarz",
"lcPr": "schützt ringsum",
"lcH": "Bereitet gemeinsam die Nacht vor",
"lcFs": "gerettete Tierchen",
"lcFv": "bei Tagesanbruch bewahrte Dörfer",
"tu_lc1": "Jede Nacht folgt die Dunkelheit dem Wind. Der Wind der nächsten Nächte ist bekannt.",
"tu_lc2": "Tagsüber spielen alle gleichzeitig: putzen, pflücken, beleuchten",
"tu_lc3": "Eine Laterne hält die Dunkelheit ringsum 3 Nächte lang auf",
"tu_lc4": "Ein verirrtes Tierchen folgt dem Glühwürmchen, das vorbeikommt. Im Dorf ist es sicher.",
"tu_lc5": "Mit zwei Samen verschließt ihr einen Schattenbrunnen für immer"
},
"ru": {
"n_luc": "Светлячки",
"d_luc": "Вместе отгоняйте тьму, наползающую на лес",
"r_luc": "Каждую ночь тьма движется с ветром, и заранее известно, куда. Защищайте деревни и возвращайте домой потерявшихся зверят, договариваясь вслух.",
"coop_luc": "Сохранённый свет",
"lg_lucW": "Лес всё ещё светится благодаря {a} и остальным",
"lucLT": "Длительность",
"lucL": "Долгое бдение, 8 лесов, около 2 ч",
"lucL0": "Бдение, 4 леса, около 1 ч",
"lucLD": "Игра сохраняется: можно прерваться и продолжить в другой день",
"lcRsD": "Ваше бдение ждёт вас с {d} (лес {a} из {b}).",
"lcMap": "Лес",
"lcGo": "Идти сюда",
"lcWd": "Ветер этой ночью",
"lcV": "Благословение для следующего леса",
"lcVh": "Выбирает большинство, и это до конца игры",
"lcB_ap": "На шаг больше каждый день, для всех",
"lcB_lt": "Фонари горят 5 ночей",
"lcB_sd": "Каждый может нести 5 семян",
"lcB_s2": "По два семени каждому",
"lcB_fl": "Цветы отрастают на следующий день",
"lcB_cl": "Волшебная метла: уборка снимает 2 тьмы",
"lcSv": "спас(ла) {n}!",
"lcVl": "Деревень поглотила тьма: {v}",
"lcLs": "потерялись во тьме",
"lcNw": "Новые потерявшиеся зверята: {v}",
"lcCalm": "Спокойная ночь",
"lcOver": "На этот раз победила тьма",
"lcEnd": "Рассвет! Уцелевших деревень: {v}",
"lcCl": "Убрать тьму здесь",
"lcPk": "Собрать семя",
"lcPkW": "Цветок отрастает ({v} 🌙)",
"lcLt": "Зажечь фонарь",
"lcSe": "Запечатать колодец тьмы ({a}/{b})",
"lcGv": "Дать семя: {n}",
"lcUn": "Отменить",
"lcOk": "Закончить свой день",
"lcLook": "Светлячки за работой",
"lcHi": "Коснись соседней клетки, чтобы пройти",
"lcNoAp": "Шаги на сегодня кончились: помогай остальным советом",
"lcAp": "Шаги на сегодня",
"lcSd": "Семена",
"lcFc": "почернеет этой ночью",
"lcPr": "защищает вокруг",
"lcH": "Готовьтесь к ночи вместе",
"lcFs": "спасённых зверят",
"lcFv": "деревень сохранено к рассвету",
"tu_lc1": "Каждую ночь тьма следует за ветром. Ветер на ближайшие ночи известен.",
"tu_lc2": "Днём все ходят одновременно: убирают, собирают, освещают",
"tu_lc3": "Фонарь сдерживает тьму вокруг себя 3 ночи",
"tu_lc4": "Потерявшийся зверёк идёт за светлячком. В деревне он спасён.",
"tu_lc5": "Двумя семенами можно навсегда запечатать колодец тьмы"
},
"zh": {
"n_luc": "萤火虫",
"d_luc": "齐心协力，驱散吞噬森林的黑暗",
"r_luc": "黑暗每晚随风推进，走向事先可知。守护村庄，把迷路的小动物送回家，大家要边说边配合。",
"coop_luc": "守住的光",
"lg_lucW": "多亏{a}和伙伴们，森林依然闪亮",
"lucLT": "时长",
"lucL": "长夜守护，8片森林，约2小时",
"lucL0": "守夜，4片森林，约1小时",
"lucLD": "进度会保存：可以先停下，改天再继续",
"lcRsD": "你们的守夜从{d}起就在等你们（第{a}片森林，共{b}片）。",
"lcMap": "森林",
"lcGo": "去这里",
"lcWd": "今晚的风",
"lcV": "为下一片森林选一份祝福",
"lcVh": "少数服从多数，效果持续到最后",
"lcB_ap": "每人每天多走一步",
"lcB_lt": "灯笼能亮5夜",
"lcB_sd": "每人可携带5颗种子",
"lcB_s2": "每人先得两颗种子",
"lcB_fl": "花第二天就重新长出来",
"lcB_cl": "魔法扫帚：清扫一次去除2层黑暗",
"lcSv": "被{n}救回来了！",
"lcVl": "被黑暗吞没的村庄：{v}",
"lcLs": "迷失在黑暗中",
"lcNw": "新的迷路小动物：{v}",
"lcCalm": "平静的一夜",
"lcOver": "这次黑暗赢了",
"lcEnd": "天亮了！幸存的村庄：{v}",
"lcCl": "清扫这里的黑暗",
"lcPk": "采一颗种子",
"lcPkW": "花正在重新长出（{v} 🌙）",
"lcLt": "点亮灯笼",
"lcSe": "封住暗影井（{a}/{b}）",
"lcGv": "给{n}一颗种子",
"lcUn": "撤销",
"lcOk": "结束我的一天",
"lcLook": "萤火虫们正在忙碌",
"lcHi": "点相邻的格子前进",
"lcNoAp": "今天没有步数了：出声帮帮大家吧",
"lcAp": "今日步数",
"lcSd": "种子",
"lcFc": "今晚会变黑",
"lcPr": "守护周围",
"lcH": "和大家一起为夜晚做准备",
"lcFs": "只小动物获救",
"lcFv": "座村庄撑到黎明",
"tu_lc1": "黑暗每晚随风移动，接下来几晚的风向都已知",
"tu_lc2": "白天大家同时行动：清扫、采集、点灯",
"tu_lc3": "灯笼能挡住周围的黑暗3夜",
"tu_lc4": "迷路的小动物会跟着路过的萤火虫，到了村庄就得救了",
"tu_lc5": "用两颗种子，永久封住一口暗影井"
},
"he": {
"n_luc": "הגחליליות",
"d_luc": "יחד, הודפים את החושך שמשתלט על היער",
"r_luc": "בכל לילה החושך מתקדם עם הרוח, ויודעים מראש לאן. מגינים על הכפרים ומחזירים הביתה חיות קטנות שאבדו, ומתאמים בקול.",
"coop_luc": "אור שנשמר",
"lg_lucW": "היער עדיין זוהר בזכות {a} והחברים",
"lucLT": "אורך",
"lucL": "משמרת ארוכה, 8 יערות, כשעתיים",
"lucL0": "משמרת, 4 יערות, כשעה",
"lucLD": "המשחק נשמר: אפשר לעצור ולהמשיך ביום אחר",
"lcRsD": "המשמרת שלכם מחכה מאז {d} (יער {a} מתוך {b}).",
"lcMap": "יער",
"lcGo": "ללכת לכאן",
"lcWd": "הרוח הלילה",
"lcV": "ברכה ליער הבא",
"lcVh": "הרוב בוחר, וזה נשאר עד הסוף",
"lcB_ap": "צעד נוסף בכל יום, לכולם",
"lcB_lt": "הפנסים דולקים 5 לילות",
"lcB_sd": "כל אחד יכול לשאת 5 זרעים",
"lcB_s2": "שני זרעים נוספים לכל אחד",
"lcB_fl": "הפרחים צומחים מחדש למחרת",
"lcB_cl": "מטאטא קסם: ניקוי מסיר 2 חושך",
"lcSv": "ניצל בזכות {n}!",
"lcVl": "כפרים שנבלעו בחושך: {v}",
"lcLs": "אבדו בחושך",
"lcNw": "חיות קטנות חדשות שאבדו: {v}",
"lcCalm": "לילה שקט",
"lcOver": "הפעם החושך ניצח",
"lcEnd": "השחר עולה! כפרים שנשארו: {v}",
"lcCl": "לנקות כאן את החושך",
"lcPk": "לקטוף זרע",
"lcPkW": "הפרח צומח מחדש ({v} 🌙)",
"lcLt": "להדליק פנס",
"lcSe": "לאטום את באר הצל ({a}/{b})",
"lcGv": "לתת זרע ל{n}",
"lcUn": "לבטל",
"lcOk": "לסיים את היום שלי",
"lcLook": "הגחליליות עובדות",
"lcHi": "נוגעים במשבצת סמוכה כדי להתקדם",
"lcNoAp": "נגמרו הצעדים להיום: אפשר לעזור לאחרים בקול",
"lcAp": "צעדים להיום",
"lcSd": "זרעים",
"lcFc": "תהפוך שחורה הלילה",
"lcPr": "מגן סביבו",
"lcH": "מתכוננים יחד ללילה",
"lcFs": "חיות קטנות ניצלו",
"lcFv": "כפרים ששרדו עד השחר",
"tu_lc1": "בכל לילה החושך הולך עם הרוח. הרוח של הלילות הבאים ידועה.",
"tu_lc2": "ביום כולם משחקים יחד: מנקים, קוטפים, מאירים",
"tu_lc3": "פנס עוצר את החושך סביבו ל-3 לילות",
"tu_lc4": "חיה קטנה שאבדה הולכת אחרי הגחלילית שעוברת. בכפר היא ניצלת.",
"tu_lc5": "בשני זרעים אוטמים באר צל לתמיד"
},
"pt": {
"n_luc": "Os Vaga-lumes",
"d_luc": "Juntos, façam recuar a sombra que invade a floresta",
"r_luc": "A cada noite a sombra avança com o vento, e sabe-se antes para onde vai. Protejam as aldeias e levem para casa os bichinhos perdidos, combinando em voz alta.",
"coop_luc": "Luz guardada",
"lg_lucW": "A floresta ainda brilha graças a {a} e companhia",
"lucLT": "Duração",
"lucL": "Grande vigília, 8 florestas, cerca de 2 h",
"lucL0": "Vigília, 4 florestas, cerca de 1 h",
"lucLD": "A partida fica salva: vocês podem parar e continuar outro dia",
"lcRsD": "Sua vigília espera vocês desde {d} (floresta {a} de {b}).",
"lcMap": "Floresta",
"lcGo": "Ir para cá",
"lcWd": "Vento esta noite",
"lcV": "Uma bênção para a próxima floresta",
"lcVh": "A maioria escolhe, e vale até o fim",
"lcB_ap": "Um passo a mais por dia, para todos",
"lcB_lt": "As lanternas brilham 5 noites",
"lcB_sd": "Cada um pode levar 5 sementes",
"lcB_s2": "Duas sementes a mais para cada um",
"lcB_fl": "As flores voltam a crescer no dia seguinte",
"lcB_cl": "Vassoura mágica: limpar tira 2 sombras",
"lcSv": "salvo por {n}!",
"lcVl": "Aldeias perdidas na sombra: {v}",
"lcLs": "perdido no escuro",
"lcNw": "Novos bichinhos perdidos: {v}",
"lcCalm": "Uma noite tranquila",
"lcOver": "Desta vez a sombra venceu",
"lcEnd": "Amanhece! Aldeias de pé: {v}",
"lcCl": "Limpar a sombra aqui",
"lcPk": "Colher uma semente",
"lcPkW": "A flor está crescendo ({v} 🌙)",
"lcLt": "Acender uma lanterna",
"lcSe": "Tampar o poço de sombra ({a}/{b})",
"lcGv": "Dar uma semente a {n}",
"lcUn": "Desfazer",
"lcOk": "Terminar meu dia",
"lcLook": "Os vaga-lumes estão ocupados",
"lcHi": "Toque numa casa vizinha para avançar",
"lcNoAp": "Sem passos hoje: ajude os outros em voz alta",
"lcAp": "Passos de hoje",
"lcSd": "Sementes",
"lcFc": "ficará preta esta noite",
"lcPr": "protege em volta",
"lcH": "Preparem a noite juntos",
"lcFs": "bichinhos salvos",
"lcFv": "aldeias guardadas ao amanhecer",
"tu_lc1": "A cada noite a sombra segue o vento. O vento das próximas noites é conhecido.",
"tu_lc2": "De dia todos jogam ao mesmo tempo: limpar, colher, iluminar",
"tu_lc3": "Uma lanterna barra a sombra em volta dela por 3 noites",
"tu_lc4": "Um bichinho perdido segue o vaga-lume que passa. Na aldeia, está salvo.",
"tu_lc5": "Com duas sementes, tampem um poço de sombra para sempre"
}
};
for(const l in TX)if(GI18N[l])Object.assign(GI18N[l].ui,TX[l]);
/* ---------- règles pures (sans DOM) ---------- */
/* forêt : 61 hexagones (rayon 4). Cases : 0 bois · 1 village 🏡 · 2 fleur 🌼 · 3 rocher 🪨 · 4 puits d'ombre 🕳️ · 5 ruine */
const LR=4,LH=[];for(let r=-LR;r<=LR;r++)for(let q=Math.max(-LR,-LR-r);q<=Math.min(LR,LR-r);q++)LH.push([q,r]);
const LN=LH.length,LC=LH.findIndex(h=>!h[0]&&!h[1]),LDIR=[[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]];
const lAt=(q,r)=>LH.findIndex(h=>h[0]==q&&h[1]==r),lD=(i,j)=>{const q=LH[i][0]-LH[j][0],r=LH[i][1]-LH[j][1];return Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r))};
const LS=LH.map(([q,r])=>LDIR.map(([a,b])=>lAt(q+a,r+b))),LV=LS.map(a=>a.filter(j=>j>=0));
const LM={APn:[5,5,5,5,4,4,3,3,3],S0:3,SN:.8,SC:1,TH:1,T:1,AP:4,SD:3,LT:3,FL:3,SE:2};
const lSh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* lanternes : protègent leur case et les voisines */
const lSafe=(g,i)=>g.m[i]==3||g.lt[i]>0||LV[i].some(j=>g.lt[j]>0);
/* nouveau chapitre : la carte change, la difficulté monte */
function lChap(g,names){const c=g.ch,n=names.length,m=Array(LN).fill(0),dk=Array(LN).fill(0),free=()=>LH.map((_,i)=>i).filter(i=>!m[i]);
 const V=[LC,...lSh(LH.map((_,i)=>i).filter(i=>lD(i,LC)==2)).filter((x,k,a)=>a.slice(0,k).every(y=>lD(x,y)>=3)).slice(0,2+(n>4?1:0))];V.forEach(i=>m[i]=1);
 const nS=Math.min(9,LM.S0+Math.floor(n*LM.SN)+Math.floor(c*LM.SC));lSh(LH.map((_,i)=>i).filter(i=>lD(i,LC)==LR)).filter((x,k,a)=>a.slice(0,k).every(y=>lD(x,y)>=(nS>7?2:3))).slice(0,nS).forEach(i=>{m[i]=4;dk[i]=3});
 lSh(free().filter(i=>lD(i,LC)>=1)).slice(0,4+n).forEach(i=>m[i]=2);lSh(free().filter(i=>lD(i,LC)>=2)).slice(0,3).forEach(i=>m[i]=3);
 g.m=m;g.dk=dk;g.lt=Array(LN).fill(0);g.fl=Array(LN).fill(0);g.se=Array(LN).fill(0);g.day=0;g.cr=[];g.dn=0;
 g.w=[...Array(g.D+3)].map((_,i)=>i?null:Math.random()*6|0);for(let i=1;i<g.w.length;i++)g.w[i]=(g.w[i-1]+[0,0,1,5,1,5][Math.random()*6|0])%6;/* le vent tourne doucement */
 /* petites bêtes perdues : une tous les deux jours, au bord, connue un jour à l'avance */
 g.cq=[...Array(g.D)].map((_,d)=>d%2==1?lSh(LH.map((_,i)=>i).filter(i=>lD(i,LC)>=3&&m[i]!=4&&m[i]!=3)).slice(0,Math.ceil(n/3)):[]);
 /* l'ombre a déjà avancé un peu : deux nuits « à blanc » */for(let k=0;k<2;k++)lSpread(g,g.w[0]);
 names.forEach((p,k)=>{g.p[p]={...(g.p[p]||{sd:1}),c:V[k%V.length],ap:g.AP,cr:null}})}
function lNew(g,names,nCh){g.nc=nCh;g.ch=0;g.D=10;g.AP=LM.APn[Math.min(8,names.length)];g.hp=3;g.sv=0;g.lost=0;g.vl=0;g.p={};g.pk=[];g.lg=[];lChap(g,names)}
/* l'ombre avance d'un pas dans le sens du vent (rien ne passe une case protégée) */
function lSpread(g,w){const add=Array(LN).fill(0),fan=g.ch>=1?[w,(w+1)%6,(w+5)%6]:[w,(w+1)%6];
 g.dk.forEach((x,i)=>{const src=g.m[i]==4&&!g.se[i];if(src)fan.forEach(d=>{const j=LS[i][d];if(j>=0&&!lSafe(g,j))add[j]++});else if(x>=LM.T){const j=LS[i][w];if(j>=0&&!lSafe(g,j))add[j]++}});
 /* l'ombre épaissit là où elle touche une autre ombre */if(LM.TH)g.dk.forEach((x,i)=>{if(x>=1&&x<3&&g.m[i]!=4&&!lSafe(g,i)&&LV[i].some(j=>g.dk[j]>=2))add[i]++});
 add.forEach((a,i)=>{if(a)g.dk[i]=Math.min(3,g.dk[i]+1)});return add}
/* actions du jour : {mv:case} · {cl:1} nettoyer · {pk:1} cueillir · {lt:1} lanterne · {se:1} sceller · {gv:nom} donner une graine */
function lDo(g,n,a){const P=g.p[n],I=Number.isInteger;if(!P)return false;const c=P.c;
 if(a.mv!=null){const j=a.mv;if(!I(j)||!LV[c].includes(j)||g.m[j]==3)return false;const cost=g.dk[j]>=3?2:1;if(P.ap<cost)return false;P.ap-=cost;P.c=j;lPick(g,n);return true}
 if(a.cl){if(P.ap<1||!g.dk[c]||g.m[c]==4&&!g.se[c])return false;P.ap--;g.dk[c]=Math.max(0,g.dk[c]-((g.bl||[]).includes('cl')?2:1));return true}
 if(a.pk){if(P.ap<1||g.m[c]!=2||g.fl[c]||P.sd>=LM.SD)return false;P.ap--;P.sd++;g.fl[c]=LM.FL;return true}
 if(a.lt){if(P.ap<1||P.sd<1||g.m[c]==1||g.m[c]==4||g.lt[c])return false;P.ap--;P.sd--;g.lt[c]=LM.LT;g.dk[c]=0;return true}
 if(a.se){if(g.m[c]!=4||g.se[c]||P.ap<2||P.sd<1)return false;P.ap-=2;P.sd--;g.sp=g.sp||{};g.sp[c]=(g.sp[c]||0)+1;if(g.sp[c]>=LM.SE){g.se[c]=1;g.dk[c]=0}return true}
 if(a.gv!=null){const Q=g.p[a.gv];if(!Q||a.gv===n||Q.c!=c||P.sd<1||Q.sd>=LM.SD)return false;P.sd--;Q.sd++;return true}return false}
/* une petite bête suit la première luciole qui passe ; arrivée au village, elle est sauvée */
function lPick(g,n){const P=g.p[n];g.cr.forEach(b=>{if(b.st==0&&b.c==P.c&&P.cr==null){b.st=1;P.cr=b.id}});if(P.cr!=null&&g.m[P.c]==1){const b=g.cr.find(x=>x.id==P.cr);b.st=2;P.cr=null;g.sv++;(g.ev||(g.ev=[])).push(['s',b.k,n])}}
/* nuit : l'ombre avance, les villages dans le noir tombent, les bêtes seules dans le noir se perdent */
function lNight(g,names){const w=g.w[g.day],R={w,v:[],l:[],s:[]};lSpread(g,w);
 g.m.forEach((x,i)=>{if(x==1&&g.dk[i]>=3){g.m[i]=5;g.hp--;g.vl++;R.v.push(i)}});
 g.cr.forEach(b=>{if(b.st==0&&g.dk[b.c]>=3){b.st=3;g.lost++;R.l.push(b.k)}});
 g.lt=g.lt.map(x=>Math.max(0,x-1));g.fl=g.fl.map(x=>Math.max(0,x-1));g.day++;
 (g.cq[g.day]||[]).forEach(q=>{g.cr.push({id:g.cr.length,c:q,st:0,k:g.cr.length%5});(R.n=R.n||[]).push(q)})
 names.forEach(p=>{const P=g.p[p];P.ap=g.AP;if(P.cr!=null){const b=g.cr.find(x=>x.id==P.cr);if(b)b.c=P.c}});return R}
/* fin de chapitre : chaque village debout rapporte */
const lVill=g=>g.m.filter(x=>x==1).length;
/* score d'équipe : bêtes sauvées + villages tenus à chaque fin de chapitre */
const lScore=g=>g.sv*2+g.vh;
/* ---------- bénédictions entre deux chapitres (au choix de l'équipe) ---------- */
const LB=['ap','lt','sd','s2','fl','cl'];
function lBless(g,k){g.bl=g.bl||[];g.bl.push(k);if(k=='ap')g.AP++;if(k=='lt')LM.LT=5;if(k=='sd')LM.SD=5;if(k=='fl')LM.FL=1}
/* les réglages qui dépendent des bénédictions sont recalculés à chaque chargement */
const lRe=g=>{Object.assign(LM,{LT:3,SD:3,FL:3});(g.bl||[]).forEach(k=>{if(k=='lt')LM.LT=5;if(k=='sd')LM.SD=5;if(k=='fl')LM.FL=1})};
/* ---------- partie ---------- */
const SVL='terra:luc',lcSave=()=>{try{const d=JSON.parse(localStorage.getItem(SVL)||'null');return d&&Array.isArray(d.o)&&d.g&&d.g.p&&Array.isArray(d.g.dk)&&d.g.dk.length==LN&&d.o.every(n=>d.g.p[n])?d:null}catch(e){return null}};
const lOrd=s=>s.order.filter(n=>s.game.p[n]);
const lSnap=g=>JSON.stringify({m:g.m,dk:g.dk,lt:g.lt,fl:g.fl,se:g.se,sp:g.sp||{},cr:g.cr,p:g.p,sv:g.sv,sc:g.sc,ev:g.ev||[]});
GAMES.luc={icon:'🏮',min:2,max:8,dur:65,tags:['coop'],opts:['lucL'],core:{lDo,lSafe,LV,LS,LH,LN,LM},
 init(s){const g=s.game;lRe({});lNew(g,s.order,(s.gopt||{}).lucL?8:4);g.vh=0;g.mx=lVill(g);g.ac=0;g.hs={};this.day(s)},
 day(s){const g=s.game;g.ev=[];g.hs={};gWait(g,g.day||g.ch?100:150,'d')},
 act(s,from,a){const g=s.game;if(!g.p[from]||!s.order.includes(from))return false;
  if(g.st=='d'){if(a.ok!=null){if(a.ok)g.done[from]=1;else delete g.done[from];return true}
   /* retour en arrière : seulement si personne n'a joué depuis */if(a.z){const h=g.hs[from];if(!h||h.ac!==g.ac)return false;Object.assign(g,JSON.parse(h.s));g.ac++;g.hs={};delete g.done[from];return true}
   const sn=lSnap(g),sv0=g.sv;if(!lDo(g,from,a))return false;g.ac++;g.hs={[from]:{s:sn,ac:g.ac}};delete g.done[from];
   g.sc[from]=(g.sc[from]||0)+(a.cl||a.lt||a.se?1:0)+(g.sv-sv0)*3;return true}
  if(g.st=='v'){const x=a.v|0;if(a.v==null||x<0||x>=g.of.length)return false;g.vt[from]=x;g.done[from]=1;return true}return false},
 next(s){const g=s.game,L=lOrd(s);if(!L.length){g.over=1;return}
  if(g.st=='d'){const R=lNight(g,L);R.ev=g.ev||[];g.nr=R;g.mx+=2*(R.n||[]).length;gWait(g,25,'n',1);return}
  if(g.st=='n'){if(g.hp<=0){g.over=1;return}if(g.day<g.D)return this.day(s);g.vh+=lVill(g);if(g.ch+1>=g.nc){g.over=1;return}
   g.of=lSh(LB.filter(k=>!(g.bl||[]).includes(k)||k=='ap'||k=='s2')).slice(0,3);g.vt={};gWait(g,45,'v');return}
  if(g.st=='v'){const c=[0,0,0];Object.values(g.vt).forEach(x=>c[x]++);const mx=Math.max(...c),T=c.map((x,i)=>x==mx?i:-1).filter(i=>i>=0),k=g.of[T[Math.floor(Math.random()*T.length)]];
   lBless(g,k);g.ch++;g.vl=0;lChap(g,L);if(k=='s2')L.forEach(p=>g.p[p].sd=Math.min(LM.SD,g.p[p].sd+2));g.mx+=lVill(g);g.ac++;this.day(s)}},
 fin(s){const g=s.game;return{pts:g.sc,coop:{v:lScore(g),max:Math.max(1,g.mx)}}},
 log(s){const g=s.game;return g.sv?[{k:'lucW',n:lOrd(s).slice(0,1),v:g.sv}]:[]},
 lob(s,host){const d=host&&lcSave();if(!d)return'';const on=GKit.gPl(s);if(on.length!=d.o.length||!d.o.every(n=>on.includes(n)))return'';
  return `<div class="cmrs"><span>💾 ${GT('lcRsD',{d:new Date(d.t).toLocaleDateString(LANG,{day:'numeric',month:'long'}),a:d.g.ch+1,b:d.g.nc})}</span><button class="pri" data-gload="1">${GT('cmRs')}</button></div>`},
 load(s){const d=lcSave();if(!d)return false;s.order=GKit.gPl(s).filter(n=>d.o.includes(n));const g=s.game={...d.g,id:'luc',k:(d.g.k||0)+1,done:{},rx:{},over:0,nod:null,hs:{},ac:(d.g.ac||0)+1};lRe(g);this.day(s);return true},
 ...lcUI()};
/* ---------- affichage ---------- */
function lcUI(){
 const CR=['🦔','🐇','🦊','🐿️','🐢'],AR=['➡️','↗️','↖️','⬅️','↙️','↘️'],xy=i=>{const[q,r]=LH[i];return[+(50+(q+r/2)*10.4).toFixed(2),+(47+r*9).toFixed(2)]},
  hx=(x,y,r)=>[0,1,2,3,4,5].map(k=>(x+r*Math.sin(k*Math.PI/3)).toFixed(2)+','+(y-r*Math.cos(k*Math.PI/3)).toFixed(2)).join(' ');
 /* cases qui deviendront noires cette nuit (prévision exacte) */
 const fore=g=>{if(g.day>=g.D)return new Set();const h={...g,dk:g.dk.slice()},a=lSpread(h,g.w[g.day]);return new Set(a.map((x,i)=>x&&h.dk[i]>=3&&g.dk[i]<3?i:-1).filter(i=>i>=0))};
 const map=(s,o={})=>{const g=s.game,me=meN(),PM=g.p[me],F=o.f?fore(g):new Set(),A=o.mv&&PM&&PM.ap?new Set(LV[PM.c].filter(j=>g.m[j]!=3&&PM.ap>=(g.dk[j]>=3?2:1))):new Set(),L=lOrd(s);
  let h=`<svg class="lcm" viewBox="1 3 98 88" role="group" aria-label="${esc(GT('lcMap'))}">`;
  LH.forEach((_,i)=>{const[x,y]=xy(i),m=g.m[i];h+=`<polygon class="t k${m}" points="${hx(x,y,5.75)}"/>`;if(g.dk[i]&&m!=4)h+=`<polygon class="dk" style="opacity:${[0,.38,.64,.9][g.dk[i]]}" points="${hx(x,y,5.75)}"/>`;
   if(g.lt[i])h+=`<circle class="glow" cx="${x}" cy="${y}" r="9"/>`;
   const ic=m==1?'🏡':m==2?'🌼':m==3?'🪨':m==4?(g.se[i]?'🌙':'🕳️'):m==5?'🏚️':'';if(ic)h+=`<text class="ic ${m==2&&g.fl[i]?'dim':''}" x="${x}" y="${y}">${ic}</text>`;
   if(g.lt[i])h+=`<text class="ic lt" x="${x}" y="${y}">🏮</text><text class="nb" x="${x+3.4}" y="${y+3.6}">${g.lt[i]}</text>`;
   if(m==4&&!g.se[i]&&(g.sp||{})[i])h+=`<text class="nb" x="${x+3.4}" y="${y+3.6}">${g.sp[i]}/${LM.SE}</text>`;
   if(F.has(i))h+=`<polygon class="fc" points="${hx(x,y,4.6)}"/>`});
  g.cr.forEach(b=>{if(b.st==0){const[x,y]=xy(b.c);h+=`<text class="cr" x="${x+2.6}" y="${y-2.4}">${CR[b.k]}</text>`}});
  const at={};L.forEach(p=>{const c=g.p[p].c;(at[c]=at[c]||[]).push(p)});
  for(const c in at){const[x,y]=xy(+c),T=at[c];T.forEach((p,k)=>{const dx=(k-(T.length-1)/2)*3.2,col=esc((P(p)||{}).color||'#fff');h+=`<g class="pl ${p==me?'me':''}"><circle cx="${x+dx}" cy="${y+1.5}" r="2.3" style="fill:${col}"/>${g.p[p].cr!=null?`<text class="cr sm" x="${x+dx}" y="${y-1.8}">${CR[(g.cr.find(b=>b.id==g.p[p].cr)||{}).k||0]}</text>`:''}</g>`})}
  A.forEach(j=>{const[x,y]=xy(j);h+=`<polygon class="tap" points="${hx(x,y,5.6)}" data-lm="${j}" role="button" tabindex="0" aria-label="${esc(GT('lcGo'))}"/>`});
  return h+'</svg>'};
 const head=g=>`<div class="lch"><span>📖 ${g.ch+1}/${g.nc}</span><span>🌙 ${Math.min(g.day+1,g.D)}/${g.D}</span><span aria-label="❤️ ${g.hp}">${'❤️'.repeat(Math.max(0,g.hp))}${'🖤'.repeat(Math.max(0,3-g.hp))}</span><span>✨ ${lScore(g)}</span></div>`;
 const wind=g=>`<div class="lcw"><span>💨 ${GT('lcWd')}</span>${[0,1,2].map(k=>g.w[g.day+k]!=null&&g.day+k<g.D?`<b class="${k?'nx':''}">${AR[g.w[g.day+k]]}</b>`:'').join('')}</div>`;
 return{
 view(s){const g=s.game;lRe(g);const m=meN(),P=g.p[m],pl=!!P&&s.order.includes(m),L=lOrd(s),dk=g.ch+'.'+g.day+g.st+s.gid;
  if(pl&&g.st=='d'&&GV.lcsv!==dk){GV.lcsv=dk;try{localStorage.setItem(SVL,JSON.stringify({t:Date.now(),o:L,g:{...g,hs:{}}}))}catch(e){}}
  if(g.st=='v')return{html:`<div class="card c">${head(g)}<h3>✨ ${GT('lcV')}</h3><div class="bmop">${g.of.map((k,i)=>`<button class="ga ${g.vt[m]===i?'sel':''}" ${dl(i,.12)} data-lv="${i}" ${pl?'':'disabled'}><i>${{ap:'👣',lt:'🏮',sd:'🌼',s2:'🎒',fl:'🌱',cl:'🧹'}[k]}</i><span><b>${GT('lcB_'+k)}</b></span></button>`).join('')}</div></div>`,mine:pl&&g.vt[m]==null,hint:GT('lcVh'),bind(){$$('[data-lv]').forEach(b=>b.onclick=()=>gs({v:+b.dataset.lv}))}};
  if(g.st=='n'){const R=g.nr,end=g.day>=g.D,sv=(R.ev||[]).filter(e=>e[0]=='s');return{html:`<div class="card c">${head(g)}${map(s)}<div class="lcnr">${sv.length?`<p class="ga ok">${sv.map(e=>CR[e[1]]).join(' ')} ${GT('lcSv',{n:sv.map(e=>B(e[2])).join(', ')})}</p>`:''}${R.v.length?`<p class="ga no">🏚️ ${GT('lcVl',{v:R.v.length})}</p>`:''}${R.l.length?`<p class="ga no">${R.l.map(k=>CR[k]).join(' ')} ${GT('lcLs')}</p>`:''}${(R.n||[]).length?`<p class="ga">✨ ${GT('lcNw',{v:R.n.length})}</p>`:''}${!R.v.length&&!R.l.length&&!sv.length?`<p class="ga">🌙 ${GT('lcCalm')}</p>`:''}${g.hp<=0?`<p class="ga no"><b>${GT('lcOver')}</b></p>`:end?`<p class="ga ok"><b>${GT('lcEnd',{v:lVill(g)})}</b></p>`:''}</div></div>`}}
  /* journée */
  const c=pl?P.c:null,mc=pl?g.m[c]:0,same=pl?L.filter(p=>p!=m&&g.p[p].c==c):[],dn=!!g.done[m],B2=[];
  if(pl){const ok=a=>{const h=JSON.parse(lSnap(g));const q={...g,...h};return lDo(q,m,a)};
   if(g.dk[c]&&mc!=4)B2.push(['cl','🧹',GT('lcCl'),'1']);if(mc==2)B2.push(['pk','🌼',GT(g.fl[c]?'lcPkW':'lcPk',{v:g.fl[c]}),'1']);if(mc!=1&&mc!=4&&mc!=3)B2.push(['lt','🏮',GT('lcLt'),'1 + 🌼']);if(mc==4&&!g.se[c])B2.push(['se','🌙',GT('lcSe',{a:(g.sp||{})[c]||0,b:LM.SE}),'2 + 🌼']);
   same.forEach(p=>B2.push(['gv','🤝',GT('lcGv',{n:B(p)}),'🌼',p]));B2.forEach(b=>b.push(ok(b[0]=='gv'?{gv:b[4]}:{[b[0]]:1})))}
  const undo=pl&&g.hs[m]&&g.hs[m].ac===g.ac;
  return{html:`<div class="card c lcc">${head(g)}${wind(g)}<div class="lcg"><div>${map(s,{f:1,mv:pl})}<p class="lclg"><span><i class="fcx"></i> ${GT('lcFc')}</span><span>🏮 ${GT('lcPr')}</span></p></div>
   <div>${pl?`<div class="lcme" dir="ltr"><span data-tip="${esc(GT('lcAp'))}">👣 ${'●'.repeat(P.ap)}<small>${'○'.repeat(Math.max(0,g.AP-P.ap))}</small></span><span data-tip="${esc(GT('lcSd'))}">🌼 <b>${P.sd}</b><small>/${LM.SD}</small></span>${P.cr!=null?`<span>${CR[(g.cr.find(b=>b.id==P.cr)||{}).k||0]} → 🏡</span>`:''}</div>
   <p class="gsub">${GT(P.ap?'lcHi':'lcNoAp')}</p><div class="lcbt">${B2.map(([k,ic,t,cost,p,ok])=>`<button class="${ok?'':'no'}" data-la="${k}" ${p?`data-lp="${esc(p)}"`:''} ${ok?'':'disabled'}><i>${ic}</i><span>${t}</span><small dir="ltr">${k=='gv'?'🌼':'👣 '+cost}</small></button>`).join('')}</div>
   <div class="bmend">${undo?`<button class="ghost" id="lcz">↩️ ${GT('lcUn')}</button>`:''}<button class="${dn?'ghost':'pri'}" id="lcok">${dn?'✓ '+GT('bmDn'):GT('lcOk')}</button></div>`:`<p class="gsub">${GT('lcLook')}</p>`}
   <div class="lcpl">${L.map(p=>`<span class="${p==m?'me':''} ${g.done[p]?'dn':''}" data-rxp="${esc(p)}">${DT(p)}<span>${esc(p)}</span><small dir="ltr">👣${g.p[p].ap} 🌼${g.p[p].sd}</small>${g.done[p]?'<i>✓</i>':''}</span>`).join('')}</div></div></div></div>`,mine:pl&&!dn,hint:pl?(dn?GT('bmW'):GT('lcH')):GT('lcLook'),
   bind(){const A=a=>gs(a);$$('[data-lm]').forEach(e=>{const f=()=>{try{ftone([[440,0,.04]])}catch(x){}A({mv:+e.dataset.lm})};e.onclick=f;e.onkeydown=x=>{if(x.key=='Enter'||x.key==' '){x.preventDefault();f()}}});
    $$('[data-la]').forEach(b=>b.onclick=()=>{const k=b.dataset.la;try{ftone(k=='lt'?[[523,0,.06],[784,.08,.14]]:[[392,0,.05]])}catch(x){}A(k=='gv'?{gv:b.dataset.lp}:{[k]:1})});
    const O=(k,f)=>{const b=$('#'+k);if(b)b.onclick=f};O('lcz',()=>A({z:1}));O('lcok',()=>A({ok:dn?0:1}))}}},
 endView(s){const g=s.game;if(!g||!g.p)return'';if(g.over)try{localStorage.removeItem(SVL)}catch(e){}
  return `${g.over?'':`<p class="gnote">💾 ${GT('cmSv')}</p>`}<div class="lcfin"><span>${g.cr.filter(b=>b.st==2).map(b=>CR[b.k]).join('')||''} <b>${g.sv}</b> ${GT('lcFs')}</span><span>🏡 <b>${g.vh}</b> ${GT('lcFv')}</span></div>`}}}
if(typeof document!='undefined'){const G0=W.GAct;W.GAct=function(s,from,a){if(a&&a.t=='gload'&&s.gsel=='luc'){if(from==s.host&&s.phase=='lobby'){s.gjoin=[];s.gres=null;s.cru=null;if(GAMES.luc.load(s)){s.phase='game';s.gid=Date.now().toString(36);bump()}}return true}return G0.apply(this,arguments)}}
/* ---------- guide ---------- */
GAMES.luc.tut=[
 {k:'tu_lc1',d:7,s:()=>TU.e(80,90,'🕳️',0,'big')+TU.mv(110,90,170,90,'🌑',.6,'')+TU.e(220,90,'🏡',0,'big')+TU.e(150,40,'💨 ➡️',.2,'p')},
 {k:'tu_lc2',d:8,s:()=>TU.e(150,90,'🏡',0,'big')+[0,1,2].map(i=>TU.mv(40+110*i,160,110+40*i,120,TU.av(i,false),.3+.4*i,'')).join('')+TU.e(150,35,TU.cd('🧹 🏮 🌼'),1.8,'p')},
 {k:'tu_lc3',d:8,s:()=>TU.e(150,90,'🏮',0,'big')+TU.e(150,90,'<span style="display:block;width:150px;height:150px;border-radius:50%;background:radial-gradient(#ffd86b55,transparent 65%)"></span>',.3,'p')+TU.mv(40,90,105,90,'🌑',.8,'o','--o:2s')+TU.e(150,150,TU.cd('3 🌙'),1.6,'p')},
 {k:'tu_lc4',d:8,s:()=>TU.mv(140,140,60,90,TU.av(0,false),.4,'')+TU.mv(60,60,230,80,'🦔',1.6,'big')+TU.e(240,110,'🏡',0,'big')+TU.e(240,40,TU.pt('+2'),2.8,'p')},
 {k:'tu_lc5',d:7,s:()=>TU.e(150,70,'🕳️',0,'big')+TU.mv(60,150,120,100,TU.av(0,false),.3,'')+TU.mv(240,150,180,100,TU.av(1,false),.5,'')+TU.e(150,70,'🌙',1.8,'p big')+TU.e(150,150,TU.cd('🌼 + 🌼','ok'),2.2,'p')}];
if(typeof document!='undefined'){const c=document.createElement('style');c.id='luc-css';c.textContent=`
.lch{display:flex;flex-wrap:wrap;justify-content:center;gap:5px 8px;margin-bottom:6px}.lch>span{padding:4px 11px;border-radius:99px;background:var(--paper2);font-weight:800;font-size:14px}
.lcw{display:flex;justify-content:center;align-items:center;gap:7px;margin-bottom:6px;font-weight:700;font-size:14px}.lcw b{font-size:22px;line-height:1}.lcw b.nx{font-size:15px;opacity:.55}
.lcm{display:block;width:100%;max-width:460px;margin:0 auto;touch-action:manipulation;user-select:none;-webkit-user-select:none}.lcm text{text-anchor:middle;dominant-baseline:central;pointer-events:none}.lcm .t{stroke:#0b1b2a;stroke-opacity:.35;stroke-width:.4}
.lcm .k0{fill:#3e8a5a}.lcm .k1{fill:#e7c07a}.lcm .k2{fill:#6fae5e}.lcm .k3{fill:#7c8a8f}.lcm .k4{fill:#2a1f3d}.lcm .k5{fill:#6b5a4c}[data-theme=light] .lcm .k0{fill:#5fae73}[data-theme=light] .lcm .k2{fill:#8fcf72}
.lcm .dk{fill:#07051a;pointer-events:none}.lcm .glow{fill:#ffd86b;opacity:.22;pointer-events:none}.lcm .ic{font-size:6px}.lcm .ic.dim{opacity:.35}.lcm .ic.lt{font-size:5.4px}.lcm .nb{font:700 2.8px Nunito,Rubik,sans-serif;fill:#fff;paint-order:stroke;stroke:#000;stroke-width:.6px}.lcm .cr{font-size:5.4px}.lcm .cr.sm{font-size:3.8px}
.lcm .fc{fill:none;stroke:#ff6b6b;stroke-width:.7;stroke-dasharray:1.2 .9;pointer-events:none}.lcm .pl circle{stroke:#fff;stroke-width:.6}.lcm .pl.me circle{stroke:#ffd86b;stroke-width:.9}.lcm .tap{fill:#fff;fill-opacity:.12;stroke:#fff;stroke-width:.5;stroke-dasharray:1 .8;cursor:pointer;outline:none}.lcm .tap:focus-visible{fill-opacity:.3}@media(hover:hover){.lcm .tap:hover{fill-opacity:.3}}
.lclg{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 12px;margin:4px 0 0;font-size:12px;color:var(--mut)}.lclg .fcx{display:inline-block;width:12px;height:12px;border:2px dashed #ff6b6b;border-radius:3px;vertical-align:-2px}
.lcme{display:flex;justify-content:center;gap:8px;margin:6px 0}.lcme>span{padding:5px 12px;border-radius:12px;background:var(--paper2);font-size:16px;font-weight:800;letter-spacing:1px}.lcme small{opacity:.8}
.lcbt{display:grid;gap:6px}.gw .lcbt button{display:grid;grid-template-columns:30px minmax(0,1fr) auto;align-items:center;gap:8px;width:100%;margin:0;padding:9px 12px;min-height:0;text-align:start;border-radius:13px;font:700 14.5px/1.25 Nunito,Rubik,sans-serif}.lcbt i{font-style:normal;font-size:22px}.lcbt small{font-weight:800;font-size:12.5px;opacity:.8;white-space:nowrap}.gw .lcbt .no{opacity:.45}
.lcpl{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin-top:10px}.lcpl>span{display:inline-flex;align-items:center;gap:4px;max-width:180px;padding:3px 9px;border-radius:99px;background:var(--paper2);font-size:12.5px;font-weight:700}.lcpl>span>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lcpl .me{outline:2px solid var(--gold,#e8a33a)}.lcpl i{font-style:normal;color:var(--okt)}.lcpl small{opacity:.75}
.lcnr{display:grid;gap:5px;margin-top:8px}.lcnr p{margin:0;padding:7px 12px;border-radius:12px;background:var(--paper2);font-weight:700}.lcnr .ok{color:#1f8f5b}.lcnr .no{color:var(--bad,#d9534f)}.lcfin{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:8px 0}.lcfin>span{padding:6px 14px;border-radius:99px;background:var(--paper2);font-weight:700}
@media(min-width:760px){.lcg{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:16px;align-items:start}}
`;document.head.appendChild(c)}
})();
