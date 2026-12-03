import type { NearbyPlace } from './index';

export const museumPlaces: NearbyPlace[] = [
  {
    slug: 'musee-albert-kahn',
    name: 'Musée départemental Albert-Kahn',
    town: 'Boulogne-Billancourt',
    category: 'culture',
    manager: 'Département des Hauts-de-Seine',
    map: 'Musée départemental Albert-Kahn, 2 rue du Port, 92100 Boulogne-Billancourt, France',
    source: 'https://albert-kahn.hauts-de-seine.fr/ma-visite/informations-pratiques',
    more: 'https://albert-kahn.hauts-de-seine.fr/les-collections/presentation/jardin/',
    image: {
      url: '/nearby/musee-albert-kahn.webp',
      credit: 'Dinkum · CC0',
      page: 'https://commons.wikimedia.org/wiki/File:Jardin_Albert_Kahn_Pont_Japonais.JPG',
    },
    text: {
      fr: [
        "Entre 1895 et 1920, le banquier Albert Kahn achète des parcelles autour de sa villa pour aménager un jardin à scènes. Le musée départemental conserve aussi les Archives de la Planète. Les autochromes du domaine permettent de comparer le jardin du début du XXe siècle avec ses aménagements actuels.",
        "Passez du village japonais à la forêt vosgienne, puis observez les lignes plus régulières du jardin français et du verger-roseraie. Les changements de relief et de végétation font l’intérêt de la promenade.",
        "Entrez au 2, rue du Port. Depuis Boulogne–Pont de Saint-Cloud (métro 10), rejoignez la rue du Port côté Boulogne. Depuis le tram T2 à Parc de Saint-Cloud, traversez le pont vers Boulogne avant de gagner l’entrée.",
        "Consultez les dernières admissions avant d’organiser une visite forêt et musée le même jour. Gardez du temps pour le jardin, puis choisissez en salle quelques images de Boulogne pour comparer les vues anciennes et actuelles.",
        "Sur les chemins ouverts, cherchez les lignes des maisons du village japonais, puis changez de cadrage dans la forêt vosgienne pour laisser apparaître les blocs de granit et le relief. Respectez les consignes de prise de vue en salle.",
        "Le jardin est-il compris dans le billet du musée ?",
        "Oui. Le musée indique que le billet comprend les collections permanentes, les expositions temporaires et le jardin. Vérifiez les conditions du jour et le dernier accès avant de réserver.",
      ],
      en: [
        "Between 1895 and 1920, banker Albert Kahn assembled plots around his villa to create a garden of contrasting scenes. The departmental museum also preserves the Archives of the Planet. Autochrome photographs of the estate help visitors compare the early twentieth-century garden with its layout today.",
        "Walk from the Japanese village towards the Vosges forest, then look for the more formal lines of the French garden and orchard rose garden. The changes in terrain and planting are the reason to take this walk slowly.",
        "Use the entrance at 2 Rue du Port. From Boulogne–Pont de Saint-Cloud (Metro 10), head towards Rue du Port on the Boulogne side. From Parc de Saint-Cloud on tram T2, cross the bridge towards Boulogne before continuing to the museum.",
        "Check the last admission if combining the museum with a forest outing. Give the garden time, then choose a few archival images of Boulogne to compare with the scenery you just saw.",
        "Use the lines of the houses in the Japanese village. On the open paths in the Vosges forest, try a frame that shows both the granite and the slope. Follow the museum’s photography rules indoors.",
        "Is the garden included in museum admission?",
        "Yes. The museum lists the garden, permanent collections and temporary exhibitions as included. Check the day’s access conditions and last admission before booking.",
      ],
      zh: [
        "1895 至 1920 年间，银行家阿尔贝·卡恩陆续买下别墅周围的地块，建成由多种景观组成的花园。省立博物馆也保存着「地球档案」。庄园的早期彩色照片可与今天的花园布局对照。",
        "从日本村落走向孚日森林，再留意法式花园和果树玫瑰园的规则线条。沿途地形与植物不断变化，适合放慢脚步观察。",
        "入口在 Rue du Port 2 号。乘地铁 10 号线到 Boulogne–Pont de Saint-Cloud 后，从布洛涅一侧步行到 Rue du Port。若乘 T2 在 Parc de Saint-Cloud 下车，先过桥到布洛涅一侧，再找馆门。",
        "若同一天还走默东森林，先核对博物馆的最晚入场时间。留出一段时间走花园，再在馆内找几张布洛涅老照片，对照刚看过的景观。",
        "可利用日本村落木屋的线条构图。到了孚日森林，从开放步道把花岗岩和坡地一同拍入画面。展厅内请遵守馆方规定。",
        "博物馆门票包含花园吗？",
        "包含。馆方说明门票覆盖花园、常设展和临时展。订票前请确认当天通行安排和最晚入场时间。",
      ],
    },
    visitor: {
      address: '2, rue du Port, 92100 Boulogne-Billancourt',
      fr: {
        intro: "Du village japonais aux archives photographiques, une visite qui relie les paysages d’Albert Kahn à l’histoire de ses collections.",
        practical: "Le musée est payant et recommande la réservation. Le site ne dispose pas de parking. Consultez les horaires et tarifs du musée avant de partir.",
        faq: [
          ["De quelle station de métro partir ?", "Prenez la ligne 10 jusqu’à Boulogne–Pont de Saint-Cloud, puis rejoignez le 2, rue du Port à pied."],
          ["Comment organiser une première visite ?", "Commencez par deux scènes contrastées, le village japonais et la forêt vosgienne. À l’intérieur, cherchez les photographies historiques pour retrouver des détails du jardin."],
        ],
      },
      en: {
        intro: "Pair a Japanese village and a pocket of Vosges woodland with the photographic collections that document Albert Kahn’s world.",
        practical: "Admission is ticketed and the museum recommends booking. There is no museum car park. Check the operator’s opening hours and rates before travelling.",
        faq: [
          ["Which Métro station should I use?", "Take line 10 to Boulogne–Pont de Saint-Cloud, then walk to 2 Rue du Port."],
          ["What should I prioritise on a first visit?", "Start with two contrasting scenes, the Japanese village and the Vosges forest. Then look for details from the garden in the museum’s historical photographs."],
        ],
      },
      zh: {
        intro: "从日本村落和孚日林景走进摄影档案，把卡恩的园林与馆藏放在一起看。",
        practical: "博物馆收取门票，馆方建议预约。馆内无停车场。出发前请查官方开放时间和票价。",
        faq: [
          ["该在哪个地铁站下车？", "乘 10 号线到 Boulogne–Pont de Saint-Cloud，再步行前往 Rue du Port 2 号。"],
          ["第一次参观先看什么？", "先走对比鲜明的日本村落与孚日森林，再到馆内找早期照片里能认出的园景细节。"],
        ],
      },
    },
  },
  {
    slug: 'musee-des-avelines',
    name: 'Musée des Avelines',
    town: 'Saint-Cloud',
    category: 'culture',
    manager: 'Ville de Saint-Cloud',
    map: 'Musée des Avelines, 60 rue Gounod, 92210 Saint-Cloud, France',
    source: 'https://www.musee-saintcloud.fr/venir-au-musee',
    more: 'https://www.musee-saintcloud.fr/un-musee-dart-et-dhistoire',
    image: {
      url: '/nearby/musee-des-avelines.webp',
      credit: 'Moonik · CC BY-SA 3.0',
      page: 'https://commons.wikimedia.org/wiki/File:Saint-Cloud_Mus%C3%A9e_des_Avelines_001.JPG',
    },
    text: {
      fr: [
        "Le musée municipal de Saint-Cloud occupe la villa Brunet, construite dans les années 1930 pour le pharmacien et collectionneur Alfred Daniel Brunet. Ses collections retracent l’histoire de la ville, du château disparu aux artistes qui y ont séjourné.",
        "Cherchez le décor de la rotonde, puis la porcelaine tendre de Saint-Cloud. Les vues anciennes du château complètent la promenade au Domaine national, situé à une autre adresse.",
        "L’entrée se fait par le jardin au 60, rue Gounod. Depuis la gare de Saint-Cloud, vérifiez votre parcours en montée vers la villa. L’arrêt de bus Général Leclerc est aussi indiqué par le musée.",
        "Pour une première visite, commencez par la villa, puis choisissez les salles de porcelaine et de vues historiques de Saint-Cloud. Si vous ajoutez le Domaine national, prévoyez une liaison séparée.",
        "Cadrez l’arrivée à la villa depuis l’allée du jardin. À l’intérieur, renseignez-vous sur les consignes de prise de vue avant de photographier la rotonde ou les œuvres.",
        "L’entrée des collections est-elle gratuite ?",
        "Oui, le musée annonce une entrée gratuite. Consultez son calendrier si votre visite tombe pendant un jour férié ou une période de fermeture.",
      ],
      en: [
        "Saint-Cloud’s municipal museum occupies Villa Brunet, built in the 1930s for pharmacist and collector Alfred Daniel Brunet. Its collection traces the history of the town, from its vanished château to artists who spent time here.",
        "Look at the rotunda before seeking out the soft-paste porcelain made in Saint-Cloud. Historic views of the château complement a visit to the national estate, which has a separate address.",
        "Enter through the garden at 60 Rue Gounod. From Saint-Cloud railway station, check your uphill route to the villa. The museum also lists Général Leclerc as a bus stop for the visit.",
        "Start with the villa, then focus on porcelain and historic views of Saint-Cloud. If you are also visiting the national estate, plan a separate leg between the two sites.",
        "Photograph the approach to the villa from the garden path. Indoors, check photography rules before taking pictures of the rotunda or exhibits.",
        "Is the museum free to enter?",
        "Yes, the museum lists admission as free. Check its calendar if you plan to visit during a holiday or a scheduled closure.",
      ],
      zh: [
        "圣克卢市立博物馆设在布吕内别墅。这座别墅于 20 世纪 30 年代为药剂师兼收藏家阿尔弗雷德·达尼埃尔·布吕内建造。馆藏讲述圣克卢从旧城堡到来此居住和创作的艺术家的地方历史。",
        "先看圆形大厅的装饰，再找圣克卢软质瓷器。馆内的城堡历史图像可与另有独立入口的圣克卢国家庄园配合游览。",
        "入口在 Rue Gounod 60 号，可从花园进入。从 Saint-Cloud 火车站步行前往时，先核对上坡路线。馆方也列出了 Général Leclerc 公交站。",
        "可以先看别墅，再选瓷器与圣克卢历史图像展区。若还要走圣克卢国家庄园，把两个地点之间的交通单独安排。",
        "在园路上可拍下前往别墅的视角。入内后，先了解圆形大厅和展品的拍摄规定。",
        "博物馆免费入场吗？",
        "馆方公布为免费入场。若计划在公共假日或闭馆时段附近到访，请先查看馆方日历。",
      ],
    },
    visitor: {
      address: '60, rue Gounod, 92210 Saint-Cloud',
      fr: {
        intro: "Découvrez la porcelaine de Saint-Cloud et les vues de son ancien château dans une villa des années 1930.",
        practical: "L’entrée est gratuite. Un petit parking se trouve près de l’entrée du jardin côté rue Gounod. Vérifiez les horaires du musée et les règles de stationnement sur place.",
        faq: [
          ["Le musée est-il à l’intérieur du Domaine national de Saint-Cloud ?", "Le musée occupe la villa Brunet, au 60, rue Gounod. Pour voir le parc et les terrasses, utilisez ensuite un accès du Domaine national."],
          ["Quel arrêt viser si je préfère éviter une partie de la montée ?", "Cherchez un trajet qui dessert l’arrêt Général Leclerc, indiqué par le musée, puis vérifiez le dernier tronçon à pied jusqu’à la rue Gounod."],
        ],
      },
      en: {
        intro: "See Saint-Cloud porcelain and historic views of the vanished château in a 1930s villa.",
        practical: "Admission is free. There is a small car park near the garden entrance on Rue Gounod. Check museum opening hours and the posted parking rules.",
        faq: [
          ["Is the museum inside the national estate?", "The museum is in Villa Brunet at 60 Rue Gounod. Use a separate entrance to the Domaine national for the park and terraces."],
          ["Which stop can shorten the uphill walk?", "Look for a route via Général Leclerc, a stop listed by the museum, and check the final walking leg to Rue Gounod."],
        ],
      },
      zh: {
        intro: "在一座 20 世纪 30 年代的别墅里，看看圣克卢瓷器与已经消失的城堡旧貌。",
        practical: "博物馆免费入场。Rue Gounod 一侧的花园入口附近有小型停车场。请查馆方开放安排，并以现场停车告示为准。",
        faq: [
          ["博物馆在圣克卢国家庄园里面吗？", "博物馆在 Rue Gounod 60 号的布吕内别墅。想看庄园公园与观景台，需要另走国家庄园入口。"],
          ["想少走一段上坡，可以查哪个站？", "可以查经过馆方列出的 Général Leclerc 公交站的班次，再确认下车后到 Rue Gounod 的步行线路。"],
        ],
      },
    },
  },
];
