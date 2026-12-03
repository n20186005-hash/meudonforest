export const guideLabels = {
  fr: {
    explore: 'Découvrir le lieu', about: 'À propos', basics: 'Informations pratiques',
    type: 'Type de visite', locality: 'Commune ou secteur', address: 'Adresse ou point d’accès',
    hours: 'Horaires d’ouverture', tickets: 'Tarifs et billets', route: 'Itinéraire de visite', visitPlan: 'Préparer la visite, étape par étape',
    visitSteps: ['Avant le départ', 'En chemin', 'Sur place', 'Pour les photos'],
    tips: 'Conseils de visite', lodging: 'Où séjourner', reviews: 'Avis des visiteurs',
    source: 'Informations du site', openMap: 'Voir sur Google Maps', reviewLink: 'Lire les avis sur Google Maps',
    day: 'Promenade en journée sur les chemins ouverts.', free: 'Accès libre aux chemins publics.',
    schedule: 'Consulter les horaires du lieu', booking: 'Consulter les tarifs et les conditions d’accès',
    faq: [
      'Comment rejoindre le bon accès ?', 'Que faut-il prévoir avant de partir ?',
      'Quel détail regarder sur place ?', 'Où se placer pour les photos ?', 'Où consulter les informations du jour ?',
    ],
  },
  en: {
    explore: 'Explore the site', about: 'About the site', basics: 'Basic information',
    type: 'Type of visit', locality: 'Town or area', address: 'Address or access point',
    hours: 'Opening hours', tickets: 'Admission and tickets', route: 'Suggested route', visitPlan: 'Plan your visit step by step',
    visitSteps: ['Before you leave', 'Getting there', 'At the site', 'Taking photos'],
    tips: 'Visit tips', lodging: 'Where to stay', reviews: 'Visitor reviews',
    source: 'Site information', openMap: 'Open in Google Maps', reviewLink: 'Read visitor reviews on Google Maps',
    day: 'Plan a daylight walk on open paths.', free: 'Public paths are free to use.',
    schedule: 'See the site’s opening information', booking: 'See admission details and ticket options',
    faq: [
      'Which entrance or approach should I use?', 'What should I plan before leaving?',
      'What should I look for on site?', 'Where should I stand for photos?', 'Where can I check arrangements for my visit date?',
    ],
  },
  zh: {
    explore: '探索景点', about: '关于景点', basics: '基础信息',
    type: '景点类型', locality: '所在市镇或区域', address: '地址或入口',
    hours: '开放时间', tickets: '门票价格', route: '游览路线', visitPlan: '分步游览指南',
    visitSteps: ['出发前', '怎么到达', '到场看点', '拍照建议'],
    tips: '游览建议', lodging: '住宿建议', reviews: '游客评价',
    source: '景点参观信息', openMap: '在 Google 地图中打开', reviewLink: '查看 Google 地图游客评价',
    day: '白天沿开放林道游览。', free: '公共步道免费通行。',
    schedule: '查看景点开放安排', booking: '查看票价与入场安排',
    faq: [
      '从哪个入口或站点过去？', '出发前要准备什么？',
      '到了现场先看什么？', '在哪里拍照更合适？', '到访当天的开放安排在哪里看？',
    ],
  },
};

type VisitDetails = {
  address: string;
  route: Record<'fr' | 'en' | 'zh', readonly string[]>;
};

const chalais: VisitDetails = {
  address: '9 Avenue de Trivaux, 92190 Meudon',
  route: {
    fr: ['Descendez à Trivaux–Hangar Y (bus 169, 289 ou 389) et entrez par le 9 avenue de Trivaux.', 'Suivez le plan du parc vers le bassin de Chalais. Prenez le temps de regarder la composition du bassin depuis l’allée.', 'Revenez vers la nef métallique et sortez par l’avenue de Trivaux avant de reprendre la balade forestière.'],
    en: ['Take bus 169, 289 or 389 to Trivaux–Hangar Y and enter at 9 Avenue de Trivaux.', 'Follow the park map to Chalais basin. Pause on the path to see how the entire basin fits into the landscape.', 'Return towards the metal hall and exit onto Avenue de Trivaux before rejoining a forest walk.'],
    zh: ['乘 169、289 或 389 路公交到 Trivaux–Hangar Y，从 Avenue de Trivaux 9 号入园。', '按园区图走到沙莱水池，从小路上找一个能看清水池整体布局的位置。', '往金属机库方向折返，经 Avenue de Trivaux 出口离开，再接森林徒步。'],
  },
};

