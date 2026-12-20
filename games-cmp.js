/* =====================================================================
   ⚓ LES COMPTOIRS DE L'ARCHIPEL — fiche (stratégie longue, 2 à 6, ~35 min, « grande traversée » × 1,5)
   TOUT est visible : ni hasard en cours de partie, ni secret. La carte, les commandes et les 3 objectifs changent à chaque
     partie → pas d'ouverture à apprendre.
   PISTE DES HEURES : chaque action coûte des heures ; joue toujours qui en a dépensé le moins (à égalité : qui attend
     depuis le plus longtemps). Une grosse action offre donc des tours aux autres. Budget H par personne.
   DÉPART : enchère en heures pour la 1re place (elle choisit aussi son port d'abord) → l'avantage du premier se paie.
   ACTIONS : naviguer (route 1 h + péage si elle est à quelqu'un, pleine mer 2 h) · charger (2, ou plein chez soi ; on
     donne 1 or au comptoir d'un·e autre) · vendre tout un produit (5, 4, 3… ; les autres prix montent de 1) · livrer une
     commande depuis un de ses comptoirs · bâtir (2 places par île, 3★ puis 2★) · route 1★, rachat forcé 4 or ·
     améliorer (8 pouvoirs, exemplaires limités, 2★) · pêcher (+1 or). ↩️ annulable tant que personne n'a rejoué.
   FIN : ★ + objectifs (6 / 3) + 5 or = 1★. 💾 gardée sur l'appareil (terra:cmp), reprise avec les mêmes personnes.
   SIM (.sim/cmp_sim.js, cmp_sty.js) : place au départ 52/48 % à deux, 22-30 % à quatre ; un robot qui réfléchit bat
     celui qui improvise 86 à 98 % du temps ; 7 styles sur 8 entre 13 et 36 % à quatre (entasser son or perd).
   ===================================================================== */
