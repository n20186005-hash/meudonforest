import type { NearbyPlace } from './index';

const forest = 'https://www.onf.fr/vivre-la-foret/foret-domaniale-pres-de-chez-moi/%2B/174b%3A%3Aforet-domaniale-de-meudon.html';
const department = 'https://www.hauts-de-seine.fr/sortir-et-decouvrir/patrimoine-vert/les-grands-espaces-naturels/la-foret-de-meudon';
const walk = 'https://destination.hauts-de-seine.fr/balade-3-etangs-en-foret-de-meudon.html';
const onf = 'Office national des forêts (ONF)';
const chavilleWalk = 'https://destination.hauts-de-seine.fr/randonnee-foret-meudon-chaville-hauts-de-seine.html';

export const forestPlaces: NearbyPlace[] = [
  {
    slug: 'etang-de-villebon', name: 'Étang de Villebon', town: 'Meudon', category: 'forest', manager: onf, source: forest, more: department,
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/EtangVillebon.jpg',
      credit: 'Félix Potuit · Domaine public / Public domain',
      page: 'https://commons.wikimedia.org/wiki/File:EtangVillebon.jpg',
    },
    text: {
      fr: ["Plusieurs étangs du massif remontent aux aménagements hydrauliques entrepris pour alimenter les jardins du château de Meudon. Le département indique que Villebon est aujourd’hui alimenté par les eaux pluviales.", "Le bassin ouvre une vue sur la forêt depuis les chemins de berge. Prenez le temps de regarder la transition entre l’eau, la végétation de rive et les arbres.", "Visez l’étang de Villebon sur la carte avant de quitter Meudon. À pied depuis Val-Fleury (RER C), repérez les passages entre la ville et le massif sur la carte forestière.", "Choisissez un aller-retour sur les chemins ouverts après la pluie. Laissez la berge aux pêcheurs et aux oiseaux là où le sentier s’en éloigne.", "Cadrez les reflets depuis un passage en retrait de la berge. Quand le vent agite l’eau, utilisez les troncs et le sentier comme sujet.", "L’étang de Villebon est-il le bassin du Hangar Y ?", "Non. Le bassin du Hangar Y est l’étang de Chalais. Choisissez directement Villebon dans la carte si vous voulez une halte forestière."],
      en: ["Several ponds in the massif date to waterworks built to supply the Château de Meudon gardens. The department identifies Villebon as a rain-fed pond today.", "Shore paths look across the water into the forest. Notice the change from open water to bankside plants and trees.", "Pin Étang de Villebon before leaving Meudon. From Meudon Val-Fleury (RER C), check the forest map for a pedestrian route from town to the pond.", "Use open paths and consider an out-and-back after rain. Give anglers and birds room wherever the marked path leaves the water.", "Frame reflections from a section of path set back from the shore. On a windy day, use the tree trunks and the path as your subject.", "Is this the pond beside Hangar Y?", "Chalais is beside Hangar Y. Choose Villebon on the map for this forest stop."],
      zh: ["林区有些池塘源于为默东城堡花园供水的水利工程。上塞纳省资料指出，维尔邦池塘现在由雨水补给。", "从沿岸步道隔水望向森林，留意开阔水面、岸边植物和林木之间的过渡。", "从默东出发前先在地图标记 Étang de Villebon。从 RER C 的 Meudon Val-Fleury 站步行时，用森林地图确认镇区与池塘之间的步行通道。", "雨后可在开放步道走原路往返。路面离开水边时，请给垂钓者和水鸟留出空间。", "从离水边稍远的步道路段拍倒影。风大时可改拍近处树干和林间小路。", "这是 Y 号机库旁的池塘吗？", "机库旁是 Chalais 池塘。想在林间池畔停留，请在地图上选 Villebon。"],
    },
  },
  {
    slug: 'etang-de-meudon', name: 'Étang de Meudon', town: 'Meudon', category: 'forest', manager: onf, source: forest, more: walk,
    image: {
      url: "/nearby/etang-de-meudon.webp",
      credit: "Decathlon Outdoor",
      page: "https://www.decathlon-outdoor.com/fr-fr/explore/france/tour-de-l-etang-de-meudon-681790540c9e2",
    },
    text: {
      fr: ["Étang de Meudon fait partie du paysage d’étangs de la forêt domaniale. Le circuit départemental des trois étangs replace ces plans d’eau dans une boucle qui part du Val-Fleury.", "Sur le circuit des trois étangs, un pont de pierre franchit le canal qui rejoint Villebon. Observez l’eau et les oiseaux depuis le chemin de berge.", "Depuis Meudon Val-Fleury (RER C), utilisez le tracé départemental ou repérez d’abord l’accès piéton exact à l’étang de Meudon sur la carte.", "Décidez avant le départ si vous faites une halte ou la boucle complète. Le parcours comporte des portions en ville et en forêt.", "Utilisez le bord du bois pour encadrer le bassin. Après une averse, évitez les pentes humides en dehors du chemin.", "Étang de Meudon et Villebon sont-ils le même arrêt ?", "Ce sont deux étangs distincts. Vérifiez les noms sur la carte avant de décider de relier les deux à pied."],
      en: ["Étang de Meudon is part of the state forest’s pond landscape. The department’s three-pond walk puts the waters in context on a loop from Val-Fleury.", "On the three-pond route, a stone bridge crosses the channel to Villebon. Look across the pond for waterbirds from the bankside path.", "From Meudon Val-Fleury (RER C), follow the published walk or identify your pedestrian approach to the Étang de Meudon in advance.", "Decide whether to make a single stop or take the full loop. The published route includes both streets and forest paths.", "Use trees on the forest edge to frame the water. After rain, stay on the path around wet slopes.", "Are Étang de Meudon and Villebon the same stop?", "They are separate ponds. Check the names on your map before deciding to walk between them."],
      zh: ["默东池塘是默东国有森林的池塘之一。上塞纳省发布的三池徒步从 Val-Fleury 出发，沿环线认识这些水体。", "三池徒步会走过连接维尔邦池塘的水道，途中有一座小石桥。可从沿岸步道观察水面和水鸟。", "从 RER C 的 Meudon Val-Fleury 站出发，可参考省旅游局线路，或提前标记 Étang de Meudon 的步行入口。", "出发前决定只去池塘还是走完整环线。公布的线路既有市镇街道，也有林间路径。", "用水边的树干给池塘取景。雨后沿步道走，避开湿滑的裸露斜坡。", "Étang de Meudon 和 Villebon 是同一处吗？", "两处各有独立水面。准备步行串联时，请在地图上分别标记名称。"],
    },
  },
  {
    slug: 'bassin-de-chalais', name: 'Bassin de Chalais', town: 'Meudon', category: 'forest', manager: 'Hangar Y', source: 'https://hangar-y.com/histoire-du-lieu/', more: 'https://hangar-y.com/infos-pratiques/',
    image: {
      url: "/nearby/bassin-de-chalais.webp",
      credit: "Hangar Y",
      page: "https://hangar-y.com/histoire-du-lieu/",
    },
    text: {
      fr: ["Le bassin hexagonal a été aménagé avant les interventions d’André Le Nôtre. La Grande Perspective l’a ensuite intégré à l’axe du domaine de Meudon.","Le bassin restauré se lit comme une pièce de jardin à part entière, avec une roselière et des points de vue sur l’axe paysager. Le Hangar Y constitue un repère à côté de l’eau.","Pour l’accès par le site culturel, visez le Hangar Y avenue de Trivaux. Choisissez l’arrêt avec le calculateur de transport et vérifiez l’entrée du parc sur le site du lieu.","Vérifiez les conditions du parc du Hangar Y avant de partir. Si vous randonnez autour du domaine, gardez l’itinéraire forestier public comme option séparée.","Cadrez l’axe du bassin depuis un chemin ouvert. Pour isoler la roselière et les reflets, décentrez le bâtiment.","Peut-on contourner librement le bassin depuis la forêt ?","Ne comptez pas sur une traversée du domaine culturel. Suivez le parcours indiqué et vérifiez les conditions d’accès au parc."],
      en: ["The hexagonal basin predates André Le Nôtre’s work. The Grande Perspective later incorporated it into the Meudon estate’s main axis.","The restored basin is a garden feature in its own right, with a reed bed and views along the designed landscape. Hangar Y stands beside the water.","For access through the culture venue, aim for Hangar Y on Avenue de Trivaux. Pick a stop using the journey planner and check the venue’s park entrance.","Check the terms for entering the Hangar Y park first. If you are hiking around the estate, plan a separate option using public forest paths.","Frame the basin along its axis from an open path. Keep the building off-centre to bring out the reflections and reeds.","Can I walk freely around the basin from the forest?","Do not rely on cutting through the cultural estate. Follow the signed route and check park access with the venue."],
      zh: ["六边形的沙莱水池早于安德烈·勒诺特尔的园林改造，后来被纳入默东旧庄园的主景观轴线。","修复后的水池有芦苇浅岸和沿景观轴线的视野。水边可以辨认出 Y 号机库。","从文化场馆一侧进入时，导航到 Avenue de Trivaux 的 Hangar Y。可先查公交，再核对场馆公布的园区入口。","请查看机库园区的入园安排。若计划林中徒步，请另外准备一条走公共林道的线路。","从开放步道沿水池长轴取景。拍芦苇和倒影时，可以让机库偏离画面中央。","能从森林直接绕池一周吗？","不要假定能穿过文化场馆园区。请按现场指示行走，并提前向场馆查清园区的入场办法。"],
    },
  },
  {
    slug: 'pierre-aux-moines', name: 'Pierre aux Moines', town: 'Clamart', category: 'heritage', manager: onf, source: forest, more: 'https://pop.culture.gouv.fr/notice/merimee/PA00088096',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/e/e4/Menhir_de_la_Pierre_aux_Moines%2C_Clamart%2C_2020_%281%29.jpg',
      credit: 'Ibex73 · CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Menhir_de_la_Pierre_aux_Moines,_Clamart,_2020_(1).jpg',
    },
    text: {
      fr: ["La Pierre aux Moines est un menhir néolithique. La fiche nationale de protection indique un classement le 9 mai 1895.","Le bloc se découvre sous les arbres, près du carrefour de la Garenne. Son intérêt tient autant au contexte forestier qu’à la pierre elle-même.","Recherchez le menhir, puis vérifiez sur la carte forestière l’accès piéton au carrefour de la Garenne depuis votre arrêt.","Prenez une carte hors ligne et prévoyez un aller-retour si les chemins sont détrempés. Restez sur les passages autorisés autour du monument.","Cadrez la pierre avec les arbres pour montrer son échelle. Les éclaircies en sous-bois permettent de rendre le relief sans éclairage ajouté.","Pourquoi trouve-t-on parfois 1896 dans les guides ?", "Les notices divergent. La date retenue ici est celle de l’arrêté reproduit dans la base patrimoniale du ministère."],
      en: ["Pierre aux Moines is a Neolithic standing stone. France’s national heritage notice dates the protection order to 9 May 1895.","The stone stands among trees near the Carrefour de la Garenne. The woodland setting is part of the experience.","Pin the menhir, then check the walking approach to Carrefour de la Garenne from your chosen public transport stop.","Save an offline forest map and allow for an out-and-back in muddy conditions. Keep to open paths around the protected landmark.","Frame the stone with surrounding trunks to show its scale. Natural light through the canopy brings out the surface.","Why do some guides say 1896?", "Sources differ. The date used here is the one in the protection order reproduced by France’s Ministry of Culture."],
      zh: ["Pierre aux Moines 是新石器时代的立石。法国文化部的遗产档案将列级保护法令日期记为 1895 年 5 月 9 日。","立石位于加雷讷交叉口附近的树林里。除了石块本身，四周的林地也值得观察。","先标记立石，再用森林地图确认从所选交通站点到 Carrefour de la Garenne 的步行入口。","备好离线森林地图。雨后路面泥泞，可缩短行程原路返回；在遗迹附近走开放路径。","可将树干带入画面，交代立石大小。树冠间的自然光有助于表现石块表面。","为什么有攻略写 1896 年？","资料之间存在差异。这里采用法国文化部档案所载保护法令的日期。"],
    },
  },
  {
    slug: 'tapis-vert', name: 'Tapis Vert', town: 'Meudon', category: 'forest', manager: onf, source: 'https://www.onf.fr/onf/%2B/682%3A%3Alonf-et-ses-partenaires-restaurent-le-tapis-vert-de-la-foret-domaniale-de-meudon.html',
    image: {
      url: '/nearby/tapis-vert.jpg',
      credit: 'Ville de Meudon · Chloroville',
      page: 'https://musee.meudon.fr/app/uploads/2024/05/Chloroville_HS_2023.pdf#page=50',
    },
    text: {
      fr: ["Le Tapis Vert appartient à la Grande Perspective voulue par Louvois. L’ONF a restauré cette ouverture paysagère à la lisière de Meudon et Clamart.","Cette pelouse d’environ 600 mètres de long tranche avec les chemins fermés par le sous-bois. Les allées latérales laissent lire la pente et l’axe historique.","Depuis le tram T6 à Meudon-la-Forêt, repérez le côté de la pelouse que vous voulez rejoindre et préparez la liaison à pied.","Parcourez une des allées latérales, puis comparez la vue depuis l’autre extrémité. Les bords boisés offrent une halte lorsque la pelouse est en plein soleil.","Un cadrage en longueur raconte mieux le lieu qu’un gros plan de la pelouse. Essayez aussi de prendre l’axe en biais pour montrer le relief.","La forêt et la perspective sont-elles visibles ensemble ?", "Oui, les bordures boisées encadrent l’axe dégagé. Les allées latérales permettent de passer de l’un à l’autre sans quitter le chemin."],
      en: ["The Tapis Vert formed part of the Grande Perspective commissioned by Louvois. The ONF restored the open landscape feature on the Meudon–Clamart edge.","The roughly 600-metre lawn feels very different from enclosed forest paths. Side avenues reveal both the slope and the historic sightline.","From Meudon-la-Forêt on tram T6, pick the side of the lawn you want to reach and plan your walk to it.","Take one of the side paths before looking back from the opposite end. The wooded edges offer a break when the lawn is in full sun.","A picture along the length explains the site better than a close-up of the grass. Try an oblique angle to show the slope.","Can I see the forest and the formal vista together?", "Yes. Woodland edges frame the open axis, and the side avenues let you move between the two without leaving the path."],
      zh: ["绿毯草地是卢瓦侯爵规划的主景观轴线的一部分。法国国家森林局曾修复这片位于默东与克拉马交界的开阔地。","约 600 米长的草坡与幽深林道形成对比。两侧步道可以看清坡度和历史景观轴线。","从有轨电车 T6 的 Meudon-la-Forêt 站出发，先确定要到草地哪一端，再查步行路线。","可沿侧道走到另一端，回头比较两边的视野。草地晒在太阳下时，可到林缘稍作停留。","沿长轴取景最容易表达空间结构。也可斜拍，让坡度在照片中更明显。","能同时看到森林和规整的草地轴线吗？","可以。树线围合草地，两侧步道便于在林缘与开阔视野之间转换。"],
    },
  },
  {
    slug: 'chene-des-missions', name: 'Chêne des Missions', town: 'Forêt de Meudon, secteur de Chaville', map: 'Chêne des Missions, Forêt de Meudon, France', category: 'forest', manager: onf, source: forest, more: chavilleWalk,
    image: {
      url: "/nearby/chene-des-missions.webp",
      credit: "Decathlon Outdoor",
      page: "https://www.decathlon-outdoor.com/fr-fr/explore/france/une-heure-tranquille-dans-la-foret-de-meudon-63e371d8ae7ee",
    },
    text: {
      fr: ["L’ONF rattache cet arbre à des pratiques religieuses du XIXe siècle. Le nom de l’arbre témoigne d’une autre histoire de la forêt, distincte de celle des chasses royales.","Le sujet est un repère historique en sous-bois. Cherchez le contraste entre le vieux site et la forêt environnante plutôt qu’un vaste panorama.","Depuis Chaville-Rive-Gauche (ligne N), suivez le tracé de la balade forestière chavilloise jusqu’au Chêne des Missions.","Traitez le site comme une courte étape de marche. Emportez la carte du massif et ne prenez pas de raccourci si un passage est fermé.","Photographiez le repère et les arbres voisins ensemble. Laissez les racines et la végétation hors des zones de passage en place.","Est-ce le Chêne de la Vierge ?","Ce sont deux repères distincts. Le Chêne de la Vierge est associé à Viroflay."],
      en: ["The ONF connects this site with nineteenth-century religious practice. Its name records a strand of forest history apart from the royal hunts.","This is a woodland landmark. Look at the relationship between the old site and the surrounding trees rather than expecting an open panorama.","From Chaville Rive Gauche (Line N), use the department’s Chaville Forest Walk to reach the oak.","Treat the site as a short stop on a walk. Carry a forest map and avoid shortcuts around any closure.","Include the landmark and surrounding trees in one frame. Leave roots and ground vegetation outside the path undisturbed.","Is it the Chêne de la Vierge?", "They are separate landmarks. The Chêne de la Vierge is associated with Viroflay."],
      zh: ["法国国家森林局把这处地标与 19 世纪的宗教活动相联系。树名保留了皇家狩猎以外的一段森林历史。","这是林下的历史地标。值得观察的是旧址与周围林木的关系，而不是开阔全景。","乘 N 线到 Chaville-Rive-Gauche，再按省旅游局公布的沙维尔森林路线步行到橡树。","适合把这里作为徒步中的短暂停靠点。携带林区地图，遇到封闭路段不要另闯近道。","把地标和周围的树一同摄入画面。不要为拍照踩踏路外树根和植被。","它就是圣母橡树吗？","两处是不同地标。圣母橡树与维罗夫莱有关。"],
    },
  },
  {
    slug: 'chene-de-la-vierge', name: 'Chêne de la Vierge', town: 'Viroflay', category: 'forest', manager: onf, source: forest, more: 'https://www.ville-viroflay.fr/dhier-a-aujourdhui/',
    image: {
      url: "/nearby/chene-de-la-vierge.webp",
      credit: "Chabe01 · CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:Ch%C3%AAne_Vierge_-_Viroflay_%28FR78%29_-_2025-05-01_-_1.jpg",
    },
    text: {
      fr: ["L’ONF cite le Chêne de la Vierge parmi les arbres associés à des pratiques religieuses au XIXe siècle.","Le site forestier forme une étape à part, entre patrimoine local et promenade de lisière. Le relief compte davantage dans la marche que la distance à vol d’oiseau.","Ciblez le chêne à Viroflay, puis vérifiez le chemin montant depuis Viroflay-Rive-Gauche (ligne N, RER C, T6) avant de partir.","Gardez la visite courte si vous la combinez avec d’autres sites de Viroflay. Restez sur les chemins ouverts au retour.","Pour faire ressortir le repère, utilisez la lumière du sous-bois et incluez un bout de sentier comme référence d’échelle.","Peut-on faire la halte au départ de Viroflay ?", "Oui, mais préparez l’approche piétonne et tenez compte du dénivelé entre la gare et la lisière."],
      en: ["The ONF lists the Chêne de la Vierge among trees associated with religious practice in the nineteenth century.","The woodland landmark combines local heritage with a walk along the forest edge. The slope matters more to the walk than the straight-line distance.","Pin the oak in Viroflay and check the uphill route from Viroflay Rive Gauche (Line N, RER C, T6) before leaving.","Keep the stop short if you are pairing it with other Viroflay sights. Use open paths for the return.","Use soft woodland light and include part of the path in the frame to show scale.","Can I start the walk in Viroflay?", "Yes. Plan the pedestrian approach and allow for the climb from the station to the forest edge."],
      zh: ["法国国家森林局将圣母橡树列为与 19 世纪宗教活动相关的树木之一。","这处林间地标把地方历史与林缘散步结合起来。规划徒步时，坡度比直线距离更重要。","先在地图标出位于维罗夫莱的橡树。从 N 线、RER C 或 T6 的 Viroflay Rive Gauche 站出发前，确认上坡线路。","若同时游览维罗夫莱其他景点，可把橡树安排为一个短停靠点，回程仍按开放步道走。","利用林下柔光，把一段步道带进构图作为尺寸参照。","可以从维罗夫莱步行出发吗？","可以。提前查步行方式，并考虑车站到林缘之间的坡度。"],
    },
  },
  {
    slug: 'etang-d-ursine', name: 'Étang d’Ursine', town: 'Vélizy-Villacoublay', category: 'forest', manager: onf, source: forest,
    more: 'https://www.ville-chaville.fr/culture-patrimoine/le-patrimoine-historique/les-bornes-historiques-436.html',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Chaville_%C3%A9tang_d%27Ursine.JPG',
      credit: 'Claude villetaneuse · CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Chaville_%C3%A9tang_d%27Ursine.JPG',
    },
    text: {
      fr: ["La ville de Chaville associe l’étang au souvenir des guinguettes. La balade forestière départementale relie l’étang au Chêne des Missions.", "La présence de batraciens distingue ce plan d’eau dans les descriptions du département. Regardez la rive depuis le chemin et laissez la végétation humide intacte.", "Suivez le tracé officiel de la balade forestière chavilloise depuis Chaville-Rive-Gauche, sur la ligne N, jusqu’à l’étang d’Ursine.", "Prévoyez une halte à l’étang ou la boucle publiée de 7,3 km. Le terrain est vallonné; vérifiez le retour avant de descendre vers l’eau.", "Cadrez deux plans, la végétation de rive et le miroir d’eau. Évitez de descendre vers les zones humides pour vous approcher des animaux.", "Est-ce l’étang de Villebon ?", "C’est un autre étang, du côté de Chaville et Vélizy. Le départ indiqué pour la boucle est Chaville-Rive-Gauche."],
      en: ["Chaville associates the pond with its former guinguettes. The department’s forest walk links it with the Chêne des Missions.", "The department notes amphibians around the pond. Watch from the path and leave bankside plants undisturbed.", "Take Line N to Chaville Rive Gauche and follow the published Chaville Forest Walk to Étang d’Ursine.", "Choose a short stop or the published 7.3 km loop. The ground is hilly, so check the return path before walking down to the pond.", "Frame the bankside vegetation against the open reflection. Keep out of wet ground instead of approaching animals for a close-up.", "Is this the Étang de Villebon?", "Ursine is a different pond on the Chaville and Vélizy side. The published loop starts at Chaville Rive Gauche."],
      zh: ["沙维尔市把于尔西讷池塘与昔日的林间餐饮娱乐场所联系起来。省旅游局的林间徒步把池塘和传教士橡树串在一起。", "上塞纳省资料指出，池塘周围有两栖动物。请留在步道上观察，不要踩入水边植被。", "乘 N 线到 Chaville-Rive-Gauche，沿省旅游局公布的沙维尔森林线路步行前往池塘。", "可以只在池塘休息，也可以走公布的 7.3 公里环线。林道有坡度，下坡去池边前先查回程。", "可把岸边植物作为前景，把开阔水面作为背景。不要为了拍动物走进潮湿的池岸。", "它和维尔邦池塘一样吗？", "于尔西讷是沙维尔及韦利济一侧的另一处池塘。公布环线的起点是 Chaville-Rive-Gauche。"],
    },
  },
];