const ponds: VisitDetails = {
  address: 'Forêt domaniale de Meudon, 92190 Meudon',
  route: {
    fr: ['Partez de Meudon Val-Fleury (RER C) et rejoignez le parc Paumier sur le circuit départemental.', 'Traversez le bois en direction de l’étang de Meudon, puis prenez le petit pont de pierre vers Villebon.', 'Pour la boucle intégrale de 13 km, poursuivez par les terrasses de l’Observatoire avant de retrouver la gare.'],
    en: ['Start at Meudon Val-Fleury (RER C) and follow the departmental route through Parc Paumier.', 'Walk through the woods to Étang de Meudon, then cross the small stone bridge towards Villebon.', 'For the full 13 km loop, continue via the Observatory Terraces and return to the station.'],
    zh: ['从 RER C 的 Meudon Val-Fleury 站出发，按上塞纳省步行路线穿过保米耶公园。', '走林道到默东池塘，再从小石桥过水道，前往维尔邦池塘。', '走完整 13 公里环线时，继续经天文台观景台回到车站。'],
  },
};

const chaville: VisitDetails = {
  address: 'Forêt domaniale de Meudon, secteur Chaville–Vélizy',
  route: {
    fr: ['Partez de Chaville Rive Gauche (ligne N) avec le tracé départemental.', 'Gagnez le Chêne des Missions par le secteur de la tour hertzienne, puis descendez vers l’étang d’Ursine.', 'Reprenez la boucle vers la gare. Comptez 7,3 km et 75 m de dénivelé pour le parcours complet.'],
    en: ['Start at Chaville Rive Gauche (Line N) with the departmental route map.', 'Pass the communications tower area on the way to Chêne des Missions, then descend towards Étang d’Ursine.', 'Follow the loop back to the station. The full circuit is 7.3 km with 75 m of elevation gain.'],
    zh: ['从 N 线 Chaville Rive Gauche 站出发，带上上塞纳省公布的线路图。', '经通信塔一带到传教士橡树，再下行至于尔西讷池塘。', '沿环线回到车站。完整线路长 7.3 公里，累计爬升 75 米。'],
  },
};

export const localVisits: Readonly<Record<string, VisitDetails>> = {
  'etang-de-villebon': ponds,
  'etang-de-meudon': ponds,
  'bassin-de-chalais': chalais,
  'hangar-y': chalais,
  'chene-des-missions': chaville,
  'etang-d-ursine': chaville,
  'tapis-vert': {
    address: 'Tapis Vert, lisière de Meudon et Clamart',
    route: {
      fr: ['Depuis Meudon-la-Forêt (T6), rejoignez l’extrémité choisie du Tapis Vert.', 'Longez la pelouse sous les tilleuls et arrêtez-vous pour lire la pente de la perspective.', 'Revenez par l’autre contre-allée quand elle est ouverte.'],
      en: ['From Meudon-la-Forêt (T6), head to the end of the Tapis Vert you picked on the map.', 'Walk beside the lawn under the lime trees and stop to see the slope of the historic vista.', 'Return along the other side avenue when it is open.'],
      zh: ['从 T6 的 Meudon-la-Forêt 站前往地图上选好的绿毯草地一端。', '沿椴树侧道走，在开阔处停下，顺着草坡看历史景观轴线。', '另一条侧道开放时，可从草地另一边走回。'],
    },
  },
  'pierre-aux-moines': {
    address: 'Carrefour de la Garenne, Clamart',
    route: {
      fr: ['Repérez le carrefour de la Garenne sur le plan de la forêt.', 'Rejoignez le menhir sur les chemins ouverts et observez-le depuis le passage.', 'Revenez au carrefour avant de continuer vers votre sortie.'],
      en: ['Find Carrefour de la Garenne on the forest map.', 'Use open paths to reach the standing stone and view it from the path.', 'Return to the junction before continuing towards your chosen exit.'],
      zh: ['在森林地图上标出 Carrefour de la Garenne 路口。', '沿开放步道找到立石，从小路上观察石块的轮廓和表面。', '回到原路口，再沿选好的步道离开。'],
    },
  },
  'chene-de-la-vierge': {
    address: 'Route du Pavé de Meudon, Viroflay',
    route: {
      fr: ['Depuis Viroflay Rive Gauche, gagnez la lisière par l’itinéraire piéton vers le Pavé de Meudon.', 'Faites une halte près du chêne en restant sur le chemin.', 'Revenez vers la gare par la même montée, cette fois en descente.'],
      en: ['From Viroflay Rive Gauche, take the walking approach towards Pavé de Meudon at the forest edge.', 'Pause near the oak and view it from the path.', 'Retrace your steps downhill towards the station.'],
      zh: ['从 Viroflay Rive Gauche 站走向林缘的 Pavé de Meudon。', '在橡树附近停一停，从步道观察树木和林缘的关系。', '沿原路下坡回车站。'],
    },
  },
};