(function(){
const W=window,GAMES=W.GAMES,GI18N=W.GI18N,GT=W.GT,X=W.GKit;if(!GAMES||!X)return;
const {gWait,gs,meN,DT,dl,GV,TU}=X;
const TX={
"fr": {
"n_cmp": "Les Comptoirs de l'Archipel",
"d_cmp": "Bâtis ta compagnie maritime : tout est visible, chaque heure compte",
"r_cmp": "Chaque action coûte des heures ⏳, et c'est toujours la personne la plus en retard qui joue. Transporte, vends, bâtis des comptoirs 🏠 et des routes. Quand toutes les heures sont passées, le plus de ★ l'emporte.",
"cmpLT": "⏳ Durée",
"cmpL": "Grande traversée (≈ 50 min)",
"cmpL0": "Durée normale",
"cmpLD": "Moitié plus d'heures, pour bâtir encore plus grand. La partie est sauvegardée : vous pouvez l'arrêter et la reprendre un autre jour.",
"cmB0": "Qui joue en premier ?",
"cmB1": "La première place se paie en heures. Elle choisit aussi son port avant les autres.",
"cmBy": "Je prends pour {v} h",
"cmBn": "Je laisse",
"cmP0": "Choisis ton port de départ",
"cmP1": "Ton premier comptoir y est offert.",
"cmPk": "M'installer ici",
"cmW": "{n} réfléchit…",
"cmGo0": "Touche une île dorée pour y aller, ou agis ici.",
"cmGo": "Y aller",
"cmSea": "Par le large, sans péage",
"cmLd": "Charger",
"cmSe": "Vendre",
"cmOd": "Livrer",
"cmPo": "Bâtir un comptoir",
"cmRo": "Tracer une route",
"cmBuy": "Racheter la route de {n}",
"cmUp": "Améliorer le bateau",
"cmFi": "Pêcher",
"cmUn": "Annuler mon coup",
"cmBk": "Retour",
"cmOr": "Commandes, à livrer depuis un de tes comptoirs",
"cmNx": "La prochaine commande",
"cmPr": "Produit",
"cmWa": "achète",
"cmFar": "Trop loin : on voyage d'île en île.",
"cmTk": "Qui a utilisé le moins d'heures joue",
"cmYou": "À toi de jouer",
"cmLast": "Dernières heures !",
"cmOb3": "À la fin : {a} ★ pour la 1re place, {b} ★ pour la 2e",
"cmOb2": "À la fin : {a} ★ pour la 1re place",
"cmO_net": "Plus d'îles reliées par tes routes",
"cmO_po": "Plus de comptoirs",
"cmO_vi": "Plus d'îles visitées",
"cmO_so": "Plus de produits vendus",
"cmO_od": "Plus de commandes livrées",
"cmO_go": "Plus d'or à la fin",
"cmU_ca": "Grande cale",
"cmV_ca": "2 produits de plus à bord",
"cmU_vo": "Voiles de course",
"cmV_vo": "La pleine mer coûte 1 ⏳ au lieu de 2",
"cmU_ne": "Sens du commerce",
"cmV_ne": "+1 🪙 par produit vendu",
"cmU_ar": "Chantier naval",
"cmV_ar": "Comptoirs et routes : −1 🪙",
"cmU_do": "Douane",
"cmV_do": "Tes péages rapportent 2 🪙",
"cmU_dk": "Dockers",
"cmV_dk": "Tu charges toujours à ras bord",
"cmU_re": "Renommée",
"cmV_re": "+2 ★ par commande livrée",
"cmU_ex": "Cartographie",
"cmV_ex": "+2 🪙 à chaque nouvelle île",
"cmRs": "Reprendre la partie",
"cmRsD": "Votre partie du {d} vous attend ({a} ⏳ sur {b}).",
"cmSv": "Partie sauvegardée : relancez ce jeu avec les mêmes personnes pour la reprendre.",
"cmE_rn": "Gagnées en jeu",
"cmE_go": "Or restant (5 🪙 = 1 ★)",
"cmT_to": "Barrière de péage : {v} 🪙 pris aux autres ou grâce à eux",
"cmT_so": "Vendrait du sable à la plage : {v} produits écoulés",
"cmT_vi": "Ne tient pas en place : {v} îles visitées",
"cmT_od": "Le client est roi : {v} commandes livrées",
"tu_cm1": "Chaque action coûte des heures. Tu joues tant que tu es la personne la plus en retard.",
"tu_cm2": "Charge un produit, vends-le où on l'achète. Plus on en vend, plus son prix baisse et plus les autres montent.",
"tu_cm3": "Bâtis comptoirs et routes. Une route fait gagner du temps, et qui passe par la tienne te paie !",
"tu_cm4": "Réunis les produits d'une commande, puis livre-la depuis un de tes comptoirs.",
"tu_cm5": "Dans tes comptoirs, améliore ton bateau. Les places sont limitées : choisis ton style avant les autres.",
"tu_cm6": "Trois objectifs, différents à chaque partie, rapportent gros à la fin. Le plus de ★ gagne.",
"lg_cmpT": "{a} a ruiné tout le monde en péages dans l'Archipel",
"cmOs": "Commandes"
},
"en": {
"n_cmp": "Archipelago Trading Posts",
"d_cmp": "Build your shipping company: everything is visible, every hour counts",
"r_cmp": "Every action costs hours ⏳, and whoever is furthest behind always plays next. Carry goods, sell them, build posts 🏠 and routes. Once all the hours are gone, the most ★ wins.",
"cmpLT": "⏳ Length",
"cmpL": "Long voyage (≈ 50 min)",
"cmpL0": "Normal length",
"cmpLD": "Half as many hours again, to build even bigger. The game is saved: you can stop and pick it up another day.",
"cmB0": "Who goes first?",
"cmB1": "Going first costs hours. It also means picking your harbour before the others.",
"cmBy": "I'll take it for {v} h",
"cmBn": "I'll pass",
"cmP0": "Choose your home harbour",
"cmP1": "Your first trading post there is free.",
"cmPk": "Settle here",
"cmW": "{n} is thinking…",
"cmGo0": "Tap a golden island to sail there, or act here.",
"cmGo": "Sail there",
"cmSea": "By open sea, no toll",
"cmLd": "Load",
"cmSe": "Sell",
"cmOd": "Deliver",
"cmPo": "Build a post",
"cmRo": "Open a route",
"cmBuy": "Buy out {n}'s route",
"cmUp": "Upgrade the ship",
"cmFi": "Go fishing",
"cmUn": "Undo my move",
"cmBk": "Back",
"cmOr": "Orders, delivered from any of your posts",
"cmNx": "The next order",
"cmPr": "Produces",
"cmWa": "buys",
"cmFar": "Too far: you sail from island to island.",
"cmTk": "Whoever has used the fewest hours plays",
"cmYou": "Your turn",
"cmLast": "Final hours!",
"cmOb3": "At the end: {a} ★ for 1st place, {b} ★ for 2nd",
"cmOb2": "At the end: {a} ★ for 1st place",
"cmO_net": "Most islands linked by your routes",
"cmO_po": "Most trading posts",
"cmO_vi": "Most islands visited",
"cmO_so": "Most goods sold",
"cmO_od": "Most orders delivered",
"cmO_go": "Most gold at the end",
"cmU_ca": "Big hold",
"cmV_ca": "Carry 2 more goods",
"cmU_vo": "Racing sails",
"cmV_vo": "Open sea costs 1 ⏳ instead of 2",
"cmU_ne": "Head for business",
"cmV_ne": "+1 🪙 per good sold",
"cmU_ar": "Shipyard",
"cmV_ar": "Posts and routes: −1 🪙",
"cmU_do": "Customs",
"cmV_do": "Your tolls bring in 2 🪙",
"cmU_dk": "Dock crew",
"cmV_dk": "You always load to the brim",
"cmU_re": "Renown",
"cmV_re": "+2 ★ per order delivered",
"cmU_ex": "Cartography",
"cmV_ex": "+2 🪙 on every new island",
"cmRs": "Resume the game",
"cmRsD": "Your game from {d} is waiting ({a} ⏳ of {b}).",
"cmSv": "Game saved: start this game again with the same people to resume.",
"cmE_rn": "Earned during play",
"cmE_go": "Gold left (5 🪙 = 1 ★)",
"cmT_to": "Human toll booth: {v} 🪙 earned off everyone else",
"cmT_so": "Could sell sand to a beach: {v} goods sold",
"cmT_vi": "Can't sit still: {v} islands visited",
"cmT_od": "The customer is always right: {v} orders delivered",
"tu_cm1": "Every action costs hours. You play as long as you're the one furthest behind.",
"tu_cm2": "Load a good, sell it where it's wanted. The more it sells, the lower its price, and the others go up.",
"tu_cm3": "Build posts and routes. Routes save time, and anyone using yours pays you!",
"tu_cm4": "Gather the goods for an order, then deliver from one of your posts.",
"tu_cm5": "Upgrade your ship at your posts. Copies are limited: pick your style before the others do.",
"tu_cm6": "Three goals, different every game, pay off big at the end. Most ★ wins.",
"lg_cmpT": "{a} bankrupted everyone with tolls in the Archipelago",
"cmOs": "Orders"
},
"es": {
"n_cmp": "Las Factorías del Archipiélago",
"d_cmp": "Levanta tu compañía naviera: todo está a la vista, cada hora cuenta",
"r_cmp": "Cada acción cuesta horas ⏳ y siempre juega quien va más atrás. Transporta, vende, construye factorías 🏠 y rutas. Cuando se acaban las horas, gana quien tenga más ★.",
"cmpLT": "⏳ Duración",
"cmpL": "Gran travesía (≈ 50 min)",
"cmpL0": "Duración normal",
"cmpLD": "La mitad más de horas, para construir aún más. La partida se guarda: podéis parar y seguir otro día.",
"cmB0": "¿Quién empieza?",
"cmB1": "Empezar cuesta horas. También permite elegir puerto antes que nadie.",
"cmBy": "Me lo quedo por {v} h",
"cmBn": "Paso",
"cmP0": "Elige tu puerto de salida",
"cmP1": "Allí tu primera factoría es gratis.",
"cmPk": "Instalarme aquí",
"cmW": "{n} está pensando…",
"cmGo0": "Toca una isla dorada para ir, o actúa aquí.",
"cmGo": "Ir allí",
"cmSea": "Por mar abierto, sin peaje",
"cmLd": "Cargar",
"cmSe": "Vender",
"cmOd": "Entregar",
"cmPo": "Construir una factoría",
"cmRo": "Trazar una ruta",
"cmBuy": "Comprar la ruta de {n}",
"cmUp": "Mejorar el barco",
"cmFi": "Pescar",
"cmUn": "Deshacer mi jugada",
"cmBk": "Volver",
"cmOr": "Pedidos, se entregan desde una de tus factorías",
"cmNx": "El próximo pedido",
"cmPr": "Produce",
"cmWa": "compra",
"cmFar": "Demasiado lejos: se viaja de isla en isla.",
"cmTk": "Juega quien ha gastado menos horas",
"cmYou": "Te toca",
"cmLast": "¡Últimas horas!",
"cmOb3": "Al final: {a} ★ al 1.er puesto, {b} ★ al 2.º",
"cmOb2": "Al final: {a} ★ al 1.er puesto",
"cmO_net": "Más islas unidas por tus rutas",
"cmO_po": "Más factorías",
"cmO_vi": "Más islas visitadas",
"cmO_so": "Más productos vendidos",
"cmO_od": "Más pedidos entregados",
"cmO_go": "Más oro al final",
"cmU_ca": "Gran bodega",
"cmV_ca": "2 productos más a bordo",
"cmU_vo": "Velas de regata",
"cmV_vo": "El mar abierto cuesta 1 ⏳ en vez de 2",
"cmU_ne": "Olfato comercial",
"cmV_ne": "+1 🪙 por producto vendido",
"cmU_ar": "Astillero",
"cmV_ar": "Factorías y rutas: −1 🪙",
"cmU_do": "Aduana",
"cmV_do": "Tus peajes dan 2 🪙",
"cmU_dk": "Estibadores",
"cmV_dk": "Siempre cargas a tope",
"cmU_re": "Renombre",
"cmV_re": "+2 ★ por pedido entregado",
"cmU_ex": "Cartografía",
"cmV_ex": "+2 🪙 en cada isla nueva",
"cmRs": "Reanudar la partida",
"cmRsD": "Os espera vuestra partida del {d} ({a} ⏳ de {b}).",
"cmSv": "Partida guardada: volved a este juego con las mismas personas para seguir.",
"cmE_rn": "Ganadas en juego",
"cmE_go": "Oro restante (5 🪙 = 1 ★)",
"cmT_to": "Peaje con patas: {v} 🪙 a costa del resto",
"cmT_so": "Vendería arena en la playa: {v} productos vendidos",
"cmT_vi": "No para quieto ni un momento: {v} islas visitadas",
"cmT_od": "El cliente manda: {v} pedidos entregados",
"tu_cm1": "Cada acción cuesta horas. Juegas mientras seas quien va más atrás.",
"tu_cm2": "Carga un producto y véndelo donde lo compren. Cuanto más se vende, más baja su precio y más suben los otros.",
"tu_cm3": "Construye factorías y rutas. Una ruta ahorra tiempo, ¡y quien pasa por la tuya te paga!",
"tu_cm4": "Reúne los productos de un pedido y entrégalo desde una de tus factorías.",
"tu_cm5": "En tus factorías, mejora tu barco. Las plazas son limitadas: elige tu estilo antes que el resto.",
"tu_cm6": "Tres objetivos, distintos en cada partida, dan mucho al final. Gana quien tenga más ★.",
"lg_cmpT": "{a} arruinó al resto a base de peajes en el Archipiélago",
"cmOs": "Pedidos"
},
"it": {
"n_cmp": "Gli Empori dell'Arcipelago",
"d_cmp": "Costruisci la tua compagnia navale: tutto è visibile, ogni ora conta",
"r_cmp": "Ogni azione costa ore ⏳ e gioca sempre chi è più indietro. Trasporta, vendi, costruisci empori 🏠 e rotte. Quando le ore sono finite, vince chi ha più ★.",
"cmpLT": "⏳ Durata",
"cmpL": "Grande traversata (≈ 50 min)",
"cmpL0": "Durata normale",
"cmpLD": "La metà delle ore in più, per costruire ancora più in grande. La partita viene salvata: potete fermarvi e riprenderla un altro giorno.",
"cmB0": "Chi gioca per primo?",
"cmB1": "Il primo posto si paga in ore. Permette anche di scegliere il porto prima degli altri.",
"cmBy": "Lo prendo per {v} h",
"cmBn": "Passo",
"cmP0": "Scegli il tuo porto di partenza",
"cmP1": "Lì il primo emporio è gratis.",
"cmPk": "Mi stabilisco qui",
"cmW": "{n} sta pensando…",
"cmGo0": "Tocca un'isola dorata per andarci, oppure agisci qui.",
"cmGo": "Vai lì",
"cmSea": "Al largo, senza pedaggio",
"cmLd": "Carica",
"cmSe": "Vendi",
"cmOd": "Consegna",
"cmPo": "Costruisci un emporio",
"cmRo": "Traccia una rotta",
"cmBuy": "Rileva la rotta di {n}",
"cmUp": "Migliora la nave",
"cmFi": "Pesca",
"cmUn": "Annulla la mossa",
"cmBk": "Indietro",
"cmOr": "Ordini, da consegnare da un tuo emporio",
"cmNx": "Il prossimo ordine",
"cmPr": "Produce",
"cmWa": "compra",
"cmFar": "Troppo lontano: si viaggia di isola in isola.",
"cmTk": "Gioca chi ha usato meno ore",
"cmYou": "Tocca a te",
"cmLast": "Ultime ore!",
"cmOb3": "Alla fine: {a} ★ al 1º posto, {b} ★ al 2º",
"cmOb2": "Alla fine: {a} ★ al 1º posto",
"cmO_net": "Più isole collegate dalle tue rotte",
"cmO_po": "Più empori",
"cmO_vi": "Più isole visitate",
"cmO_so": "Più prodotti venduti",
"cmO_od": "Più ordini consegnati",
"cmO_go": "Più oro alla fine",
"cmU_ca": "Grande stiva",
"cmV_ca": "2 prodotti in più a bordo",
"cmU_vo": "Vele da regata",
"cmV_vo": "Il mare aperto costa 1 ⏳ invece di 2",
"cmU_ne": "Fiuto per gli affari",
"cmV_ne": "+1 🪙 per prodotto venduto",
"cmU_ar": "Cantiere navale",
"cmV_ar": "Empori e rotte: −1 🪙",
"cmU_do": "Dogana",
"cmV_do": "I tuoi pedaggi rendono 2 🪙",
"cmU_dk": "Portuali",
"cmV_dk": "Carichi sempre fino all'orlo",
"cmU_re": "Fama",
"cmV_re": "+2 ★ per ordine consegnato",
"cmU_ex": "Cartografia",
"cmV_ex": "+2 🪙 a ogni nuova isola",
"cmRs": "Riprendi la partita",
"cmRsD": "La vostra partita del {d} vi aspetta ({a} ⏳ su {b}).",
"cmSv": "Partita salvata: rilanciate questo gioco con le stesse persone per riprenderla.",
"cmE_rn": "Vinte in gioco",
"cmE_go": "Oro rimasto (5 🪙 = 1 ★)",
"cmT_to": "Casello vivente: {v} 🪙 alle spalle degli altri",
"cmT_so": "Venderebbe sabbia in spiaggia: {v} prodotti venduti",
"cmT_vi": "Non sta mai fermo un attimo: {v} isole visitate",
"cmT_od": "Il cliente ha sempre ragione: {v} ordini consegnati",
"tu_cm1": "Ogni azione costa ore. Giochi finché sei più indietro di tutti.",
"tu_cm2": "Carica un prodotto e vendilo dove lo comprano. Più se ne vende, più il prezzo scende e gli altri salgono.",
"tu_cm3": "Costruisci empori e rotte. Una rotta fa risparmiare tempo, e chi passa dalla tua ti paga!",
"tu_cm4": "Riunisci i prodotti di un ordine, poi consegnalo da un tuo emporio.",
"tu_cm5": "Nei tuoi empori migliora la nave. I posti sono limitati: scegli il tuo stile prima degli altri.",
"tu_cm6": "Tre obiettivi, diversi a ogni partita, valgono tanto alla fine. Vince chi ha più ★.",
"lg_cmpT": "{a} ha rovinato tutti a forza di pedaggi nell'Arcipelago",
"cmOs": "Ordini"
},
"de": {
"n_cmp": "Die Handelsposten des Archipels",
"d_cmp": "Bau deine Handelskompanie auf: Alles ist sichtbar, jede Stunde zählt",
"r_cmp": "Jede Aktion kostet Stunden ⏳, und am Zug ist immer, wer am weitesten zurückliegt. Transportiere, verkaufe, baue Posten 🏠 und Routen. Sind alle Stunden um, gewinnen die meisten ★.",
"cmpLT": "⏳ Dauer",
"cmpL": "Große Überfahrt (≈ 50 Min.)",
"cmpL0": "Normale Dauer",
"cmpLD": "Anderthalbmal so viele Stunden, um noch größer zu bauen. Das Spiel wird gespeichert: Ihr könnt aufhören und an einem anderen Tag weiterspielen.",
"cmB0": "Wer fängt an?",
"cmB1": "Der erste Platz kostet Stunden. Dafür darf man sich den Hafen zuerst aussuchen.",
"cmBy": "Ich nehme ihn für {v} Std.",
"cmBn": "Ich passe",
"cmP0": "Wähl deinen Heimathafen",
"cmP1": "Dein erster Handelsposten dort ist gratis.",
"cmPk": "Hier niederlassen",
"cmW": "{n} überlegt…",
"cmGo0": "Tippe auf eine goldene Insel, um hinzufahren, oder handle hier.",
"cmGo": "Hinfahren",
"cmSea": "Übers offene Meer, ohne Zoll",
"cmLd": "Laden",
"cmSe": "Verkaufen",
"cmOd": "Liefern",
"cmPo": "Posten bauen",
"cmRo": "Route anlegen",
"cmBuy": "Route von {n} abkaufen",
"cmUp": "Schiff verbessern",
"cmFi": "Fischen",
"cmUn": "Zug zurücknehmen",
"cmBk": "Zurück",
"cmOr": "Aufträge, lieferbar von jedem deiner Posten",
"cmNx": "Der nächste Auftrag",
"cmPr": "Liefert",
"cmWa": "kauft",
"cmFar": "Zu weit: Man fährt von Insel zu Insel.",
"cmTk": "Am Zug ist, wer am wenigsten Stunden verbraucht hat",
"cmYou": "Du bist am Zug",
"cmLast": "Letzte Stunden!",
"cmOb3": "Am Ende: {a} ★ für Platz 1, {b} ★ für Platz 2",
"cmOb2": "Am Ende: {a} ★ für Platz 1",
"cmO_net": "Meiste Inseln durch eigene Routen verbunden",
"cmO_po": "Meiste Handelsposten",
"cmO_vi": "Meiste besuchte Inseln",
"cmO_so": "Meiste verkaufte Waren",
"cmO_od": "Meiste erfüllte Aufträge",
"cmO_go": "Meistes Gold am Ende",
"cmU_ca": "Großer Laderaum",
"cmV_ca": "2 Waren mehr an Bord",
"cmU_vo": "Rennsegel",
"cmV_vo": "Offenes Meer kostet 1 ⏳ statt 2",
"cmU_ne": "Geschäftssinn",
"cmV_ne": "+1 🪙 pro verkaufter Ware",
"cmU_ar": "Werft",
"cmV_ar": "Posten und Routen: −1 🪙",
"cmU_do": "Zollamt",
"cmV_do": "Deine Zölle bringen 2 🪙",
"cmU_dk": "Hafenteam",
"cmV_dk": "Du lädst immer randvoll",
"cmU_re": "Ansehen",
"cmV_re": "+2 ★ pro erfülltem Auftrag",
"cmU_ex": "Kartografie",
"cmV_ex": "+2 🪙 bei jeder neuen Insel",
"cmRs": "Spiel fortsetzen",
"cmRsD": "Eure Partie vom {d} wartet ({a} ⏳ von {b}).",
"cmSv": "Spiel gespeichert: Öffnet es mit denselben Leuten wieder, um weiterzuspielen.",
"cmE_rn": "Im Spiel verdient",
"cmE_go": "Restgold (5 🪙 = 1 ★)",
"cmT_to": "Wandelnde Zollstation: {v} 🪙 an den anderen verdient",
"cmT_so": "Würde Sand am Strand verkaufen: {v} Waren verkauft",
"cmT_vi": "Kann nicht stillsitzen: {v} Inseln besucht",
"cmT_od": "Der Kunde ist König: {v} Aufträge erfüllt",
"tu_cm1": "Jede Aktion kostet Stunden. Du bist dran, solange du am weitesten zurückliegst.",
"tu_cm2": "Lade eine Ware und verkauf sie dort, wo sie gefragt ist. Je mehr verkauft wird, desto tiefer ihr Preis, und die anderen steigen.",
"tu_cm3": "Baue Posten und Routen. Eine Route spart Zeit, und wer deine benutzt, zahlt dir Zoll!",
"tu_cm4": "Sammle die Waren für einen Auftrag und liefere von einem deiner Posten.",
"tu_cm5": "In deinen Posten verbesserst du dein Schiff. Die Plätze sind begrenzt: Wähl deinen Stil vor den anderen.",
"tu_cm6": "Drei Ziele, jedes Mal andere, bringen am Ende viel. Die meisten ★ gewinnen.",
"lg_cmpT": "{a} hat im Archipel alle mit Zöllen ruiniert",
"cmOs": "Aufträge"
},
"ru": {
"n_cmp": "Фактории архипелага",
"d_cmp": "Построй морскую компанию: всё на виду, важен каждый час",
"r_cmp": "Каждое действие стоит часов ⏳, и ходит всегда тот, кто потратил их меньше всех. Вози, продавай, строй фактории 🏠 и маршруты. Когда часы закончатся, победит тот, у кого больше ★.",
"cmpLT": "⏳ Длительность",
"cmpL": "Долгое плавание (≈ 50 мин)",
"cmpL0": "Обычная длительность",
"cmpLD": "В полтора раза больше часов, чтобы построить ещё больше. Игра сохраняется: можно прерваться и продолжить в другой день.",
"cmB0": "Кто ходит первым?",
"cmB1": "Первое место стоит часов. Зато и порт выбирают раньше других.",
"cmBy": "Беру за {v} ч",
"cmBn": "Пас",
"cmP0": "Выбери порт отправления",
"cmP1": "Первая фактория там бесплатно.",
"cmPk": "Обосноваться здесь",
"cmW": "{n} думает…",
"cmGo0": "Нажми на золотой остров, чтобы плыть туда, или действуй здесь.",
"cmGo": "Плыть туда",
"cmSea": "Открытым морем, без пошлины",
"cmLd": "Загрузить",
"cmSe": "Продать",
"cmOd": "Выполнить заказ",
"cmPo": "Построить факторию",
"cmRo": "Проложить маршрут",
"cmBuy": "Выкупить маршрут у {n}",
"cmUp": "Улучшить корабль",
"cmFi": "Порыбачить",
"cmUn": "Отменить ход",
"cmBk": "Назад",
"cmOr": "Заказы: сдавай в любой своей фактории",
"cmNx": "Следующий заказ",
"cmPr": "Производит",
"cmWa": "покупает",
"cmFar": "Слишком далеко: плывут от острова к острову.",
"cmTk": "Ходит тот, кто потратил меньше часов",
"cmYou": "Твой ход",
"cmLast": "Последние часы!",
"cmOb3": "В конце: {a} ★ за 1-е место, {b} ★ за 2-е",
"cmOb2": "В конце: {a} ★ за 1-е место",
"cmO_net": "Больше всего островов, связанных маршрутами",
"cmO_po": "Больше всего факторий",
"cmO_vi": "Больше всего посещённых островов",
"cmO_so": "Больше всего проданных товаров",
"cmO_od": "Больше всего выполненных заказов",
"cmO_go": "Больше всего золота в конце",
"cmU_ca": "Большой трюм",
"cmV_ca": "На 2 товара больше на борту",
"cmU_vo": "Гоночные паруса",
"cmV_vo": "Открытое море стоит 1 ⏳ вместо 2",
"cmU_ne": "Торговая хватка",
"cmV_ne": "+1 🪙 за каждый проданный товар",
"cmU_ar": "Верфь",
"cmV_ar": "Фактории и маршруты: −1 🪙",
"cmU_do": "Таможня",
"cmV_do": "Твои пошлины приносят 2 🪙",
"cmU_dk": "Докеры",
"cmV_dk": "Всегда загружаешься доверху",
"cmU_re": "Слава",
"cmV_re": "+2 ★ за каждый заказ",
"cmU_ex": "Картография",
"cmV_ex": "+2 🪙 за каждый новый остров",
"cmRs": "Продолжить игру",
"cmRsD": "Вас ждёт игра от {d} ({a} ⏳ из {b}).",
"cmSv": "Игра сохранена: запустите её тем же составом, чтобы продолжить.",
"cmE_rn": "Заработано в игре",
"cmE_go": "Остаток золота (5 🪙 = 1 ★)",
"cmT_to": "Живой шлагбаум: {v} 🪙 за счёт остальных",
"cmT_so": "Продаст песок на пляже: {v} товаров",
"cmT_vi": "Не сидится на месте: {v} островов",
"cmT_od": "Клиент всегда прав: {v} заказов",
"tu_cm1": "Каждое действие стоит часов. Ты ходишь, пока отстаёшь от всех.",
"tu_cm2": "Загрузи товар и продай там, где его берут. Чем больше продают, тем ниже цена, а остальные дорожают.",
"tu_cm3": "Строй фактории и маршруты. Маршрут экономит время, а за проход по твоему тебе платят!",
"tu_cm4": "Собери товары для заказа и сдай его в одной из своих факторий.",
"tu_cm5": "В своих факториях улучшай корабль. Мест мало: выбери свой стиль раньше других.",
"tu_cm6": "Три цели, новые в каждой игре, дают много очков в конце. Побеждает тот, у кого больше ★.",
"lg_cmpT": "{a}: всех разорили пошлины в Архипелаге",
"cmOs": "Заказы"
},
"zh": {
"n_cmp": "群岛商栈",
"d_cmp": "打造你的航海公司：一切公开，每小时都宝贵",
"r_cmp": "每个行动都要花费小时 ⏳，永远由用时最少的人行动。运货、卖货、建商栈 🏠 和航线。所有小时用完后，★ 最多者获胜。",
"cmpLT": "⏳ 时长",
"cmpL": "远航模式（约 50 分钟）",
"cmpL0": "普通时长",
"cmpLD": "小时数增加一半，可以建得更大。游戏会自动保存，可以改天继续。",
"cmB0": "谁先开始？",
"cmB1": "先手要用小时来换，还能最先选择港口。",
"cmBy": "我出 {v} 小时",
"cmBn": "我放弃",
"cmP0": "选择你的出发港",
"cmP1": "在那里免费获得第一座商栈。",
"cmPk": "在这里落脚",
"cmW": "{n} 正在思考…",
"cmGo0": "点金色岛屿前往，或在此行动。",
"cmGo": "前往",
"cmSea": "走外海，免过路费",
"cmLd": "装货",
"cmSe": "卖出",
"cmOd": "交付",
"cmPo": "建商栈",
"cmRo": "开辟航线",
"cmBuy": "买下 {n} 的航线",
"cmUp": "升级船只",
"cmFi": "捕鱼",
"cmUn": "撤销这一步",
"cmBk": "返回",
"cmOr": "订单：在你的任一商栈交付",
"cmNx": "下一个订单",
"cmPr": "出产",
"cmWa": "收购",
"cmFar": "太远了：只能一座岛一座岛地走。",
"cmTk": "用时最少的人行动",
"cmYou": "轮到你了",
"cmLast": "最后几小时！",
"cmOb3": "结束时：第一名 {a} ★，第二名 {b} ★",
"cmOb2": "结束时：第一名 {a} ★",
"cmO_net": "航线连接的岛屿最多",
"cmO_po": "商栈最多",
"cmO_vi": "到访岛屿最多",
"cmO_so": "卖出货物最多",
"cmO_od": "完成订单最多",
"cmO_go": "结束时金币最多",
"cmU_ca": "大货舱",
"cmV_ca": "多装 2 件货物",
"cmU_vo": "竞速帆",
"cmV_vo": "外海航行只需 1 ⏳，而非 2",
"cmU_ne": "生意头脑",
"cmV_ne": "每卖出一件货物 +1 🪙",
"cmU_ar": "造船厂",
"cmV_ar": "商栈和航线：−1 🪙",
"cmU_do": "海关",
"cmV_do": "你的过路费变为 2 🪙",
"cmU_dk": "码头工人",
"cmV_dk": "每次都能装满",
"cmU_re": "声望",
"cmV_re": "每完成一个订单 +2 ★",
"cmU_ex": "制图术",
"cmV_ex": "每到一座新岛 +2 🪙",
"cmRs": "继续上次游戏",
"cmRsD": "{d} 的游戏还在等你们（{a} ⏳ / {b}）。",
"cmSv": "游戏已保存：同样的人再次打开即可继续。",
"cmE_rn": "游戏中获得",
"cmE_go": "剩余金币（5 🪙 = 1 ★）",
"cmT_to": "人形收费站：从别人身上赚了 {v} 🪙",
"cmT_so": "能在沙滩上卖沙子：卖出 {v} 件",
"cmT_vi": "一刻也闲不住：到访 {v} 座岛",
"cmT_od": "顾客就是上帝：完成 {v} 单",
"tu_cm1": "每个行动都花小时。只要你落在最后，就继续行动。",
"tu_cm2": "装上货物，卖到收购它的岛。卖得越多价格越低，其他货物则涨价。",
"tu_cm3": "建商栈和航线。航线省时间，别人走你的航线要付钱给你！",
"tu_cm4": "凑齐订单的货物，在你的任一商栈交付。",
"tu_cm5": "在你的商栈升级船只。名额有限，抢先选好你的路线。",
"tu_cm6": "每局有三个不同目标，结束时大加分。★ 最多者获胜。",
"lg_cmpT": "{a} 在群岛靠过路费让大家破产",
"cmOs": "订单"
},
"he": {
"n_cmp": "תחנות המסחר של הארכיפלג",
"d_cmp": "בנו חברת ספנות: הכול גלוי, כל שעה חשובה",
"r_cmp": "כל פעולה עולה שעות ⏳, ותמיד משחק מי שהכי מאחור. הובילו, מכרו, בנו תחנות 🏠 ונתיבים. כשנגמרות השעות, מי שיש לו הכי הרבה ★ מנצח.",
"cmpLT": "⏳ משך",
"cmpL": "הפלגה ארוכה (כ-50 דק')",
"cmpL0": "משך רגיל",
"cmpLD": "פי אחת וחצי שעות, כדי לבנות עוד יותר. המשחק נשמר: אפשר לעצור ולהמשיך ביום אחר.",
"cmB0": "מי ראשון?",
"cmB1": "המקום הראשון עולה בשעות. הוא גם בוחר נמל לפני כולם.",
"cmBy": "לוקחים ב-{v} ש'",
"cmBn": "פס",
"cmP0": "בחירת נמל הבית",
"cmP1": "תחנת המסחר הראשונה שם בחינם.",
"cmPk": "להתיישב כאן",
"cmW": "{n} במחשבות…",
"cmGo0": "נגיעה באי זהוב כדי להפליג אליו, או פעולה כאן.",
"cmGo": "להפליג לשם",
"cmSea": "בים הפתוח, בלי אגרה",
"cmLd": "להעמיס",
"cmSe": "למכור",
"cmOd": "לספק",
"cmPo": "לבנות תחנה",
"cmRo": "לפתוח נתיב",
"cmBuy": "לקנות את הנתיב של {n}",
"cmUp": "לשדרג את הספינה",
"cmFi": "לדוג",
"cmUn": "ביטול המהלך",
"cmBk": "חזרה",
"cmOr": "הזמנות, לאספקה מכל תחנה שלך",
"cmNx": "ההזמנה הבאה",
"cmPr": "מייצר",
"cmWa": "קונה",
"cmFar": "רחוק מדי: מפליגים מאי לאי.",
"cmTk": "משחק מי שניצל הכי פחות שעות",
"cmYou": "תורך",
"cmLast": "שעות אחרונות!",
"cmOb3": "בסוף: {a} ★ למקום ראשון, {b} ★ לשני",
"cmOb2": "בסוף: {a} ★ למקום ראשון",
"cmO_net": "הכי הרבה איים מחוברים בנתיבים",
"cmO_po": "הכי הרבה תחנות",
"cmO_vi": "הכי הרבה איים שבוקרו",
"cmO_so": "הכי הרבה סחורות שנמכרו",
"cmO_od": "הכי הרבה הזמנות שסופקו",
"cmO_go": "הכי הרבה זהב בסוף",
"cmU_ca": "בטן ספינה גדולה",
"cmV_ca": "עוד 2 סחורות על הסיפון",
"cmU_vo": "מפרשי מרוץ",
"cmV_vo": "הים הפתוח עולה 1 ⏳ במקום 2",
"cmU_ne": "חוש למסחר",
"cmV_ne": "‎+1 🪙 לכל סחורה שנמכרת",
"cmU_ar": "מספנה",
"cmV_ar": "תחנות ונתיבים: ‎−1 🪙",
"cmU_do": "מכס",
"cmV_do": "האגרות שלך מכניסות 2 🪙",
"cmU_dk": "צוות רציף",
"cmV_dk": "תמיד מעמיסים עד הסוף",
"cmU_re": "מוניטין",
"cmV_re": "‎+2 ★ לכל הזמנה שסופקה",
"cmU_ex": "מיפוי",
"cmV_ex": "‎+2 🪙 בכל אי חדש",
"cmRs": "להמשיך את המשחק",
"cmRsD": "המשחק שלכם מ-{d} מחכה ({a} ⏳ מתוך {b}).",
"cmSv": "המשחק נשמר: פתחו אותו שוב עם אותם אנשים כדי להמשיך.",
"cmE_rn": "נצברו במשחק",
"cmE_go": "זהב שנשאר (5 🪙 = 1 ★)",
"cmT_to": "מחסום אגרה מהלך: {v} 🪙 על חשבון האחרים",
"cmT_so": "ימכור חול בחוף הים: {v} סחורות",
"cmT_vi": "לא יושבים רגע במקום: {v} איים",
"cmT_od": "הלקוח תמיד צודק: {v} הזמנות",
"tu_cm1": "כל פעולה עולה שעות. משחקים כל עוד נמצאים הכי מאחור.",
"tu_cm2": "מעמיסים סחורה ומוכרים היכן שקונים אותה. ככל שמוכרים יותר, המחיר יורד והאחרים עולים.",
"tu_cm3": "בונים תחנות ונתיבים. נתיב חוסך זמן, ומי שעובר בשלך משלם לך!",
"tu_cm4": "אוספים את הסחורות להזמנה ומספקים מאחת התחנות שלך.",
"tu_cm5": "בתחנות שלך משדרגים את הספינה. המקומות מוגבלים: כדאי לבחור סגנון לפני האחרים.",
"tu_cm6": "שלוש מטרות, שונות בכל משחק, שוות הרבה בסוף. הכי הרבה ★ מנצח.",
"lg_cmpT": "{a}: האגרות בארכיפלג רוששו את כולם",
"cmOs": "הזמנות"
},
"pt": {
"n_cmp": "Os Entrepostos do Arquipélago",
"d_cmp": "Crie sua companhia marítima: tudo está à vista, cada hora conta",
"r_cmp": "Cada ação custa horas ⏳, e quem está mais atrás sempre joga. Transporte, venda, construa entrepostos 🏠 e rotas. Quando as horas acabam, vence quem tem mais ★.",
"cmpLT": "⏳ Duração",
"cmpL": "Grande travessia (≈ 50 min)",
"cmpL0": "Duração normal",
"cmpLD": "Metade a mais de horas, para construir ainda mais. A partida fica salva: vocês podem parar e continuar outro dia.",
"cmB0": "Quem joga primeiro?",
"cmB1": "O primeiro lugar custa horas. Também escolhe o porto antes dos outros.",
"cmBy": "Fico com ele por {v} h",
"cmBn": "Passo",
"cmP0": "Escolha seu porto de partida",
"cmP1": "Seu primeiro entreposto lá é grátis.",
"cmPk": "Me instalar aqui",
"cmW": "{n} está pensando…",
"cmGo0": "Toque numa ilha dourada para ir até lá, ou aja aqui.",
"cmGo": "Ir até lá",
"cmSea": "Pelo mar aberto, sem pedágio",
"cmLd": "Carregar",
"cmSe": "Vender",
"cmOd": "Entregar",
"cmPo": "Construir entreposto",
"cmRo": "Traçar uma rota",
"cmBuy": "Comprar a rota de {n}",
"cmUp": "Melhorar o barco",
"cmFi": "Pescar",
"cmUn": "Desfazer a jogada",
"cmBk": "Voltar",
"cmOr": "Pedidos, entregues de qualquer entreposto seu",
"cmNx": "O próximo pedido",
"cmPr": "Produz",
"cmWa": "compra",
"cmFar": "Longe demais: viaja-se de ilha em ilha.",
"cmTk": "Joga quem usou menos horas",
"cmYou": "Sua vez",
"cmLast": "Últimas horas!",
"cmOb3": "No fim: {a} ★ para o 1º lugar, {b} ★ para o 2º",
"cmOb2": "No fim: {a} ★ para o 1º lugar",
"cmO_net": "Mais ilhas ligadas pelas suas rotas",
"cmO_po": "Mais entrepostos",
"cmO_vi": "Mais ilhas visitadas",
"cmO_so": "Mais produtos vendidos",
"cmO_od": "Mais pedidos entregues",
"cmO_go": "Mais ouro no final",
"cmU_ca": "Porão grande",
"cmV_ca": "Mais 2 produtos a bordo",
"cmU_vo": "Velas de corrida",
"cmV_vo": "Mar aberto custa 1 ⏳ em vez de 2",
"cmU_ne": "Tino comercial",
"cmV_ne": "+1 🪙 por produto vendido",
"cmU_ar": "Estaleiro",
"cmV_ar": "Entrepostos e rotas: −1 🪙",
"cmU_do": "Alfândega",
"cmV_do": "Seus pedágios rendem 2 🪙",
"cmU_dk": "Estivadores",
"cmV_dk": "Você sempre carrega até o topo",
"cmU_re": "Renome",
"cmV_re": "+2 ★ por pedido entregue",
"cmU_ex": "Cartografia",
"cmV_ex": "+2 🪙 a cada ilha nova",
"cmRs": "Retomar a partida",
"cmRsD": "A partida de {d} espera por vocês ({a} ⏳ de {b}).",
"cmSv": "Partida salva: abram este jogo de novo com as mesmas pessoas para continuar.",
"cmE_rn": "Ganhas no jogo",
"cmE_go": "Ouro restante (5 🪙 = 1 ★)",
"cmT_to": "Pedágio ambulante: {v} 🪙 às custas dos outros",
"cmT_so": "Venderia areia na praia: {v} produtos vendidos",
"cmT_vi": "Não para quieto: {v} ilhas visitadas",
"cmT_od": "O cliente tem sempre razão: {v} pedidos entregues",
"tu_cm1": "Cada ação custa horas. Você joga enquanto estiver mais atrás que todos.",
"tu_cm2": "Carregue um produto e venda onde compram. Quanto mais se vende, mais o preço cai, e os outros sobem.",
"tu_cm3": "Construa entrepostos e rotas. Uma rota economiza tempo, e quem passa pela sua paga a você!",
"tu_cm4": "Reúna os produtos de um pedido e entregue a partir de um entreposto seu.",
"tu_cm5": "Nos seus entrepostos, melhore o barco. As vagas são limitadas: escolha seu estilo antes dos outros.",
"tu_cm6": "Três objetivos, diferentes a cada partida, rendem muito no fim. Vence quem tem mais ★.",
"lg_cmpT": "{a} levou todos à falência com pedágios no Arquipélago",
"cmOs": "Pedidos"
}
};
for(const l in TX)if(GI18N[l])Object.assign(GI18N[l].ui,TX[l]);
/* ---------- règles (pures : mêmes fonctions pour le jeu et les robots de .sim/cmp_sim.js) ---------- */
const CM={G:['🍍','🪵','🐚','🌶️'],
 SZ:{2:[3,4,12],3:[4,4,15],4:[4,5,18],5:[5,5,22],6:[5,6,26]},H:{2:40,3:36,4:32,5:28,6:26},
 GO:6,CA:4,LD:2,P0:5,PX:7,
 /* améliorations : prix de base (+2 par amélioration déjà prise) */
 U:{ca:[6,'📦'],vo:[8,'⛵'],ne:[7,'💰'],ar:[5,'🔨'],do:[5,'🛃'],dk:[4,'🏗️'],re:[6,'🎖️'],ex:[5,'🧭']},
 /* objectifs de fin : 3 tirés au sort, visibles dès le départ */
 O:{net:'🔗',po:'🏠',vi:'🧭',so:'💰',od:'📜',go:'👑'},OV:[6,3]};
const cmR=n=>Math.floor(Math.random()*n),cmSh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=cmR(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
/* carte : grille irrégulière, reliée, chaque île a au moins deux voisines */
function cmMap(n){const[C,R,T]=CM.SZ[n];for(let tr=0;tr<400;tr++){
 let cells=[];for(let y=0;y<R;y++)for(let x=0;x<C;x++)cells.push([x,y]);const drop=new Set(cmSh(cells).slice(0,C*R-T).map(String));cells=cells.filter(c=>!drop.has(String(c)));
 const id=new Map(cells.map((c,i)=>[String(c),i])),E=[],has=new Set();
 const ad=(a,b)=>{const k=a<b?a+'-'+b:b+'-'+a;if(!has.has(k)){has.add(k);E.push({a:Math.min(a,b),b:Math.max(a,b),o:null})}};
 cells.forEach(([x,y],i)=>{const r=id.get([x+1,y]+''),d=id.get([x,y+1]+'');if(r!=null&&Math.random()<.78)ad(i,r);if(d!=null&&Math.random()<.78)ad(i,d);
  const dr=id.get([x+1,y+1]+''),L=id.get([x-1,y+1]+'');if(Math.random()<.5){if(dr!=null&&Math.random()<.4)ad(i,dr)}else if(L!=null&&Math.random()<.4){const u=cells[i];const a=id.get([u[0]-1,u[1]]+''),b=id.get([u[0],u[1]+1]+'');if(a==null||b==null||!has.has(Math.min(a,b)+'-'+Math.max(a,b)))ad(i,L)}});
 const nb=cells.map(()=>[]);E.forEach(e=>{nb[e.a].push(e.b);nb[e.b].push(e.a)});if(nb.some(l=>l.length<2||l.length>5))continue;
 const S=new Set([0]),q=[0];while(q.length)for(const v of nb[q.pop()])if(!S.has(v)){S.add(v);q.push(v)}if(S.size<cells.length)continue;
 /* produits : répartis à égalité, jamais deux îles voisines avec le même si possible */
 let best=null,bs=1e9;for(let k=0;k<60;k++){const p=cmSh(cells.map((_,i)=>i%4)),w=cmSh(cells.map((_,i)=>i%4));let s=0;cells.forEach((_,i)=>{if(p[i]==w[i])s+=50});E.forEach(e=>{if(p[e.a]==p[e.b])s+=3;if(w[e.a]==w[e.b])s+=2});if(s<bs){bs=s;best=[p,w]}}
 const[p,w]=best;p.forEach((v,i)=>{if(v==w[i])w[i]=(v+1+cmR(3))%4});
 return{N:cells.map(([x,y],i)=>({x:+(x+.5+(Math.random()-.5)*.3).toFixed(2),y:+(y+.5+(Math.random()-.5)*.3).toFixed(2),p:p[i],w:w[i],o:[]})),E,C,R}}
 return cmMap(n)}
/* commandes : liste fixée au départ, n+1 ouvertes et la suivante visible (rien de caché d'utile) */
const CMO=[[[1,1],6],[[2,1],8],[[1,1,1],10],[[2,2],11],[[2,1,1],13]];
function cmOrd(k){const L=[];let sh=[];while(L.length<k){if(!sh.length)sh=cmSh([0,0,1,1,2,2,3,4]);const[q,v]=CMO[sh.pop()],a=cmSh([0,1,2,3]);L.push({c:q.map((x,i)=>[a[i],x]),v})}return L}
function cmNew(order){const n=order.length,M=cmMap(n),g={...M,H:CM.H[n],pr:CM.G.map(()=>CM.P0),od:cmOrd(n*7+8),oo:[],on:0,ob:cmSh(Object.keys(CM.O)).slice(0,3),ux:Object.fromEntries(Object.keys(CM.U).map(k=>[k,n>3?2:1])),pl:{},qq:0,lg:[]};
 order.forEach(p=>g.pl[p]={h:0,at:-1,q:0,go:CM.GO,ca:[0,0,0,0],up:[],rn:0,vi:[],so:0,od:0,to:0});for(let i=0;i<=n;i++)g.oo.push(g.on++);return g}
const cmHas=(p,u)=>p.up.includes(u),cmCap=p=>CM.CA+(cmHas(p,'ca')?2:0),cmLd=p=>p.ca[0]+p.ca[1]+p.ca[2]+p.ca[3];
const cmPC=(g,n)=>Math.max(1,2+g.N.filter(x=>x.o.includes(n)).length-(cmHas(g.pl[n],'ar')?1:0)),cmRC=(g,n)=>cmHas(g.pl[n],'ar')?1:2,cmBC=4;
const cmUC=(g,n,u)=>CM.U[u][0]+2*g.pl[n].up.length;
const cmEd=(g,a,b)=>g.E.find(e=>(e.a==a&&e.b==b)||(e.a==b&&e.b==a)),cmNb=(g,i)=>g.E.filter(e=>e.a==i||e.b==i).map(e=>[e.a==i?e.b:e.a,e]);
/* à qui de jouer : le moins d'heures ; à égalité, qui attend depuis le plus longtemps */
function cmCur(g,order){let c=null;for(const n of order){const p=g.pl[n];if(!p||p.h>=g.H)continue;if(!c||p.h<g.pl[c].h||(p.h==g.pl[c].h&&p.q<g.pl[c].q))c=n}return c}
/* traversée : [heures, péage, à qui] ; large (w) = par la pleine mer, sans péage */
function cmSail(g,n,e,w){const p=g.pl[n],sea=cmHas(p,'vo')?1:2;if(w||!e.o)return[sea,0,null];if(e.o==n)return[1,0,null];return[1,cmHas(g.pl[e.o]||{up:[]},'do')?2:1,e.o]}
function cmSell(g,n){const p=g.pl[n],w=g.N[p.at].w,k=p.ca[w],b=cmHas(p,'ne')?1:0;let s=0,pr=g.pr[w];for(let i=0;i<k;i++){s+=pr+b;pr=Math.max(1,pr-1)}return[k,s,pr]}
const cmCan=(p,o)=>o.c.every(([k,q])=>p.ca[k]>=q);
/* coups possibles, dans la forme envoyée au réseau */
function cmMoves(g,n){const p=g.pl[n],I=g.N[p.at],L=[];
 for(const[v,e]of cmNb(g,p.at)){const[h,t]=cmSail(g,n,e);if(p.go>=t)L.push({m:'go',v});if(t&&cmSail(g,n,e,1)[0]>h||t&&p.go<t)L.push({m:'go',v,w:1})}
 if(cmLd(p)<cmCap(p))L.push({m:'ld'});if(p.ca[I.w])L.push({m:'se'});
 g.oo.forEach(i=>{if(I.o.includes(n)&&cmCan(p,g.od[i]))L.push({m:'od',v:i})});
 if(!I.o.includes(n)&&I.o.length<2&&p.go>=cmPC(g,n))L.push({m:'po'});
 for(const[v,e]of cmNb(g,p.at)){if(!e.o&&p.go>=cmRC(g,n))L.push({m:'ro',v});else if(e.o&&e.o!=n&&p.go>=cmBC)L.push({m:'by',v})}
 if(I.o.includes(n))for(const u in CM.U)if(g.ux[u]>0&&!p.up.includes(u)&&p.go>=cmUC(g,n,u))L.push({m:'up',v:u});
 L.push({m:'fi'});return L}
function cmDo(g,n,a){const p=g.pl[n],I=g.N[p.at],ev={n,m:a.m,v:a.v};let h=1;
 if(a.m=='go'){const e=cmEd(g,p.at,a.v),[hh,t,o]=cmSail(g,n,e,a.w);h=hh;if(t){p.go-=t;ev.t=t;ev.o=o;if(g.pl[o]){g.pl[o].go+=t;g.pl[o].to+=t}}ev.f=p.at;p.at=a.v;if(!p.vi.includes(a.v)){p.vi.push(a.v);if(cmHas(p,'ex')){p.go+=2;ev.s=2}}}
 else if(a.m=='ld'){const full=I.o.includes(n)||cmHas(p,'dk'),k=Math.min(cmCap(p)-cmLd(p),full?9:CM.LD);p.ca[I.p]+=k;ev.k=k;ev.g=I.p;I.o.forEach(o=>{if(o!=n&&g.pl[o]){g.pl[o].go++;g.pl[o].to++;(ev.ow=ev.ow||[]).push(o)}})}
 else if(a.m=='se'){const[k,s,pr]=cmSell(g,n);p.ca[I.w]=0;p.go+=s;p.so+=k;g.pr=g.pr.map((x,i)=>i==I.w?pr:Math.min(CM.PX,x+1));ev.k=k;ev.s=s;ev.g=I.w}
 else if(a.m=='od'){const o=g.od[a.v];o.c.forEach(([k,q])=>p.ca[k]-=q);const r=o.v+(cmHas(p,'re')?2:0);p.rn+=r;p.od++;o.by=n;ev.r=r;g.oo=g.oo.filter(x=>x!=a.v);if(g.on<g.od.length)g.oo.push(g.on++)}
 else if(a.m=='po'){p.go-=cmPC(g,n);const r=I.o.length?2:3;I.o.push(n);p.rn+=r;ev.r=r}
 else if(a.m=='ro'){p.go-=cmRC(g,n);cmEd(g,p.at,a.v).o=n;p.rn++;ev.r=1}
 else if(a.m=='by'){const e=cmEd(g,p.at,a.v),o=g.pl[e.o];p.go-=cmBC;ev.o=e.o;if(o){o.go+=cmBC;o.rn--}e.o=n;p.rn++;ev.r=1}
 else if(a.m=='up'){p.go-=cmUC(g,n,a.v);p.up.push(a.v);g.ux[a.v]--;p.rn+=2;ev.r=2}
 else{p.go++;ev.m='fi'}
 ev.h=h;ev.at=p.at;p.h+=h;p.q=++g.qq;g.lg.push(ev);if(g.lg.length>14)g.lg.shift();return ev}
/* plus grand réseau : îles reliées par mes routes */
function cmNet(g,n){const m={},F=i=>m[i]==null?i:(m[i]=F(m[i])),ids=new Set();g.E.forEach(e=>{if(e.o==n){ids.add(e.a);ids.add(e.b);const a=F(e.a),b=F(e.b);if(a!=b)m[a]=b}});const c={};ids.forEach(i=>{const r=F(i);c[r]=(c[r]||0)+1});return Math.max(0,...Object.values(c))}
const cmOV=(g,n,o)=>{const p=g.pl[n];return o=='net'?cmNet(g,n):o=='po'?g.N.filter(x=>x.o.includes(n)).length:o=='vi'?p.vi.length:o=='so'?p.so:o=='od'?p.od:p.go};
/* points des objectifs : 6 au premier, 3 au second (égalité : on partage, arrondi vers le bas ; à deux, rien pour le second) */
function cmOb(g,order){const R={};order.forEach(n=>R[n]={});for(const o of g.ob){const v=Object.fromEntries(order.map(n=>[n,cmOV(g,n,o)])),V=[...new Set(Object.values(v))].sort((a,b)=>b-a),A=order.filter(n=>v[n]==V[0]&&V[0]>0),B=order.length>2&&A.length==1&&V[1]>0?order.filter(n=>v[n]==V[1]):[];
 A.forEach(n=>R[n][o]=A.length==1?CM.OV[0]:Math.floor((CM.OV[0]+(order.length>2?CM.OV[1]:0))/A.length));B.forEach(n=>R[n][o]=Math.floor(CM.OV[1]/B.length))}return R}
function cmSc(g,order){const O=cmOb(g,order),R={};order.forEach(n=>{const p=g.pl[n],go=Math.floor(p.go/5);R[n]={rn:p.rn,go,ob:O[n],t:p.rn+go+Object.values(O[n]).reduce((a,b)=>a+b,0)}});return R}
/* enchère de départ : jouer (et choisir son port) en premier se paie en heures */
function cmBid(g,order,yes){const b=g.bd;if(yes){b.v=b.who==null?0:b.v+1;b.who=b.in[b.i];b.i=(b.i+1)%b.in.length}else{const n=b.in.splice(b.i,1)[0];b.out.unshift(n);if(b.i>=b.in.length)b.i=0}
 if(b.in.length==1){const w=b.in[0];g.pl[w].h=b.who==w?b.v:0;b.rk=[w,...b.out];b.rk.forEach((n,i)=>g.pl[n].q=i-99);b.end=1;return true}return false}
const cmStart=(g,n,i)=>{const p=g.pl[n];p.at=i;p.vi=[i];g.N[i].o.push(n);p.rn+=3;p.st=i};
/* ---------- partie ---------- */
const SVK='terra:cmp',TB=30,TO=45,TP=75;
const cmSave=()=>{try{const d=JSON.parse(localStorage.getItem(SVK)||'null');return d&&Array.isArray(d.o)&&d.g&&d.g.pl&&Array.isArray(d.g.N)&&Array.isArray(d.g.E)&&d.o.every(n=>d.g.pl[n])?d:null}catch(e){return null}};
const cmWho=s=>{const g=s.game;return g.st=='b'?g.bd.in[g.bd.i]:g.st=='o'?g.bd.rk[g.bd.p]:g.cu};
GAMES.cmp={icon:'⚓',min:2,max:6,dur:35,tags:['skill'],opts:['cmpL'],CM,core:{moves:cmMoves,cur:cmCur,nb:cmNb,GV},
 init(s){const g=s.game,n=s.order.length;Object.assign(g,cmNew(s.order));if((s.gopt||{}).cmpL)g.H=Math.round(g.H*1.5);const o=cmSh(s.order);g.bd={in:o,i:0,v:0,who:null,out:[]};g.n=0;g.r=0;this.wt(s,TB,'b',o[0])},
 wt(s,t,st,n){const g=s.game,q=s.order.length;/* à plusieurs, des tours plus courts : on attend moins */gWait(g,st=='p'?(q<4?TP:q<5?60:45):t,st);g.need=[n];g.ac=0;s.order.forEach(x=>{g.sc[x]=cmSc(g,s.order)[x].t})},
 act(s,from,a){const g=s.game;if(from!=cmWho(s)&&!(a.un&&g.un&&g.un.n==from))return false;
  if(g.st=='b'){if(a.b==null)return false;g.by=a.b?1:0;g.ac=1;g.done[from]=1;return true}
  if(g.st=='o'){const i=+a.o;if(!g.N[i]||g.N[i].o.length)return false;g.op=i;g.ac=1;g.done[from]=1;return true}
  if(a.un){/* ↩️ le dernier coup, tant que personne n'a joué depuis (rien n'était caché : on n'apprend rien) */
   if(!g.un||g.un.n!=from)return false;const b=JSON.parse(g.un.s);Object.assign(g,b);g.un=null;g.ud=(g.ud||0)+1;g.cu=from;this.wt(s,TP,'p',from);return true}
  const q=a.a;if(!q||!cmMoves(g,from).some(x=>x.m==q.m&&x.v==q.v&&!!x.w==!!q.w))return false;
  const sn=JSON.stringify({N:g.N,E:g.E,pr:g.pr,oo:g.oo,on:g.on,od:g.od,ux:g.ux,pl:g.pl,qq:g.qq,lg:g.lg});cmDo(g,from,{m:q.m,v:q.v,w:q.w?1:0});g.un={n:from,s:sn};g.ac=1;g.done[from]=1;return true},
 next(s){const g=s.game,w=cmWho(s);
  if(g.st=='b'){if(cmBid(g,s.order,g.ac&&g.by)){g.bd.p=0;this.port(s)}else this.wt(s,TB,'b',g.bd.in[g.bd.i]);return}
  if(g.st=='o'){if(s.order.includes(w)){let i=g.ac?g.op:-1;if(i<0){const F=g.N.map((x,j)=>j).filter(j=>!g.N[j].o.length);i=F.sort((a,b)=>cmNb(g,b).length-cmNb(g,a).length)[0]}cmStart(g,w,i)}g.bd.p++;this.port(s);return}
  if(!g.ac&&s.order.includes(w)&&g.pl[w].h<g.H){cmDo(g,w,{m:'fi'});g.un=null}this.turn(s)},
 port(s){const g=s.game,b=g.bd;while(b.p<b.rk.length&&!s.order.includes(b.rk[b.p]))b.p++;if(b.p>=b.rk.length){s.order.forEach(n=>{if(g.pl[n].at<0)g.pl[n].at=0});return this.turn(s)}this.wt(s,TO,'o',b.rk[b.p])},
 turn(s){const g=s.game,c=cmCur(g,s.order);if(!c){s.order.forEach(x=>{g.sc[x]=cmSc(g,s.order)[x].t});g.un=null;g.over=1;return}g.cu=c;this.wt(s,TP,'p',c)},
 fin(s){const g=s.game,S=cmSc(g,s.order),pts={};g.fs=S;s.order.forEach(n=>pts[n]=S[n].t);return{pts}},
 log(s){const g=s.game,L=[];const m=Math.max(...s.order.map(n=>g.pl[n].to)),W=s.order.filter(n=>g.pl[n].to==m);if(m>=6&&W.length==1)L.push({k:'cmpT',n:W});return L},
 /* 💾 reprise : mêmes personnes, plus tard */
 lob(s,host){const d=host&&cmSave();if(!d)return'';const on=GKit.gPl(s);if(on.length!=d.o.length||!d.o.every(n=>on.includes(n)))return'';
  return `<div class="cmrs"><span>💾 ${GT('cmRsD',{d:new Date(d.t).toLocaleDateString(LANG,{day:'numeric',month:'long'}),a:Math.min(...d.o.map(n=>d.g.pl[n].h)),b:d.g.H})}</span><button class="pri" data-gload="1">${GT('cmRs')}</button></div>`},
 load(s){const d=cmSave();if(!d)return false;s.order=GKit.gPl(s).filter(n=>d.o.includes(n));const g=s.game={...d.g,id:'cmp',k:(d.g.k||0)+1,done:{},rx:{},un:null,over:0};g.sc=g.sc||{};if(g.st=='o')this.port(s);else this.turn(s);return true},
 ...cmUI()};
/* ---------- affichage ---------- */
function cmUI(){
const K=x=>CM.G[x],mu=(i,q)=>q>3?K(i)+'×'+q:K(i).repeat(q),E_=n=>`<bdi dir="ltr">${n}</bdi>`,cst=(h,o)=>`<small dir="ltr">⏳${h}${o?` · ${o}`:''}</small>`,oc=o=>o.c.map(([k,q])=>K(k).repeat(q)).join('');
/* carte */
function map(s,o){const g=s.game,W=g.C*100,H=g.R*100,px=i=>[g.N[i].x*100,g.N[i].y*100],C=n=>col(n),cur=cmWho(s);
 const nb=new Set(o.nb||[]),last=g.lg[g.lg.length-1];
 const ed=g.E.map(e=>{const[a,b]=px(e.a),[c,d]=px(e.b),on=o.sel!=null&&o.me!=null&&((e.a==o.sel&&e.b==o.me)||(e.b==o.sel&&e.a==o.me)),nw=last&&(last.m=='ro'||last.m=='by')&&e.o==last.n&&[e.a,e.b].includes(last.at)&&[e.a,e.b].includes(last.v);
  return `<g class="cme ${e.o?'ow':''} ${on?'on':''} ${nw?'nw':''}"><line x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>${e.o?`<line class="r2" pathLength="1" style="stroke:${C(e.o)}" x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`:''}</g>`}).join('');
 const is=g.N.map((x,i)=>{const[a,b]=px(i),r=31+(i*7%5);return `<g class="cmi ${nb.has(i)?'nb':''} ${o.sel===i?'sel':''} ${o.free&&x.o.length?'dim':''}" transform="translate(${a} ${b})" data-ci="${i}" role="button" tabindex="0" aria-label="${K(x.p)} → ${K(x.w)} ${g.pr[x.w]}${x.o.length?' · '+esc(x.o.join(', ')):''}">
  <ellipse class="sh" cy="3" rx="${r+10}" ry="${r+8}"/><path class="sd" d="M${-r} 2C${-r-2} ${-r*.7} ${-r*.4} ${-r-3} ${r*.2} ${-r}S${r+6} ${-r*.4} ${r} ${r*.25} ${r*.3} ${r+3} ${-r*.25} ${r}S${-r} ${r*.6} ${-r} 2Z"/><path class="gr" transform="scale(.76) translate(0 -2)" d="M${-r} 2C${-r-2} ${-r*.7} ${-r*.4} ${-r-3} ${r*.2} ${-r}S${r+6} ${-r*.4} ${r} ${r*.25} ${r*.3} ${r+3} ${-r*.25} ${r}S${-r} ${r*.6} ${-r} 2Z"/>
  <text class="g1" y="-2">${K(x.p)}</text><g transform="translate(${r-5} ${r-8})"><rect class="bw" x="-21" y="-13" width="43" height="26" rx="13"/><text class="g2" x="-8">${K(x.w)}</text><text class="g3" x="11">${g.pr[x.w]}</text></g>
  ${x.o.map((n,j)=>`<g class="cmh ${last&&last.m=='po'&&last.n==n&&last.at==i?'nw':''}" transform="translate(${-r+4+j*21} ${-r+2})"><path d="M-10 -1L0 -11 10 -1V10H-10Z" style="fill:${C(n)}"/></g>`).join('')}<circle class="hit" r="46"/></g>`}).join('');
 const by={};const sh=s.order.filter(n=>g.pl[n].at>=0).map(n=>{const p=g.pl[n],j=by[p.at]=(by[p.at]??-1)+1,[a,b]=px(p.at);const mv=last&&last.n==n&&last.m=='go'&&last.f!=null,[c,d]=mv?px(last.f):[a,b];
  return `<g class="cms ${mv?'mv':''} ${n==cur?'cu':''}" style="--x:${a-26+j*15}px;--y:${b+27+(j%2)*7}px;--fx:${c-26}px;--fy:${d+27}px"><g class="bob"><path class="sl" style="fill:${C(n)}" d="M0 -23L13 -4H0ZM-2 -19V-4H-11Z"/><path class="hl" d="M-15 -1H15L10 8H-10Z"/></g></g>`}).join('');
 return `<svg class="cmm" viewBox="-8 -6 ${W+26} ${H+16}" style="--r:${W/H}">${ed}${is}${sh}</svg>`}
/* piste des heures : la personne la plus à gauche joue */
function trk(s){const g=s.game,cur=g.st=='p'?g.cu:null,st={};return `<div class="cmt" dir="ltr" data-tip="${esc(GT('cmTk'))}"><i class="cmtb"></i>${[.25,.5,.75].map(x=>`<i class="cmtt" style="left:${x*100}%"></i>`).join('')}${s.order.map(n=>{const h=Math.min(g.H,g.pl[n].h),j=st[h]=(st[h]??-1)+1;return `<span class="cmtd ${n==cur?'cu':''}" style="left:${h/g.H*100}%;--j:${j};background:${col(n)}"></span>`}).join('')}<b>⏳ ${g.H}</b></div>`}
function pls(s,m){const g=s.game,cur=cmWho(s);return `<div class="cmp">${s.order.map(n=>{const p=g.pl[n];return `<div class="cmpr ${n==cur?'cu':''} ${n==m?'me':''}" data-rxp="${esc(n)}"><span class="cmn">${DT(n)}<span>${esc(n)}</span></span><span class="cmv" dir="ltr"><b>★${g.sc[n]||0}</b><b>🪙${p.go}</b><b>⏳${Math.max(0,g.H-p.h)}</b></span><span class="cmc" dir="ltr">${[0,1,2,3].map(k=>K(k).repeat(p.ca[k])).join('')}${'<i></i>'.repeat(Math.max(0,cmCap(p)-cmLd(p)))}${p.up.length?`<em>${p.up.map(u=>CM.U[u][1]).join('')}</em>`:''}</span></div>`}).join('')}</div>`}
/* marché, commandes, objectifs */
function inf(s,m){const g=s.game,p=g.pl[m],L=g.od[g.on],O=cmOb(g,s.order),ob=GV.cmo;
 return `<div class="cmx"><div class="cmos"><small>📜 ${g.qq<s.order.length*6?GT('cmOr'):GT('cmOs')}</small>${g.oo.map(i=>{const o=g.od[i];return `<span class="cmo ${p&&cmCan(p,o)?'ok':''}" dir="ltr">${oc(o)}<b>★${o.v}</b></span>`}).join('')}${L?`<span class="cmo nx" dir="ltr" data-tip="${esc(GT('cmNx'))}">${oc(L)}<b>★${L.v}</b></span>`:''}</div>
 <div class="cmbs">${g.ob.map(o=>{const A=s.order.filter(n=>O[n][o]>=CM.OV[0]/2&&cmOV(g,n,o)==Math.max(...s.order.map(x=>cmOV(g,x,o))));return `<button class="cmb ${ob==o?'sel':''}" data-cob="${o}" aria-expanded="${ob==o}" aria-label="${esc(GT('cmO_'+o))}">${CM.O[o]}${A.slice(0,3).map(n=>DT(n)).join('')}</button>`}).join('')}</div>
 ${g.ob.includes(ob)?`<div class="cmbd"><b>${CM.O[ob]} ${GT('cmO_'+ob)}</b><small>${GT(s.order.length>2?'cmOb3':'cmOb2',{a:CM.OV[0],b:CM.OV[1]})}</small><p>${[...s.order].sort((a,b)=>cmOV(g,b,ob)-cmOV(g,a,ob)).map(n=>`<span>${DT(n)}${esc(n)} <b>${cmOV(g,n,ob)}</b></span>`).join('')}</p></div>`:''}</div>`}
/* dernier(s) coup(s), en images : lisible dans toutes les langues */
function tick(s){const g=s.game,T=e=>{const r=e.r?` +${e.r}★`:'';return e.m=='go'?`⛵${e.t?` 🛃 −${e.t}🪙`:''}${e.s?` +${e.s}🪙`:''}`:e.m=='ld'?`📥 ${mu(e.g,e.k)}`:e.m=='se'?`💰 ${mu(e.g,e.k)} +${e.s}🪙`:e.m=='od'?`📜${r}`:e.m=='po'?`🏠${r}`:e.m=='ro'?`🌉${r}`:e.m=='by'?`🤝 🌉${r}`:e.m=='up'?`${CM.U[e.v][1]}${r}`:'🎣 +1🪙'};
 return `<div class="cmg" aria-live="polite">${g.lg.slice(-3).map((e,i,a)=>`<span class="${i==a.length-1?'nw':''}">${DT(e.n)}<bdi dir="ltr">${T(e)}</bdi>${e.o?`<bdi class="cmgo">${DT(e.o)}+🪙</bdi>`:''}</span>`).join('')}</div>`}
const btn=(a,ic,tx,h,o,x)=>`<button class="cma ${x||''}" data-cma='${JSON.stringify(a)}'><i>${ic}</i><span>${tx}</span>${cst(h,o)}</button>`;
function acts(s,m,sel){const g=s.game,p=g.pl[m],I=g.N[p.at],M=cmMoves(g,m),has=(k,v,w)=>M.some(x=>x.m==k&&(v==null||x.v==v)&&!!x.w==!!w),B=[];
 if(GV.cmu&&!I.o.includes(m))GV.cmu=0;
 if(GV.cmu)return `<div class="cmus">${Object.keys(CM.U).filter(u=>!p.up.includes(u)).map(u=>`<button class="cmuu" data-cma='${JSON.stringify({m:'up',v:u})}' ${has('up',u)?'':'disabled'}><i>${CM.U[u][1]}</i><span><b>${GT('cmU_'+u)}</b><small>${GT('cmV_'+u)}</small></span><em dir="ltr">${g.ux[u]>0?`🪙${cmUC(g,m,u)} ★2`:'✕'}</em></button>`).join('')}</div><button class="ghost" id="cmub">◀ ${GT('cmBk')}</button>`;
 const nb=sel!=null&&sel!=p.at&&cmEd(g,p.at,sel);
 if(nb){const e=nb,[h,t,o]=cmSail(g,m,e);if(has('go',sel))B.push(btn({m:'go',v:sel},'⛵',GT('cmGo'),h,t?`−${t}🪙 ${DT(o)}`:'','pri'));if(has('go',sel,1))B.push(btn({m:'go',v:sel,w:1},'🌊',GT('cmSea'),cmSail(g,m,e,1)[0],'',has('go',sel)?'':'pri'));
  if(!e.o)B.push(has('ro',sel)?btn({m:'ro',v:sel},'🌉',GT('cmRo'),1,`−${cmRC(g,m)}🪙 · ★1`):'');else if(has('by',sel))B.push(btn({m:'by',v:sel},'🤝',GT('cmBuy',{n:esc(e.o)}),1,`−${cmBC}🪙 · ★1`))}
 else{const[k,v]=cmSell(g,m);g.oo.forEach(i=>{if(has('od',i)){const o=g.od[i];B.push(btn({m:'od',v:i},'📜',GT('cmOd')+' '+E_(oc(o)),1,`+${o.v+(cmHas(p,'re')?2:0)}★`,'pri'))}});
  if(has('se'))B.push(btn({m:'se'},'💰',GT('cmSe')+' '+E_(mu(I.w,k)),1,`+${v}🪙`,'pri'));
  if(has('ld')){const q=Math.min(cmCap(p)-cmLd(p),I.o.includes(m)||cmHas(p,'dk')?9:CM.LD);B.push(btn({m:'ld'},'📥',GT('cmLd')+' '+E_(mu(I.p,q)),1))}
  if(has('po'))B.push(btn({m:'po'},'🏠',GT('cmPo'),1,`−${cmPC(g,m)}🪙 · ★${I.o.length?2:3}`));
  if(I.o.includes(m)&&p.up.length<8)B.push(`<button class="cma ${has('up')?'':'mu'}" id="cmup"><i>⚙️</i><span>${GT('cmUp')}</span><small dir="ltr">⏳1 · 🪙… ★2</small></button>`);
  B.push(btn({m:'fi'},'🎣',GT('cmFi'),1,'+1🪙','mu'))}
 return `<div class="cmas">${B.join('')}</div>`}
return{
 view(s){const g=s.game,m=meN(),pl=s.order.includes(m),w=cmWho(s),my=w==m,key=g.k;
  if(pl&&g.st!='b'&&GV.cmsv!==key){GV.cmsv=key;try{const{un,...q}=g;localStorage.setItem(SVK,JSON.stringify({t:Date.now(),o:s.order,g:q}))}catch(e){}}
  if(GV.cmk!==key){GV.cmk=key;GV.cms=null;GV.cmu=0}let sel=GV.cms;
  const wait=GT('cmW',{n:B(w)});
  if(g.st=='b'){const b=g.bd,v=b.who==null?0:b.v+1;return{html:`<div class="card c cmw"><h3>${GT('cmB0')}</h3><p class="gsub">${GT('cmB1')}</p><div class="cmbl">${b.in.map((n,i)=>`<span class="${i==b.i?'cu':''}">${DT(n)}${esc(n)}${b.who==n?` <b dir="ltr">⏳${b.v}</b>`:''}</span>`).join('')}${b.out.map(n=>`<span class="out">${DT(n)}${esc(n)}</span>`).join('')}</div>${my?`<div class="cmbb"><button class="pri" data-cb="1">${GT('cmBy',{v})}</button><button class="ghost" data-cb="0">${GT('cmBn')}</button></div>`:`<p class="gsub">${wait}</p>`}${map(s,{})}${inf(s,m)}</div>`,mine:my,hint:my?GT('cmB0'):wait,
   bind(){cbOb();$$('[data-cb]').forEach(e=>e.onclick=()=>gs({b:+e.dataset.cb}))}}}
  if(g.st=='o'){if(sel!=null&&g.N[sel].o.length)sel=GV.cms=null;const x=sel!=null&&g.N[sel];return{html:`<div class="card c cmw"><h3>${my?GT('cmP0'):wait}</h3><p class="gsub">${my&&x?`${GT('cmPr')} ${K(x.p)} · ${GT('cmWa')} ${K(x.w)}`:GT('cmP1')}</p>${map(s,{sel,free:1,nb:my?g.N.map((y,i)=>i).filter(i=>!g.N[i].o.length):[]})}${my?`<button class="pri wide" id="cmok" ${x?'':'disabled'}>⚓ ${GT('cmPk')}</button>`:''}${inf(s,m)}</div>`,mine:my,hint:my?GT('cmP0'):wait,
   bind(){cbOb();tap(i=>{if(!my||g.N[i].o.length)return;GV.cms=GV.cms===i?null:i;render()});const b=$('#cmok');if(b)b.onclick=()=>gs({o:GV.cms})}}}
  const p=g.pl[m],at=pl?p.at:null,nbs=my?cmNb(g,at).map(x=>x[0]):[],x=sel!=null?g.N[sel]:pl?g.N[at]:null,far=my&&sel!=null&&sel!=at&&!nbs.includes(sel),fin=Math.min(...s.order.map(n=>g.H-g.pl[n].h))<=3;
  const un=g.un&&g.un.n==m?`<button class="ghost cmun" id="cmun">↩️ ${GT('cmUn')}</button>`:'';
  const pan=my?`<p class="cmmsg">${far?GT('cmFar'):x?`${GT('cmPr')} ${K(x.p)} · ${GT('cmWa')} ${K(x.w)} ${E_(g.pr[x.w]+'🪙')}`:''}</p>${far?'':acts(s,m,sel)}${un}${sel==null&&!GV.cmu&&g.qq<12?`<p class="gsub">${GT('cmGo0')}</p>`:''}`:`<p class="cmmsg">${x&&sel!=null?`${GT('cmPr')} ${K(x.p)} · ${GT('cmWa')} ${K(x.w)} ${E_(g.pr[x.w]+'🪙')}`:wait}</p>${un}`;
  return{html:`<div class="card c cmw cmz"><div class="cmL">${trk(s)}${map(s,{sel,me:at,nb:nbs})}${tick(s)}</div><div class="cmR"><div class="cmpan">${pan}</div>${inf(s,m)}${pls(s,m)}</div></div>`,mine:my,hint:my?(fin?'⏳ '+GT('cmLast'):GT('cmYou')):wait,
   bind(){cbOb();if(GV.cmsn!==key){const f=GV.cmsn==null;GV.cmsn=key;if(!f)try{const l=g.lg[g.lg.length-1]||{};ftone(my&&w!=l.n?[[523,0,.07],[784,.08,.12]]:l.m=='se'||l.m=='od'?[[660,0,.05],[880,.06,.09]]:[[440,0,.05]])}catch(e){}}
    tap(i=>{if(my&&i===GV.cms&&nbs.includes(i)){const M=cmMoves(g,m),a=M.find(q=>q.m=='go'&&q.v==i);if(a)return gs({a})}GV.cmu=0;GV.cms=GV.cms===i||i===at?null:i;render()});
    $$('[data-cma]').forEach(b=>b.onclick=()=>gs({a:JSON.parse(b.dataset.cma)}));const u=$('#cmup'),k=$('#cmub'),z=$('#cmun');if(u)u.onclick=()=>{GV.cmu=1;render()};if(k)k.onclick=()=>{GV.cmu=0;render()};if(z)z.onclick=()=>gs({un:1})}}},
 endView(s){const g=s.game,S=g.fs||cmSc(g,s.order),m=meN();if(g.over)try{localStorage.removeItem(SVK)}catch(e){}
  const T=[['to','🛃',n=>g.pl[n].to],['so','💰',n=>g.pl[n].so],['vi','🧭',n=>g.pl[n].vi.length],['od','📜',n=>g.pl[n].od]],U=new Set(),R=[];T.forEach(([k,ic,f])=>{const v=Math.max(0,...s.order.map(f)),W=s.order.filter(n=>f(n)==v&&!U.has(n));if(v>1&&W.length==1&&s.order.filter(n=>f(n)==v).length==1){U.add(W[0]);R.push([k,ic,W[0],v])}});
  return `${g.over?'':`<p class="gnote">💾 ${GT('cmSv')}</p>`}<div class="cmf"><div class="cmfr cmfh"><span></span><span data-tip="${esc(GT('cmE_rn'))}">🏝️</span>${g.ob.map(o=>`<span data-tip="${esc(GT('cmO_'+o))}">${CM.O[o]}</span>`).join('')}<span data-tip="${esc(GT('cmE_go'))}">🪙</span><b>★</b></div>${[...s.order].filter(n=>S[n]).sort((a,b)=>S[b].t-S[a].t).map((n,i)=>`<div class="cmfr ga ${n==m?'me':''}" ${dl(i,.3)}><span class="cmn">${DT(n)}<span>${esc(n)}</span></span><span>${S[n].rn}</span>${g.ob.map(o=>`<span>${S[n].ob[o]||'·'}</span>`).join('')}<span>${S[n].go}</span><b>${S[n].t}</b></div>`).join('')}</div>
  <p class="mut cmlg">🏝️ ${GT('cmE_rn')} · ${g.ob.map(o=>CM.O[o]+' '+GT('cmO_'+o)).join(' · ')} · 🪙 ${GT('cmE_go')}</p>
  ${R.length?`<div class="cmtr">${R.map(([k,ic,n,v],i)=>`<div class="ga" ${dl(i+3,.3)}><i>${ic}</i><span><b>${B(n)}</b><small>${GT('cmT_'+k,{v})}</small></span></div>`).join('')}</div>`:''}<div class="cmfm">${g.N.some(x=>x.o.length)?map({...s,game:{...g,lg:[]}},{}):''}</div>`}}}
const cbOb=()=>$$('[data-cob]').forEach(b=>b.onclick=()=>{GV.cmo=GV.cmo==b.dataset.cob?null:b.dataset.cob;render()});
const tap=f=>$$('.cmm [data-ci]').forEach(e=>{e.onclick=()=>f(+e.dataset.ci);e.onkeydown=x=>{if(x.key=='Enter'||x.key==' '){x.preventDefault();f(+e.dataset.ci)}}});

/* ---------- guide animé ---------- */
const ts=(x,y,e,w,d)=>TU.e(x,y,'🏝️',d||0,'p big')+TU.e(x,y+26,TU.cd(e+(w?' · '+w:'')),(d||0)+.2,'p'),tl=(L)=>`<svg class="tub" viewBox="0 0 300 180">${L.map(([a,b,c,d,k,w])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" style="stroke:${k||'#8fc7d6'};stroke-width:${w||3};stroke-dasharray:${w?'none':'6 6'}"/>`).join('')}</svg>`;
GAMES.cmp.tut=[
 {k:'tu_cm1',d:8,s:()=>tl([[30,90,270,90,'#8fc7d6',6]])+[0,1,2].map(i=>TU.e([110,170,60][i],60,TU.av(i,false),0,i==2?'o':'','--o:2.4s')).join('')+TU.mv(60,60,200,60,TU.av(2,false),2.4,'','--op0:0')+TU.e(60,122,TU.cd('▶','ok'),.6,'p o','--o:2.2s')+TU.e(110,122,TU.cd('▶','ok'),3.8,'p')+TU.e(270,122,'⏳',.2,'p')},
 {k:'tu_cm2',d:8,s:()=>tl([[60,80,240,80]])+ts(60,70,'🍍')+ts(240,70,'💰 🍍 5',0,.3)+TU.mv(60,118,240,118,'⛵',1.8)+TU.e(60,150,'🍍🍍',1,'p o','--o:1.9s')+TU.e(240,150,TU.pt('+9 🪙'),3.6,'p')+TU.e(150,40,TU.cd('🍍 5 → 3'),4.6,'p')},
 {k:'tu_cm3',d:8,s:()=>tl([[60,80,240,80,'#ef8354',7]])+ts(60,70,'🏠')+ts(240,70,'🏠',0,.2)+TU.mv(60,124,240,124,'⛵',1)+TU.e(150,50,TU.cd('🛃 +1 🪙'),2,'p')+TU.e(150,24,TU.av(0,false),2.3,'p')},
 {k:'tu_cm4',d:7,s:()=>TU.e(80,60,TU.cd('📜 🍍🍍🪵'),.1,'p')+TU.e(80,110,'🏠',.8,'p big')+TU.e(160,110,'→',1.2,'p')+TU.e(225,110,TU.pt('★ 8'),1.6,'p')},
 {k:'tu_cm5',d:7,s:()=>['📦','⛵','💰','🧭'].map((e,i)=>TU.e(54+64*i,70,e,.2+.4*i,'p big')).join('')+TU.e(150,125,TU.cd('⚙️ ★ 2','ok'),2.2,'p')},
 {k:'tu_cm6',d:7,s:()=>['🔗','🏠','🧭'].map((e,i)=>TU.e(80+70*i,62,e,.2+.4*i,'p big')+TU.e(80+70*i,100,TU.pt('★ 6'),.5+.4*i,'p')).join('')+TU.e(150,146,'🏆',2.2,'p big')}];

/* 📥 reprise demandée par l'hôte */
if(typeof document!='undefined'){const G0=W.GAct;W.GAct=function(s,from,a){if(a&&a.t=='gload'){if(from==s.host&&s.phase=='lobby'&&s.gsel=='cmp'&&GAMES.cmp.load){s.gjoin=[];s.gres=null;s.cru=null;if(GAMES.cmp.load(s)){s.phase='game';s.gid=Date.now().toString(36);bump()}}return true}return G0.apply(this,arguments)};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-gload]');if(b)send({t:'gload'})});
const c=document.createElement('style');c.id='cmp-css';c.textContent=`
.cmm{display:block;width:100%;max-height:min(72vh,680px);margin:4px auto;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;border-radius:18px;background:radial-gradient(circle at 30% 15%,#3aa9c6,#1c7696 60%,#135a78)}
[data-theme=dark] .cmm{background:radial-gradient(circle at 30% 15%,#1d6480,#124660 60%,#0c3349)}
.cmm text{text-anchor:middle;dominant-baseline:central;pointer-events:none}
.cme line{stroke:#fff;stroke-opacity:.35;stroke-width:3;stroke-dasharray:2 9;stroke-linecap:round}.cme.ow line{stroke:#fff;stroke-opacity:.9;stroke-width:12;stroke-dasharray:none}.cme .r2.r2{stroke-opacity:1;stroke-width:7.500}.cme.on line:first-child{stroke:#ffd76a;stroke-opacity:1;stroke-width:13;stroke-dasharray:none}
.cme.nw .r2{stroke-dasharray:1;animation:cmdr .7s ease both}@keyframes cmdr{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.cmi{outline:none;cursor:pointer}.cmi .hit{fill:transparent}.cmi .sh{fill:#fff;fill-opacity:.13}.cmi .sd{fill:#f6dca2}.cmi .gr{fill:#7dbf6b}[data-theme=dark] .cmi .sd{fill:#d9bd84}[data-theme=dark] .cmi .gr{fill:#4f9a5c}
.cmi .g1{font-size:33px}.cmi .g2{font-size:18px}.cmi .g3{font:800 17px Nunito,Rubik,sans-serif;fill:#173a4d}.cmi .bw{fill:#fff;stroke:#173a4d33;stroke-width:1.5}
.cmi.nb .sh{fill:#ffd76a;fill-opacity:.9;animation:cmpu 1.4s ease-in-out infinite alternate}@keyframes cmpu{to{fill-opacity:.5}}.cmi.sel .sh{fill:#ffd76a;fill-opacity:1;animation:none;stroke:#fff;stroke-width:4}.cmi.dim{opacity:.6}.cmi:focus-visible .sh{stroke:#fff;stroke-width:4}
@media (hover:hover){.cmi:hover .sd{filter:brightness(1.08)}}
.cmh path{stroke:#fff;stroke-width:2.500;stroke-linejoin:round}.cmh.nw path{animation:cmpop .5s cubic-bezier(.3,1.6,.5,1) both}@keyframes cmpop{from{transform:scale(0)}}
.cms{pointer-events:none;transform:translate(var(--x),var(--y))}.cms.mv{animation:cmmv .75s cubic-bezier(.45,.05,.3,1) both}@keyframes cmmv{from{transform:translate(var(--fx),var(--fy))}}
.cms .sl{stroke:#fff;stroke-width:1.500;stroke-linejoin:round}.cms .hl{fill:#6b3f22;stroke:#fff;stroke-width:1.500}.cms.cu .bob{animation:cmbo 1.2s ease-in-out infinite alternate}@keyframes cmbo{from{transform:translateY(1px) rotate(-3deg) scale(1.15)}to{transform:translateY(-4px) rotate(3deg) scale(1.15)}}
.cmt{position:relative;height:30px;margin:2px 56px 8px 12px}.cmtb{position:absolute;inset:12px 0 auto;height:6px;border-radius:9px;background:color-mix(in srgb,var(--mut) 30%,transparent)}.cmtt{position:absolute;top:9px;width:2px;height:12px;background:color-mix(in srgb,var(--mut) 45%,transparent)}
.cmtd{position:absolute;top:7px;width:16px;height:16px;margin-left:-8px;border-radius:50%;border:2px solid #fff;box-shadow:0 1px 4px #0006;transform:translateY(calc(var(--j)*-5px));transition:left .5s}.cmtd.cu{width:22px;height:22px;top:4px;margin-left:-11px;z-index:2;box-shadow:0 0 0 3px var(--gold,#e8a33a)}.cmt>b{position:absolute;right:-54px;top:5px;font:700 13px/20px Nunito,Rubik,sans-serif;white-space:nowrap}
.cmp{display:grid;gap:4px;margin:8px 0}.cmpr{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1px 8px;align-items:center;padding:5px 10px;border-radius:12px;background:var(--paper2);border:2px solid transparent;text-align:start}.cmpr.cu{border-color:var(--gold,#e8a33a)}
.cmn{display:flex;align-items:center;gap:6px;min-width:0;font-weight:800;font-size:14px}.cmn>span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cmv{display:flex;gap:9px;font:700 13.5px Nunito,Rubik,sans-serif;font-variant-numeric:tabular-nums}.cmv b:first-child{color:var(--gold-t,#c77d0a)}[data-theme=dark] .cmv b:first-child{color:#ffcf6b}
.cmc{grid-column:1/-1;display:flex;align-items:center;gap:2px;font-size:14px;line-height:1.2;justify-content:flex-start}.cmc i{width:13px;height:13px;border-radius:4px;border:1.500px dashed color-mix(in srgb,var(--mut) 60%,transparent)}.cmc em{margin-left:auto;font-style:normal;letter-spacing:1px}
.cmx{margin-top:12px}.cmos{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px}.cmos>small{flex-basis:100%;color:var(--mut);font-weight:700}.cmo{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:10px;background:var(--paper2);font-size:15px;border:2px solid transparent}.cmo b{font:800 13.5px Nunito,Rubik,sans-serif}.cmo.ok{border-color:#2aa36b}.cmo.nx{opacity:.5;border:2px dashed var(--edge2)}
.cmbs{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:10px}.gw .cmb,.cmb{display:inline-flex;align-items:center;gap:5px;min-height:40px;min-width:52px;justify-content:center;padding:5px 12px;border-radius:12px;font-size:18px;background:var(--paper2);box-shadow:none;border:2px solid transparent}.cmb.sel{border-color:var(--gold,#e8a33a)}.cmb .dot{margin:0}
.cmbd{margin:8px auto 0;padding:9px 12px;border-radius:12px;background:var(--paper2);display:grid;gap:3px;max-width:420px}.cmbd small{color:var(--mut)}.cmbd p{display:flex;flex-wrap:wrap;gap:4px 12px;justify-content:center;margin:3px 0 0;font-size:14px}
.cmg{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;min-height:28px;margin:6px 0}.cmg>span{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:99px;background:var(--paper2);font:700 13px Nunito,Rubik,sans-serif;opacity:.55}.cmg .nw{opacity:1;animation:cmpop2 .35s both}@keyframes cmpop2{from{opacity:0;transform:translateY(6px)}}
.cmpan{min-height:60px}.cmmsg{margin:4px 0 8px;font:700 14.5px Nunito,Rubik,sans-serif}.cmas{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.gw .cma,.cma{display:grid;grid-template-columns:auto minmax(0,1fr);gap:0 8px;align-items:center;text-align:start;padding:8px 11px;border-radius:14px;min-height:54px;width:100%}.cma i{font-style:normal;font-size:22px;grid-row:1/3}.cma span{font:800 14px/1.2 Nunito,Rubik,sans-serif;overflow-wrap:anywhere}.cma bdi{white-space:nowrap}.cma small{font:700 12.5px Nunito,Rubik,sans-serif;opacity:.85;display:flex;align-items:center;gap:3px;flex-wrap:wrap}.cma.mu{opacity:.8}.cma:only-child,.cma:last-child:nth-child(odd){grid-column:1/-1}
.cmus{display:grid;gap:6px;margin-bottom:8px}.gw .cmuu,.cmuu{display:flex;align-items:center;gap:10px;text-align:start;padding:7px 11px;border-radius:13px;width:100%}.cmuu i{font-style:normal;font-size:22px}.cmuu span{flex:1;min-width:0;display:grid;font-size:14px;line-height:1.25}.cmuu small{font-weight:600;opacity:.8;font-size:12.5px}.cmuu em{font:800 13px Nunito,Rubik,sans-serif;white-space:nowrap}
.cmun{margin-top:8px}.cmbl{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0}.cmbl span{display:inline-flex;align-items:center;gap:5px;padding:5px 11px;border-radius:99px;background:var(--paper2);font-weight:700;border:2px solid transparent}.cmbl .dot{padding:0}.cmbl .cu{border-color:var(--gold,#e8a33a)}.cmbl .out{opacity:.8}.cmbb{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:10px}
.cmrs{display:grid;gap:8px;margin:10px 0;padding:11px;border-radius:14px;background:var(--paper2);font-size:14px;text-align:center}
.cmf{display:grid;gap:4px;margin-top:10px}.cmfr{display:grid;grid-template-columns:minmax(0,1.800fr) repeat(6,minmax(0,.7fr));align-items:center;gap:2px;padding:6px 10px;border-radius:11px;background:var(--paper2);text-align:center;font-variant-numeric:tabular-nums}.cmfr.me{outline:2px solid var(--gold,#e8a33a);outline-offset:-2px}.cmfh{background:none;padding-block:0}.cmfr>b{font-size:17px}@media(max-width:430px){.cmfr{grid-template-columns:repeat(6,minmax(0,1fr))}.cmfr>:first-child{grid-column:1/-1}.cmfh>:first-child{display:none}}.cmlg{font-size:12px;margin:6px 0}
.cmtr{display:grid;gap:6px;margin:10px 0}.cmtr>div{display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:12px;background:var(--paper2);text-align:start}.cmtr i{font-style:normal;font-size:24px}.cmtr small{display:block;color:var(--mut)}.cmfm{max-width:360px;margin:12px auto 0}.cmfm .cmi{pointer-events:none}
@media(max-width:430px){.cmw{padding-inline:9px}.cmv{gap:7px}}
@media(min-width:1100px){.card.cmz{width:min(1060px,calc(100vw - 104px));position:relative;left:50%;transform:translateX(-50%);animation:none!important;display:grid;grid-template-columns:minmax(0,1.150fr) minmax(0,1fr);gap:18px;align-items:start}[dir=rtl] .card.cmz{left:auto;right:50%;transform:translateX(50%)}}
@media(prefers-reduced-motion:reduce){.cmm *,.cmg *{animation:none!important}}
`;document.head.appendChild(c)}
})();
