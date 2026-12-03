import type { NearbyPlace } from './index';

const department = 'Département des Hauts-de-Seine';
const cmn = 'Centre des monuments nationaux';
const onf = 'Office national des forêts (ONF)';
const valley = 'https://maisondechateaubriand.hauts-de-seine.fr/vallee-aux-loups.html';

export const regionalPlaces: NearbyPlace[] = [
  {
    slug: 'parc-de-brimborion', name: 'Parc de Brimborion', town: 'Sèvres', category: 'parks', manager: 'Ville de Sèvres',
    source: 'https://www.sevres.fr/brimborion/', more: 'https://www.sevres.fr/actualites/le-parc-de-brimborion-labellise-ecojardin/',
    image: {
      url: '/nearby/parc-de-brimborion.webp',
      credit: 'Guilhem Vellut · CC BY 2.0',
      page: 'https://commons.wikimedia.org/wiki/File:Parc_de_Brimborion_%40_S%C3%A8vres_%2827710026003%29.jpg',
    },
    text: {
      fr: ["Le nom Brimborion a désigné deux propriétés liées au coteau de Sèvres. L’histoire racontée par la ville rattache la première à Madame de Pompadour et au château de Bellevue.", "La pente relie le bas de vallée aux hauteurs. Les allées du parc font sentir ce relief que l’on perçoit moins depuis la ligne de tramway.", "Au départ du T2 à Brimborion, sélectionnez l’entrée du parc à Sèvres. Comparez la montée et la descente si vous poursuivez à Meudon.", "Suivez les chemins ouverts et choisissez une boucle courte pour une première visite. Les marches et les pentes méritent une vérification si vous utilisez une poussette.", "Cadrez le coteau depuis une allée qui montre le changement de niveau. Tenez compte de l’ombre des arbres pour les détails.", "Le château historique se visite-t-il ?", "Prévoyez la visite du parc. La fiche de la ville explique les propriétés anciennes et les vestiges conservés."],
      en: ["The name Brimborion applied to two estates on the Sèvres hillside. The city links the first with Madame de Pompadour and the Château de Bellevue.", "The slope connects the valley with higher ground. The paths reveal a change in level that is less obvious from the tram.", "From Brimborion on tram T2, pin a park entrance in Sèvres. Compare up- and downhill approaches if continuing into Meudon.", "Stay on open paths and try a short loop on a first visit. Check the slope and steps if bringing a pushchair.", "Frame the hillside from a path where the levels are clear. Use soft tree shade when photographing details.", "Can I tour the historic château?", "Plan a park visit. The city’s history page describes the former properties and surviving features."],
      zh: ["布兰博里翁曾是塞夫尔山坡上两处庄园的名字。市政资料把第一处与蓬帕杜夫人和贝尔维城堡联系起来。", "山坡把河谷与高处连在一起。走园路比从有轨电车上更容易感受到高差。", "从 T2 的 Brimborion 站出发，标记塞夫尔一侧的公园入口。若继续去默东，先比较上坡与下坡方向。", "第一次可走一段开放的小环线。有婴儿车时先查台阶和坡度。", "可从园路拍出坡地的高差。拍近处细节时留意树荫。", "能参观历史上的城堡吗？", "请按公园安排行程。市政资料介绍了历史宅邸与保留下来的遗存。"],
    },
  },
  {
    slug: 'maison-des-jardies', name: 'Maison des Jardies', town: 'Sèvres', category: 'culture', manager: cmn,
    source: 'https://maison-jardies.monuments-nationaux.fr/', more: 'https://www.monuments-nationaux.fr/en/conservation-and-research/built-heritage/monument-families/the-homes-of-famous-figures/history-of-the-maison-des-jardies',
    image: {
      url: "/nearby/maison-des-jardies.webp",
      credit: "France Voyage",
      page: "https://www.france-voyage.com/frankrijk-toerisme/landhuis-maison-jardies-2905.htm",
    },
    text: {
      fr: ["Le Centre des monuments nationaux rattache cette maison à Honoré de Balzac puis à Léon Gambetta, qui y mourut en 1882.", "Cette petite demeure raconte deux biographies à une adresse. L’échelle domestique distingue la visite des galeries de la Cité de la céramique.", "Ciblez la Maison des Jardies, côté Sèvres, près de la gare de Sèvres–Ville-d’Avray. Vérifiez le côté de sortie de la gare avant de marcher.", "Choisissez un créneau confirmé par le Centre des monuments nationaux. Gardez du temps pour lire la présentation historique avant de poursuivre votre promenade.", "Pour l’extérieur, composez avec le jardin et la maison. Demandez les consignes avant de photographier à l’intérieur.", "La visite dépend-elle du musée national de céramique ?", "La Maison des Jardies est un site du Centre des monuments nationaux avec ses propres informations de visite."],
      en: ["The Centre des monuments nationaux connects this house with Honoré de Balzac and later Léon Gambetta, who died here in 1882.", "The small home tells two biographies at one address. Its domestic scale makes for a different visit from the ceramics galleries.", "Pin Maison des Jardies on the Sèvres side near Sèvres–Ville-d’Avray station. Check which exit suits your walk.", "Choose a time confirmed by the monument operator. Leave time to read about the house before continuing your walk.", "For outside photographs, compose with both house and garden. Check rules before taking pictures indoors.", "Is it part of the National Ceramics Museum?", "Maison des Jardies is managed by the Centre des monuments nationaux and has its own visitor arrangements."],
      zh: ["法国国家古迹中心将此宅与巴尔扎克及后来住在这里的莱昂·甘必大联系起来。甘必大于 1882 年在此去世。", "小宅展示了同一处地址上的两段人生。住宅尺度与陶瓷博物馆的大展厅形成对比。", "从 Sèvres–Ville-d’Avray 车站前往塞夫尔一侧的 Maison des Jardies。下车前先查合适出口。", "以国家古迹中心确认的场次为准。离开前可以留些时间阅读宅邸的历史介绍。", "拍外观时可以同时纳入住宅和花园。进屋拍摄前核对规定。", "它属于国家陶瓷博物馆吗？", "它由法国国家古迹中心管理，有独立的访客安排。"],
    },
  },
  {
    slug: 'musee-national-de-ceramique', name: 'Musée national de céramique', town: 'Sèvres', category: 'culture', manager: 'Sèvres – Manufacture et Musée nationaux',
    source: 'https://www.sevresciteceramique.fr/l-etablissement.html', more: 'https://www.sevresciteceramique.fr/en/program/agenda/event/visites-manufacture-et-musee.html',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Le_mus%C3%A9e_national_de_C%C3%A9ramique_%C3%A0_S%C3%A8vres_en_2013_01.jpg',
      credit: 'Lionel Allorge · CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Le_mus%C3%A9e_national_de_C%C3%A9ramique_%C3%A0_S%C3%A8vres_en_2013_01.jpg',
    },
    text: {
      fr: ["Le musée s’inscrit dans l’ensemble national de Sèvres, aux côtés de la manufacture. Le rapprochement du patrimoine et de la fabrication donne un contexte aux collections.", "Après la réouverture, les salles permettront de comparer formes, émaux et décors. Commencez par une famille d’objets pour suivre les différences de matières et d’usage d’une vitrine à l’autre.", "Le T2 dessert Musée de Sèvres. Pour une visite des ateliers, rejoignez le point de rendez-vous indiqué sur votre réservation en utilisant les traversées signalées.", "Pendant la fermeture des salles du musée, choisissez une visite programmée de la manufacture dans la billetterie.", "À la réouverture des salles, profitez des changements d’angle pour éviter les reflets sur les vitrines, si la photographie est autorisée.", "Le billet du musée comprend-il les ateliers ?", "Vérifiez le détail de l’offre en cours. L’accès à la manufacture est proposé dans le cadre de visites spécifiques."],
      en: ["The museum is part of the national institution at Sèvres, alongside the manufactory. The working craft gives context to the objects on display.", "When the galleries reopen, compare forms, glazes and decorations across the galleries. Start with one family of objects and follow changes in material and use from case to case.", "Tram T2 serves Musée de Sèvres. For a workshop tour, use signed crossings to reach the meeting point on your booking.", "While the museum galleries are closed, choose a scheduled manufactory tour in the booking calendar.", "When the galleries reopen, and where photography is allowed, change your angle to reduce reflections on glass cases.", "Does museum admission cover the workshops?", "Check the current offer. The manufactory is available as part of specific visits."],
      zh: ["国家陶瓷博物馆与塞夫尔国家制造工坊同属塞夫尔国家机构。了解制陶工艺有助于理解展出的器物。", "展厅重新开放后，可比较造型、釉面和纹饰。选一种器物追踪不同展柜里的材料和用途变化。", "乘 T2 到 Musée de Sèvres。参观工坊时，出站后请走指定过街点，前往预约单标明的集合点。", "博物馆展厅关闭期间，可在票务日历选择制造工坊的参观场次。", "展厅重新开放后，如馆方允许拍照，可调整角度避开展柜玻璃反光。", "博物馆门票包含工坊吗？", "请看当期票务说明。参观制造工坊需要选择对应的活动。"],
    },
  },
  {
    slug: 'domaine-national-de-saint-cloud', name: 'Domaine national de Saint-Cloud', town: 'Saint-Cloud', category: 'parks', manager: cmn,
    source: 'https://www.culture.gouv.fr/rechercher-une-publication-du-ministere-de-la-culture/repertoire-des-informations-publiques/Monuments-nationaux/domaine-national-de-saint-cloud',
    more: 'https://www.hauts-de-seine.fr/sortir-et-decouvrir/patrimoine-vert/les-grands-espaces-naturels/le-domaine-national-de-saint-cloud',
    image: {
      url: '/nearby/domaine-national-de-saint-cloud.webp',
      credit: 'Fred Romero · CC BY 2.0',
      page: 'https://commons.wikimedia.org/wiki/File:Parc_de_Saint-Cloud_(35658305755).jpg',
    },
    text: {
      fr: ["Ce domaine conserve les jardins historiques et le tracé d’un ancien domaine royal. Le château a disparu, mais les perspectives du parc se lisent encore.", "Terrasses, axes et larges allées ouvrent des vues très différentes des sentiers de Meudon. Sur une première sortie, choisissez un axe et un point haut.", "Le T2 dessert Parc de Saint-Cloud. Vérifiez l’entrée et le versant adaptés à votre itinéraire avant de monter dans le domaine.","Ne sous-estimez ni l’étendue ni le retour en descente. Prévoyez une seule zone si vous combinez le parc avec une autre visite à Sèvres.", "Cadrez l’axe des jardins depuis un endroit où les niveaux se lisent. Par temps clair, réservez un second cadre à l’horizon.", "Est-ce la même forêt que Meudon ?", "C’est un domaine distinct. Choisissez son propre portail et consultez ses conditions de visite."],
      en: ["The estate preserves formal gardens and the layout of a former royal domain. The château is gone, but the lines of the grounds remain legible.", "Terraces and broad avenues open views unlike the woodland paths at Meudon. Pick one formal axis and one high point on a first visit.", "Tram T2 serves Parc de Saint-Cloud. Check which gate and slope suit your plan before climbing into the grounds.", "Account for the size of the estate and the downhill return. Pick one area if combining it with another visit in Sèvres.", "Frame the garden axis where you can see its changing levels. In clear weather, take a separate picture of the horizon.", "Is it part of Meudon Forest?", "It is a separate estate. Pick its own entrance and check the site’s visitor information."],
      zh: ["圣克卢国家庄园保留了旧皇家庄园的历史花园及布局。旧城堡已不存，公园的景观轴线仍可辨认。", "台地、轴线和宽阔大道提供与默东林间小径不同的视野。初次游览可选一条轴线和一处高点。", "T2 在 Parc de Saint-Cloud 设站。上坡进入庄园前先选好入口和游览方向。", "庄园面积较大，记得给下坡回程留时间。若同时去塞夫尔，只选园内一个区域较从容。", "从能看清地势高差的位置沿园林轴线取景。天气晴朗时，再单独拍一张远景。", "它属于默东森林吗？", "这是独立庄园。请另查庄园的入口和开放安排。"],
    },
  },
  {
    slug: 'fondation-arp', name: 'Fondation Arp', town: 'Clamart', category: 'culture', manager: 'Fondation Arp',
    source: 'https://www.fondationarp.org/visite.html', more: 'https://www.fondationarp.org/accueil.html',
    image: {
      url: "/nearby/fondation-arp.webp",
      credit: "Wikimedia Commons",
      page: "https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_du_b%C3%A2timent_de_la_fondation_Arp_%C3%A0_Clamart.jpg",
    },
    text: {
      fr: ["La fondation conserve le lieu de travail et de vie de Jean Arp et de Sophie Taeuber-Arp. La maison-atelier donne un cadre concret aux deux démarches artistiques.", "L’échelle intime du site permet de comparer l’espace de travail aux œuvres. Noter une forme ou une matière à retrouver dans la suite de la visite donne un fil conducteur.", "Depuis Meudon Val-Fleury (RER C), suivez la montée indiquée par la fondation vers la rue Charles-Infroit puis le lieu de visite à Clamart.", "Vérifiez la réservation avant de monter. Gardez le temps de relire les indications du parcours si la visite se termine dans un espace différent de l’entrée.", "Pour les photographies, demandez quelles salles et œuvres sont autorisées. Depuis la rue, incluez le contexte résidentiel sans photographier les propriétés voisines.", "Peut-on venir sans vérifier le programme ?", "La fondation publie ses modalités de visite. Sélectionnez un créneau confirmé avant de vous déplacer."],
      en: ["The foundation preserves the home and workplace of Jean Arp and Sophie Taeuber-Arp. The house and studios give both artistic practices a tangible setting.", "The intimate site lets you compare working spaces with finished works. Pick a shape or material to look for from one part of the visit to the next.", "From Meudon Val-Fleury (RER C), follow the foundation’s uphill directions towards Rue Charles-Infroit and the venue in Clamart.", "Check booking before climbing up. Leave time to read the route instructions if the visit ends away from the entrance.", "Ask which rooms and works can be photographed. From the street, show the setting while respecting neighbours’ privacy.", "Can I turn up without checking the schedule?", "The foundation publishes its visit arrangements. Select a confirmed time before making the trip."],
      zh: ["阿尔普基金会保留了让·阿尔普和索菲·托伊伯-阿尔普生活和工作的地点。住宅与工作室可以帮助理解两位艺术家的创作。", "场地规模小，便于对照创作空间与完成作品。可以选一种形态或材料，在不同展区继续观察。", "从 RER C 的 Meudon Val-Fleury 站出发，按基金会指引上坡前往 Rue Charles-Infroit 一带，再去克拉马的参观地址。", "上坡之前确认预约。若离场点与入口分开，请给查看场内指引和回程留时间。", "先询问可以拍摄的展室和作品。从街上拍外景时尊重周边住户隐私。", "不看活动时间直接到访可以吗？", "基金会公布具体参观办法。请确认场次再出发。"],
    },
  },
  {
    slug: 'foret-de-fausses-reposes', name: 'Forêt domaniale de Fausses-Reposes', town: 'Ville-d’Avray', category: 'forest', manager: onf,
    source: 'https://www.onf.fr/vivre-la-foret/foret-domaniale-pres-de-chez-moi/%2B/18d4%3A%3Aforet-domaniale-de-fausses-reposes.html',
    image: {
      url: "/nearby/foret-de-fausses-reposes.webp",
      credit: "ONF",
      page: "https://www.onf.fr/vivre-la-foret/foret-domaniale-pres-de-chez-moi/%2B/18d4%3A%3Aforet-domaniale-de-fausses-reposes.html",
    },
    text: {
      fr: ["Fausses-Reposes est un massif domanial distinct, dont le nom et la gestion sont documentés par l’ONF. Le tracé des chemins garde la mémoire des usages anciens du bois.", "Les bois autour de Ville-d’Avray offrent un autre versant de promenade à l’ouest de Meudon. Le relief et les carrefours demandent de choisir un secteur précis.", "Pour le secteur de Ville-d’Avray, vérifiez l’entrée depuis Sèvres–Ville-d’Avray. Préparez le chemin à pied jusqu’à la lisière avant de choisir la boucle.", "Consultez les avis ONF de travaux et les jours d’intervention. Gardez une boucle de repli et ne changez pas de chemin au hasard.", "Utilisez un carrefour ou une allée comme ligne directrice en photo. Le fond des sous-bois révèle le relief quand la lumière traverse les troncs.", "Un plan de la forêt de Meudon suffit-il ?", "Téléchargez le plan du massif de Fausses-Reposes et marquez votre sortie propre avant de marcher."],
      en: ["Fausses-Reposes is a separate state forest documented by the ONF. Its network of paths preserves traces of earlier uses of the woodland.", "The woods around Ville-d’Avray offer a different outing west of Meudon. Choose a specific sector because the hills and junctions change the walk.", "For the Ville-d’Avray sector, check an entrance from Sèvres–Ville-d’Avray station. Plan the walk to the forest edge before choosing a loop.", "Read the ONF notices for forestry work and scheduled work dates. Save an alternative loop rather than improvising at a closed path.", "Use a junction or avenue as a leading line. Look for sunlight across the trunks to show the shape of the ground.", "Will my Meudon Forest map cover the visit?", "Save the Fausses-Reposes map and mark your own exit before stepping into the woods."],
      zh: ["法国国家森林局的资料将弗斯勒波兹列为独立国有林区。林道网络保留着林地过去用途的痕迹。", "阿夫赖城周围的树林提供了一条默东西侧的散步选择。这里有坡地和多个交叉口，出发前宜选定具体片区。", "若走 Ville-d’Avray 片区，先查从 Sèvres–Ville-d’Avray 站到哪个入口，再确定入林后的环线。", "查看森林局公布的林务作业与施工日期。预留备用环线，遇到封闭步道不要临时乱走。", "可用林道交叉口或直路作构图引导线。光线穿过树干时，可看到林地下方的地势。", "默东森林地图够用吗？", "请另外保存 Fausses-Reposes 林区地图，出发前标记计划使用的出口。"],
    },
  },
  {
    slug: 'parc-henri-sellier', name: 'Parc départemental Henri-Sellier', town: 'Le Plessis-Robinson', category: 'parks', manager: department,
    source: 'https://destination.hauts-de-seine.fr/parc-henri-sellier-le-plessis-robinson.html',
    image: {
      url: '/nearby/parc-henri-sellier.webp',
      credit: 'Chabe01',
      page: 'https://commons.wikimedia.org/wiki/File:Parc_Henri_Sellier_-_Le_Plessis-Robinson_%28FR92%29_-_2021-07-31_-_5.jpg',
    },
    text: {
      fr: ["Ce parc départemental préserve un espace boisé à flanc de coteau au Plessis-Robinson. Son nom rappelle Henri Sellier, figure des cités-jardins franciliennes.", "Le relief et les parties boisées structurent la promenade. Alternez secteurs en pente et parties dégagées pour lire la relation du parc au quartier.", "Le département indique Robinson (RER B) et des arrêts de bus autour du parc. Visez l’entrée choisie, rue de l’Étang de l’Écoute-s’il-Pleut ou côté ville selon le trajet.", "Commencez par une courte boucle sur le plan. Allongez sur place uniquement si les pentes et l’état des chemins conviennent au groupe.", "Cadrez la descente d’une allée depuis un endroit stable. Un alignement d’arbres au premier plan donne la profondeur du coteau.", "Est-ce une bonne alternative à une longue randonnée ?", "Oui pour une halte dans un parc boisé. Il faut tout de même choisir un parcours adapté au dénivelé."],
      en: ["This departmental park preserves a wooded hillside in Le Plessis-Robinson. Its name recalls Henri Sellier, associated with the Paris region’s garden cities.", "Slope and woodland shape the visit. Alternate sloping sections with open ground to see how the park sits in the neighbourhood.", "The department lists Robinson (RER B) and nearby bus stops. Pin your entrance by Rue de l’Étang de l’Écoute-s’il-Pleut or on the town side to suit your route.", "Start with a short marked loop on the map. Extend it only if the slopes and surfaces suit your group.", "Frame the descent from a stable place. A line of foreground trees helps show the depth of the hillside.", "Can it replace a long forest hike?", "It works as a shorter wooded stop. Choose paths with a gradient that suits your group."],
      zh: ["上塞纳省在勒普莱西罗班松保留了这片坡地树林。公园以与巴黎地区花园城市发展有关的亨利·塞利耶命名。", "坡地和林木共同决定这里的步行体验。可交替走坡地和开阔路段，观察公园与城区的关系。", "省旅游局列有 RER B 的 Robinson 站及附近公交站。可按来路选 Rue de l’Étang de l’Écoute-s’il-Pleut 或城区一侧的入口。", "先在图上规划一个小环线。到场后确认坡度和路面适合同行者，再决定是否延长。", "从稳定的路边向下取景。前景中的一排树有助于表现坡地深度。", "它能代替较长的森林徒步吗？", "可以作为较短的林间停留，但仍应选择坡度合适的路线。"],
    },
  },
  {
    slug: 'maison-de-chateaubriand', name: 'Maison de Chateaubriand', town: 'Châtenay-Malabry', map: 'Maison de Chateaubriand, 87 rue de Chateaubriand, Châtenay-Malabry', category: 'culture', manager: department,
    source: 'https://maisondechateaubriand.hauts-de-seine.fr/', more: valley,
    image: {
      url: '/nearby/maison-de-chateaubriand.webp',
      credit: 'Myrabella · CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Maison_Chateaubriand_Vallee-aux-Loups.jpg',
    },
    text: {
      fr: ["Chateaubriand a vécu dans cette maison de la Vallée-aux-Loups. Le parcours met en relation sa vie, son écriture et l’histoire des jardins.", "La maison et ses abords donnent une échelle intime à la visite. Regardez le rapport entre les pièces du musée, les arbres du domaine et le terrain en pente.", "Ciblez l’entrée de la Maison de Chateaubriand à Châtenay-Malabry. Le domaine comprend plusieurs sites : vérifiez le dernier tronçon piéton en fonction de l’arrêt.", "Consultez les conditions des visites de la maison. Si vous ajoutez l’Arboretum, préparez le trajet entre les deux entrées.", "Cadrez la maison à distance depuis une allée autorisée. Renseignez-vous sur les photographies à l’intérieur avant de sortir l’appareil.", "La maison et l’arboretum sont-ils la même visite ?", "Le domaine regroupe plusieurs sites. La maison et l’Arboretum ont chacun leur parcours et leur accès à vérifier."],
      en: ["Chateaubriand lived in this house in the Vallée-aux-Loups. The visit connects his biography and writing with the history of the grounds.", "The house and its grounds make for a small-scale visit. Notice the relation between the museum rooms, the trees and the sloping land.", "Pin the Maison de Chateaubriand entrance in Châtenay-Malabry. The estate has several sites, so check the last walking section from your stop.", "Check arrangements for the house. If adding the Arboretum, plan the walk between their entrances.", "Frame the house from a permitted path at a distance. Ask about photography rules before taking pictures inside.", "Are the house and arboretum the same visit?", "The estate includes several sites. The house and the Arboretum each have their own route and access arrangements."],
      zh: ["夏多布里昂曾住在狼谷的这座宅邸。参观路线把他的生平、写作与园地历史联系起来。", "故居及周围园地适合慢慢观察。可以观察展室、园地树木和坡地之间的关系。", "应标记沙特奈马拉布里市的 Maison de Chateaubriand 入口。庄园包括数个景点，查清自己下车点到故居的最后一段步行。", "先查故居开放和预约。若还去树木园，要规划两个入口之间的步行。", "从允许通行的园路稍远处拍房子。拍室内前先问馆方。", "故居和树木园是同一段参观吗？", "庄园由数个景点组成。故居和树木园分别有自己的路线与入口安排。"],
    },
  },
  {
    slug: 'arboretum-vallee-aux-loups', name: 'Arboretum de la Vallée-aux-Loups', town: 'Châtenay-Malabry', map: 'Arboretum de la Vallée-aux-Loups, 102 rue de Chateaubriand, Châtenay-Malabry', category: 'parks', manager: department,
    source: 'https://www.hauts-de-seine.fr/sortir-et-decouvrir/patrimoine-vert/les-espaces-verts-pres-de-chez-vous/les-parcs-departementaux/le-parc-du-domaine-de-la-vallee-aux-loups', more: valley,
    image: {
      url: "/nearby/arboretum-vallee-aux-loups.webp",
      credit: "Wikimedia Commons",
      page: "https://commons.wikimedia.org/wiki/File:Glaci%C3%A8re_%40_Arboretum_de_la_Vall%C3%A9e-aux-Loups.jpg",
    },
    text: {
      fr: ["L’Arboretum est une collection végétale du domaine départemental. Les plantations relèvent d’une histoire horticole différente de celle de la forêt domaniale.", "Approchez la promenade comme une lecture des silhouettes, écorces et feuillages. Repérez le cèdre bleu pleureur et le contraste entre sa ramure retombante et les autres silhouettes du jardin à l’anglaise.", "Visez l’Arboretum à Châtenay-Malabry, plutôt que le repère général de la Vallée-aux-Loups. Choisissez l’entrée à partir de votre arrêt.", "Consultez le plan et les fermetures du jardin. Préparez une courte sélection d’arbres à voir au lieu d’essayer de parcourir tous les secteurs.", "Prenez du recul pour les silhouettes de grands arbres; près des détails, restez sur les surfaces autorisées.", "Faut-il d’abord entrer dans la maison de Chateaubriand ?", "L’Arboretum se prépare comme une visite indépendante. Vérifiez son entrée et ses horaires propres."],
      en: ["The Arboretum is a living plant collection on the departmental estate. Its horticultural past is different from that of a state forest.", "Use the walk to compare silhouettes, bark and foliage. Look for the weeping blue cedar and compare its drooping branches with the other specimen trees in the English-style garden.", "Pin the Arboretum in Châtenay-Malabry instead of the generic Vallée-aux-Loups marker. Select an entrance to suit your transport stop.", "Check the park map and any garden closures. Pick a few trees to look for before trying to cover every area.", "Step back for the outlines of large trees. Stay on permitted surfaces when looking for close details.", "Do I enter through Chateaubriand’s house first?", "Plan a separate Arboretum visit. Check its own entrance and hours."],
      zh: ["狼谷树木园在省立庄园内保存着不同种类的活体植物。它的园艺历史与国有森林不同。", "散步时可比较树形、树皮和枝叶。可特别寻找垂枝蓝雪松，比较它下垂的树冠和英式花园中其他树木的轮廓。", "导航至沙特奈马拉布里市的 Arboretum，不要只选整个狼谷庄园的通用标记。根据公交下车点选择入口。", "出发前看园图和关闭通知。可先选几棵想看的树，再决定要走多大的范围。", "给大树留出足够取景距离；近拍细节也请留在允许通行的路面上。", "要先从夏多布里昂故居进去吗？", "树木园可以独立参观。请查它自己的入口与开放时间。"],
    },
  },
  {
    slug: 'ile-de-monsieur', name: 'Parc nautique de l’Île de Monsieur', town: 'Sèvres', category: 'parks', manager: department,
    source: 'https://ile-de-monsieur.hauts-de-seine.fr/', more: 'https://ile-de-monsieur.hauts-de-seine.fr/une-base-nautique/informations-pratiques',
    image: {
      url: "/nearby/ile-de-monsieur.webp",
      credit: "Département des Hauts-de-Seine",
      page: "https://ile-de-monsieur.hauts-de-seine.fr/une-base-nautique/informations-pratiques",
    },
    text: {
      fr: ["Le secteur a été aménagé en parc nautique départemental, au bord de la Seine. Ici, l’accès au fleuve structure le site.", "Le paysage est ouvert sur le fleuve et les installations nautiques. L’endroit offre une halte de berge après une visite dans le secteur de la manufacture de Sèvres.", "Repérez le parc côté Sèvres puis suivez l’approche publiée par la base depuis le T2 ou Pont de Sèvres. Utilisez les traversées piétonnes indiquées.", "Séparez la promenade de la pratique nautique. Pour une activité sur l’eau, contactez l’organisme qui la propose.", "Depuis une zone publique, utilisez la ligne de rive pour organiser le cadre. Laissez libres les zones d’embarquement.", "Se promener dans le parc permet-il de louer du matériel ?", "Chaque activité nautique a ses propres conditions. Renseignez-vous auprès du prestataire concerné."],
      en: ["The riverside site was developed as a departmental water-sports park. Access to the Seine shapes its layout.", "The open setting looks onto the river and sailing facilities. It can be a bankside stop after a visit in the Sèvres manufactory area.", "Pin the Sèvres-side park, then use the centre’s directions from T2 or Pont de Sèvres. Follow signed pedestrian crossings.", "Treat walking and water activities as separate plans. Contact the provider before booking a session on the water.", "Use the shoreline to organise the frame from a public area. Keep launching areas clear.", "Can I hire equipment as part of a park walk?", "Each water activity has separate arrangements. Check directly with the provider concerned."],
      zh: ["塞纳河畔这片区域被建设成省级水上运动公园，水岸入口决定了场地布局。", "开阔河面与水上运动设施构成主要景观。游览塞夫尔制造工坊一带后，可来河边散步。", "先在地图上标记塞夫尔侧的公园，再按园方公布的 T2 或 Pont de Sèvres 步行路线走，并使用指定过街点。", "河边散步和水上运动应分开安排。想上水前，请联系举办相应活动的机构。", "可从公共区域沿河岸线取景，给下水区域留出空间。", "散步时可以顺便租到器材吗？", "各项水上活动各有条件，请直接向相应机构查询。"],
    },
  },
  {
    slug: 'tour-aux-figures', name: 'Tour aux figures', town: 'Issy-les-Moulineaux', category: 'culture', manager: department,
    source: 'https://tourauxfigures.hauts-de-seine.fr/', more: 'https://tourauxfigures.hauts-de-seine.fr/infos-pratiques',
    image: {
      url: "/nearby/tour-aux-figures.webp",
      credit: "Wikimedia Commons",
      page: "https://commons.wikimedia.org/wiki/File:Tour_aux_Figures_%40_Parc_de_l'Ile_Saint-Germain_%40_Paris_(30184619573).jpg",
    },
    text: {
      fr: ["La Tour aux figures est une œuvre monumentale de Jean Dubuffet. Sa forme sculptée et son parcours intérieur font partie du même projet artistique.", "Les motifs de la tour se détachent dans le parc de l’île Saint-Germain. Plusieurs points de vue extérieurs aident à comprendre comment les figures changent autour du volume.", "Visez la Tour aux figures dans le parc de l’île Saint-Germain. Depuis le T2 à Les Moulineaux, vérifiez l’accès piéton et le pont donnant sur le parc.", "Pour l’intérieur, réservez selon les modalités officielles et lisez les contraintes du parcours. La promenade extérieure peut constituer une sortie à elle seule.", "Photographiez le volume à différentes distances depuis le parc. En intérieur, vérifiez les consignes de visite.", "Puis-je entrer avec une simple promenade dans le parc ?", "L’accès intérieur est organisé séparément. Consultez les créneaux et les conditions de visite de la Tour."],
      en: ["Tour aux figures is a monumental artwork by Jean Dubuffet. The sculpted form and interior route are part of the same design.", "The tower’s patterns stand out in the park of Île Saint-Germain. Try different exterior viewpoints to see how the figures change around the structure.", "Pin Tour aux figures in Parc de l’Île Saint-Germain. From Les Moulineaux on tram T2, check the foot route and the bridge to the park.", "Book the interior through the official page and read the constraints of the route. Seeing the outside can make an outing in itself.", "Photograph the tower at several distances from the park. Check the rules before taking pictures inside.", "Can I walk in during a park stroll?", "Inside access is arranged separately. Check the tower’s available visit times and conditions."],
      zh: ["人物塔是让·杜布菲的大型艺术作品。雕塑外形和内部动线同属整体设计。", "塔身纹样在圣日耳曼岛公园里十分醒目。换几个角度，可以看到图形如何沿建筑体量变化。", "导航到圣日耳曼岛公园里的 Tour aux figures。从 T2 的 Les Moulineaux 出发，先查通往公园的桥和步行路线。", "想进塔内请按官方办法预约，并查看路线条件。只在公园看外观也可单独成行。", "可在公园从不同距离拍塔。进入室内后按参观规定拍摄。", "在公园散步时能直接进塔吗？", "室内参观另有安排，请查官方场次和参观条件。"],
    },
  },
  {
    slug: 'la-seine-musicale', name: 'La Seine Musicale', town: 'Boulogne-Billancourt', category: 'culture', manager: 'La Seine Musicale',
    source: 'https://www.laseinemusicale.com/',
    image: {
      url: "/nearby/la-seine-musicale.webp",
      credit: "Architonic",
      page: "https://www.architonic.com/de/pr/la-seine-musicale/5106105/",
    },
    text: {
      fr: ["La Seine Musicale occupe l’île Seguin, liée à l’histoire industrielle automobile. La salle de spectacle représente un nouvel usage culturel de l’île.", "L’auditorium vitré et les berges donnent des vues différentes depuis l’île et la rive. Prenez un peu de recul pour comprendre l’implantation du bâtiment dans le fleuve.", "Ciblez l’accès de La Seine Musicale sur l’île Seguin. Vérifiez les liaisons piétonnes depuis votre arrêt avant le spectacle.", "Consultez l’agenda pour une représentation. Pour l’architecture seule, préparez une promenade extérieure en respectant les accès publics.", "Depuis la berge, cadrez le bâtiment et la Seine. Pendant un spectacle, appliquez les règles photo de la production.", "Faut-il un billet pour voir l’extérieur ?", "Planifiez une vue depuis une voie publique. Pour une salle ou un événement, consultez la billetterie et les accès du jour."],
      en: ["La Seine Musicale stands on Île Seguin, which has a history of automobile manufacturing. The concert venue represents a new cultural use for the island.", "The glazed auditorium and the river edges offer different views from the island and the bank. Step back to see how the building fits into the Seine.", "Pin the venue entrance on Île Seguin. Before a performance, check the pedestrian link from your stop.", "Use the calendar to select a show. For architecture alone, plan an outdoor walk built around public access.", "Frame the building with the Seine from the bank. At a show, follow the production’s photography rules.", "Do I need a ticket to see the exterior?", "Use a public viewpoint for the exterior. For a hall or event, check ticketing and access on the day."],
      zh: ["塞纳音乐城坐落在曾与汽车工业有关的塞甘岛上。演出场馆体现了这座岛如今的文化用途。", "玻璃音乐厅与河岸在岛上和对岸呈现不同视角。退远一些，可以看出建筑如何嵌入塞纳河景观。", "导航到塞甘岛上音乐城的入口。看演出前提前确认从下车点到岛上场馆的行人通道。", "想看演出可先查日程。如果只想看建筑，安排一次沿公共道路的户外散步。", "可从河岸把建筑与塞纳河同时拍入画面。演出期间遵守主办方的拍摄规定。", "看建筑外观需要门票吗？", "可选择公共道路上的观察点。进入厅内或参加活动，请查当天票务和入场信息。"],
    },
  },
];