export const hangarVisit = {
  fr: {
    hours: '12 h–18 h du 2 novembre 2026 au 21 mars 2027. Dernière entrée à 17 h 45. Le hangar ouvre les week-ends, les jours fériés et du mercredi au dimanche pendant les vacances de la zone C.',
    tickets: 'Parc : 3 € plein tarif, 2 € tarif réduit. En période scolaire, le parc est en accès libre du mercredi au vendredi lorsque le hangar est fermé, hors privatisation.',
    facilities: 'Stationnement via l’avenue de Trivaux. Les toilettes se trouvent près de l’entrée du hangar et de l’aire de jeux.',
    faq: [['Où garer un vélo ?', 'Déposez-le au parking de l’entrée avant de parcourir le parc à pied.'], ['Puis-je venir avec mon chien ?', 'Les chiens tenus en laisse sont admis dans le parc.'], ['Puis-je ressortir et revenir avec le même billet ?', 'Le billet ne permet qu’un seul passage au contrôle.']],
  },
  en: {
    hours: 'Noon–6 pm from 2 November 2026 through 21 March 2027. Last entry is at 5:45 pm. The hall opens on weekends, public holidays and Wednesday to Sunday during Zone C school holidays.',
    tickets: 'Park admission is €3 full price or €2 reduced. During term, the park is free Wednesday to Friday when the hall is closed, except during private bookings.',
    facilities: 'Enter the car park from Avenue de Trivaux. Toilets are near the hangar entrance and the playground.',
    faq: [['Where can I leave a bicycle?', 'Use the bike parking at the entrance and continue through the park on foot.'], ['Can I bring a dog?', 'Dogs are welcome in the park on a leash.'], ['Can I leave and come back on the same ticket?', 'Your ticket can be scanned once.']],
  },
  zh: {
    hours: '2026 年 11 月 2 日至 2027 年 3 月 21 日为 12:00–18:00，最后入场为 17:45。机库在周末、公共假日和 C 区学校假期的周三至周日开放。',
    tickets: '公园全价 3 欧元，优惠价 2 欧元。上课期间，周三至周五机库闭馆时公园免费，包场时除外。',
    facilities: '停车场从 Avenue de Trivaux 进入。机库入口旁及儿童游乐区附近设有厕所。',
    faq: [['自行车停在哪里？', '在入口的自行车停车处停车，园内步行。'], ['能带狗入园吗？', '可以，进入公园后请牵绳。'], ['同一张票可以当天多次进出吗？', '门票只能扫码入场一次。']],
  },
};

export const localStay = {
  fr: 'Pour une sortie matinale, séjournez près de la gare qui dessert votre point de départ : Meudon Val-Fleury pour les étangs centraux, Chaville Rive Gauche pour Ursine et Viroflay Rive Gauche pour le chêne.',
  en: 'For an early start, stay near the station for your walk: Meudon Val-Fleury for the central ponds, Chaville Rive Gauche for Ursine, or Viroflay Rive Gauche for the oak.',
  zh: '想一早出发，可按步行起点选住宿：中央池塘走 Meudon Val-Fleury，去于尔西讷池塘可住 Chaville Rive Gauche 附近，去圣母橡树可住 Viroflay Rive Gauche 附近。',
};

const municipalParks = 'https://data.meudon.fr/explore/dataset/parcs-et-jardins/';
const municipalHours = {
  fr: '8 h–18 h du 1er octobre au 31 mars, 8 h–20 h du 1er avril au 30 septembre.',
  en: '8 am–6 pm from 1 October to 31 March, 8 am–8 pm from 1 April to 30 September.',
  zh: '10 月 1 日至次年 3 月 31 日为 08:00–18:00，4 月 1 日至 9 月 30 日为 08:00–20:00。',
};

type Schedule = {
  address: string;
  source?: string;
  hours: Record<'fr' | 'en' | 'zh', string>;
  tickets?: Record<'fr' | 'en' | 'zh', string>;
};

export const localSchedules: Readonly<Record<string, Schedule>> = {
  'terrasse-de-meudon': { address: 'Place Jules Janssen, 92190 Meudon', hours: municipalHours, source: municipalParks },
  'parc-du-tronchet': { address: 'Avenue du Maréchal Leclerc, 92360 Meudon-la-Forêt', hours: municipalHours, source: municipalParks },
  'parc-paumier': { address: 'Rue du Haut-Arthelon, 92190 Meudon', hours: municipalHours, source: municipalParks },
  'potager-du-dauphin': { address: '15 Rue de Porto-Riche, 92190 Meudon', hours: municipalHours, source: municipalParks },
  'orangerie-de-meudon': {
    source: municipalParks,
    address: 'Place Jules Janssen, 92190 Meudon',
    hours: {
      fr: `Parterre de l’Orangerie : ${municipalHours.fr} Pour l’intérieur du bâtiment, consultez le programme de la visite ou de l’événement.`,
      en: `Orangerie garden: ${municipalHours.en} For access inside the building, see the programme for your visit or event.`,
      zh: `橘园花园：${municipalHours.zh}建筑内部按参观活动或展览日程开放。`,
    },
  },
  'musee-art-histoire-meudon': {
    address: '11 Rue des Pierres, 92190 Meudon',
    source: 'https://data.meudon.fr/explore/dataset/equipements-culturels/',
    hours: { fr: 'Du mardi au dimanche, 14 h–18 h.', en: 'Tuesday to Sunday, 2–6 pm.', zh: '周二至周日 14:00–18:00。' },
  },
  'musee-rodin-meudon': {
    address: '19 Avenue Auguste Rodin, 92190 Meudon',
    source: 'https://www.meudon.musee-rodin.fr/preparer-sa-visite-meudon/informations-pratiques-meudon',
    hours: {
      fr: 'Fermeture saisonnière. Réouverture annoncée au printemps 2027, à l’occasion du Printemps de la Sculpture.',
      en: 'Seasonal closure. The museum has announced reopening in spring 2027 for the Printemps de la Sculpture.',
      zh: '目前为季节性闭馆期。馆方公布将在 2027 年春季雕塑活动期间重新开放。',
    },
    tickets: {
      fr: 'Entrée gratuite et sans réservation pour les visiteurs individuels.',
      en: 'Free admission for individual visitors, with no reservation required.',
      zh: '个人参观免费，无需预约。',
    },
  },
};

export const forestFaq = {
  fr: [
    ['Que faire si un chemin forestier est fermé ?', 'Revenez au dernier carrefour ouvert et reprenez une voie balisée. Emportez le plan hors ligne pour retrouver la sortie sans emprunter un raccourci.'],
    ['Comment organiser la sortie après la pluie ?', 'Prenez des chaussures crantées et choisissez un aller-retour par une allée principale. Gardez les pentes et les berges humides pour une sortie par temps sec.'],
    ['Où prévoir la pause et le ravitaillement ?', 'Prenez de l’eau et prévoyez votre pause près de la gare ou en ville. Faites de la lisière votre dernier point de décision avant de vous engager dans une boucle.'],
  ],
  en: [
    ['What if a forest path is closed?', 'Return to the last open junction and follow a marked path. Save an offline map so you can find the exit without taking an unmarked shortcut.'],
    ['How should I plan after rain?', 'Wear shoes with grip and use a main track for an out-and-back. Save steep sections and wet banks for a drier day.'],
    ['Where should I plan a break and pick up supplies?', 'Bring water and plan a stop by the station or in town. Use the forest edge as your last decision point before committing to a loop.'],
  ],
  zh: [
    ['碰到林道封闭该怎么走？', '退回上一个开放路口，改走有标记的步道。出发前把森林图存到手机，方便在无信号时找回出口。'],
    ['雨后想来走走，怎么安排？', '穿鞋底抓地力好的鞋，选一条主林道原路往返。陡坡和潮湿岸边留给路面较干的时候。'],
    ['在哪里休息、补给比较方便？', '进林前带足饮水，把补给和长时间休息安排在车站周边或镇里。走到林缘后再决定是否继续完整环线。'],
  ],
};
