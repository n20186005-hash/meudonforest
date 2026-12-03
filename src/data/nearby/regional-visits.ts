type Language = 'fr' | 'en' | 'zh';

type GuideText = {
  hours: string;
  tickets: string;
  practical: string;
  stay: string;
  route: string[];
  faq: [string, string][];
};

type RegionalVisit = {
  address: string;
  source: string;
  booking?: string;
  text: Record<Language, GuideText>;
};

const visits: Record<string, RegionalVisit> = {
  'musee-albert-kahn': {
    address: '2 rue du Port, 92100 Boulogne-Billancourt',
    source: 'https://albert-kahn.hauts-de-seine.fr/ma-visite/informations-pratiques',
    booking: 'https://albert-kahn.hauts-de-seine.fr/ma-visite/informations-pratiques/preparer-sa-visite',
    text: {
      fr: {
        hours: 'Du mardi au dimanche : 11 h–19 h d’avril à septembre, 11 h–18 h d’octobre à mars. Dernière entrée une heure avant la fermeture. Fermeture annuelle en janvier et fermeture le 1er mai et le 25 décembre.',
        tickets: '9 € plein tarif, 6 € tarif réduit, gratuit pour les moins de 26 ans et le premier dimanche du mois.',
        practical: 'Le musée dispose d’un vestiaire. Pour le jardin, gardez des chaussures adaptées aux allées et prévoyez d’arriver bien avant la dernière admission si vous souhaitez voir aussi les salles.',
        stay: 'Près du rond-point Rhin-et-Danube, vous pourrez rejoindre le musée à pied. Pour loger dans Paris, choisissez un hébergement près du métro 10.',
        route: ['Rejoignez le 2 rue du Port depuis le métro Boulogne–Pont de Saint-Cloud.', 'Comparez les maisons du village japonais et les blocs de granit de la forêt vosgienne.', 'Terminez dans les salles des Archives de la Planète et repérez les détails du jardin dans les images anciennes.'],
        faq: [['Peut-on prendre un billet pour le jardin seul ?', 'Le billet couvre le jardin et les expositions. Il existe un billet commun pour les deux.'], ['Quand réserver ?', 'Réservez de préférence le week-end, y compris le premier dimanche du mois, en choisissant le tarif correspondant.'], ['Puis-je me garer au musée ?', 'Le musée ne possède pas de parking. Le métro 10 vous dépose côté Boulogne.']],
      },
      en: {
        hours: 'Tuesday to Sunday, 11 am–7 pm April through September and 11 am–6 pm October through March. Last admission one hour before closing. Annual closure in January, plus 1 May and 25 December.',
        tickets: '€9 full price, €6 reduced. Free for under-26s and on the first Sunday of each month.',
        practical: 'The museum has a cloakroom. Wear shoes suited to the garden paths and arrive well ahead of last admission if you want to see the galleries as well.',
        stay: 'Stay near Rond-point Rhin-et-Danube to walk to the museum. In Paris, accommodation near Métro line 10 makes the trip simpler.',
        route: ['Walk from Boulogne–Pont de Saint-Cloud on Métro line 10 to 2 Rue du Port.', 'Compare the houses in the Japanese village with the granite blocks of the Vosges forest.', 'Finish in the Archives of the Planet galleries and look for garden details in the early photographs.'],
        faq: [['Is there a garden-only ticket?', 'The standard admission covers both the garden and the exhibitions.'], ['When should I book ahead?', 'Book ahead for weekends, including the first Sunday of the month, and select the applicable price.'], ['Can I park at the museum?', 'The museum has no car park. Métro line 10 drops you on the Boulogne side.']],
      },
      zh: {
        hours: '周二至周日开放。4–9 月 11:00–19:00，10 月至次年 3 月 11:00–18:00，闭馆前一小时停止入场。1 月年度闭馆，5 月 1 日与 12 月 25 日闭馆。',
        tickets: '全价 9 欧元、优惠价 6 欧元，未满 26 岁及每月第一个周日免费。',
        practical: '馆内设寄存处。走花园穿便于步行的鞋，打算连看展厅时，尽量早于最后入场时间抵达。',
        stay: '住在 Rhin-et-Danube 环岛附近可步行到馆。住巴黎市区时，可以选地铁 10 号线沿线。',
        route: ['在地铁 10 号线 Boulogne–Pont de Saint-Cloud 下车，走到 Rue du Port 2 号。', '先看日本村落的木屋，再去孚日森林看花岗岩和地形。', '最后看「地球档案」，从早期照片里找出刚才在花园看到的细节。'],
        faq: [['可以只买花园票吗？', '馆方使用统一门票，一张票覆盖花园和展览。'], ['什么时候值得提前预约？', '周末建议提前订，每月第一个周日也可选相应免费票预约。'], ['博物馆有停车场吗？', '馆内无停车场。乘地铁 10 号线可直接到布洛涅一侧。']],
      },
    },
  },
  'domaine-national-de-saint-cloud': {
    address: 'Grille Clemenceau, Bas Parc, Saint-Cloud',
    source: 'https://www.domaine-saint-cloud.fr/visiter/informations-pratiques',
    booking: 'https://www.domaine-saint-cloud.fr/en/notre-actualite/le-domaine-national-de-saint-cloud-et-les-grands-travaux2/faq-fermeture-de-la-grille-d-honneur-du-domaine-national-de-saint-cloud',
    text: {
      fr: {
        hours: 'Ouverture à 7 h 30. Fermeture à 19 h 50 de novembre à février, à 20 h 50 en mars, avril, septembre et octobre, et à 21 h 50 de mai à août.',
        tickets: 'Accès gratuit à pied, à vélo et à cheval. 7 € par automobile, 4 € pour les deux ou trois roues motorisés.',
        practical: 'La Grille d’Honneur est fermée à toute circulation depuis le 16 novembre 2026. Depuis le pont de Saint-Cloud, entrez par la Grille Clemenceau. Restez dans le Bas Parc si vous souhaitez éviter la montée.',
        stay: 'Choisissez Saint-Cloud pour commencer dans le Bas Parc, ou Boulogne côté pont pour associer le domaine au musée Albert-Kahn.',
        route: ['Depuis le T2 Parc de Saint-Cloud, gagnez la Grille Clemenceau.', 'Restez dans le Bas Parc pour voir la Grande Cascade depuis les allées autorisées.', 'Remontez vers les terrasses pour prolonger la sortie, ou revenez par la même grille pour rester sur un parcours court.'],
        faq: [['La Grille d’Honneur est-elle ouverte à pied ?', 'La fermeture concerne aussi les piétons. Utilisez la Grille Clemenceau depuis le pont de Saint-Cloud.'], ['Par quelle porte entrer en voiture depuis Sèvres ?', 'Utilisez la Porte du Mail. L’entrée des voitures est payante.'], ['Quelle partie choisir pour une visite courte ?', 'Choisissez le Bas Parc et la Grande Cascade pour limiter les dénivelés.']],
      },
      en: {
        hours: 'Opens at 7:30 am. Closes at 7:50 pm November–February, 8:50 pm in March, April, September and October, and 9:50 pm May–August.',
        tickets: 'Free on foot, by bicycle or on horseback. €7 per car and €4 for motorised two- and three-wheelers.',
        practical: 'The Grille d’Honneur has been closed to all traffic since 16 November 2026. From Pont de Saint-Cloud, use Grille Clemenceau. Stay in the lower park for a walk without the climb to the terraces.',
        stay: 'Stay in Saint-Cloud for the lower park, or on the Boulogne side of the bridge to pair the estate with the Albert-Kahn museum.',
        route: ['From Parc de Saint-Cloud on tram T2, walk to Grille Clemenceau.', 'Follow the paths through the lower park and approach the Grande Cascade from the public paths.', 'Climb towards the terraces for a longer walk, or retrace your steps to the same gate for a short outing.'],
        faq: [['Can I walk through Grille d’Honneur?', 'The closure also applies to pedestrians. From the Pont de Saint-Cloud area, use Grille Clemenceau.'], ['Which entrance should I drive to from Sèvres?', 'Use Porte du Mail. There is a charge for vehicle entry.'], ['Which area suits a short visit?', 'Choose the lower park and the Grande Cascade to limit the climb.']],
      },
      zh: {
        hours: '07:30 开园。11 月至次年 2 月 19:50 关园，3、4、9、10 月 20:50 关园，5–8 月 21:50 关园。',
        tickets: '步行、骑行及骑马免费。汽车每辆 7 欧元，机动两轮或三轮车每辆 4 欧元。',
        practical: '自 2026 年 11 月 16 日起，荣誉门及相连大道暂停一切通行。从圣克卢桥方向可走克列孟梭门。想少走坡路，就留在下园。',
        stay: '主游下园可住圣克卢。想串联阿尔贝·卡恩博物馆，可选圣克卢桥布洛涅一侧的住宿。',
        route: ['从 T2 的 Parc de Saint-Cloud 站走到下园的 Grille Clemenceau。', '沿下园开放步道走到大瀑布，观察水阶和地形。', '想走远一点就上行到台地，短线则原路回克列孟梭门。'],
        faq: [['荣誉门施工时步行能过吗？', '步行也暂停通行。从圣克卢桥一侧可改走克列孟梭门。'], ['从塞夫尔开车走哪扇门？', '可走塞夫尔一侧的 Porte du Mail，机动车入园收费。'], ['时间短又想少爬坡，走哪里？', '优先走下园和大瀑布一带，把台地留给下一次。']],
      },
    },
  },
  'musee-national-de-ceramique': {
    address: '2 place de la Manufacture, 92310 Sèvres',
    source: 'https://www.sevresciteceramique.fr/infos-pratiques/acces.html',
    booking: 'https://billetterie.sevresciteceramique.fr/',
    text: {
      fr: {
        hours: 'Le musée est fermé pour rénovation. Les visites des ateliers pour les groupes se poursuivent sur réservation.',
        tickets: 'Choisissez une visite de la Manufacture dans la billetterie. Le prix et les conditions figurent sur le créneau réservé.',
        practical: 'Le musée et la Manufacture ont des accès distincts selon l’activité. Relevez l’adresse de rendez-vous sur votre réservation avant de partir.',
        stay: 'Logez près de Pont de Sèvres pour le métro 9, ou le long du T2 pour rejoindre directement l’arrêt Musée de Sèvres.',
        route: ['Descendez du T2 à Musée de Sèvres, ou prenez la sortie 2 du métro Pont de Sèvres et traversez le pont.', 'Rejoignez le point de rendez-vous indiqué pour votre visite de la Manufacture.', 'Pendant la visite, suivez les étapes de façonnage et de décoration pour relier le geste à l’objet fini.'],
        faq: [['Les salles du musée sont-elles ouvertes ?', 'Les collections sont fermées pendant les travaux. Les visites de la Manufacture se réservent séparément.'], ['Le tram est-il plus direct que le métro ?', 'Le T2 s’arrête à Musée de Sèvres. Depuis le métro 9, il faut traverser la Seine.'], ['La Manufacture est-elle accessible en fauteuil ?', 'La Manufacture indique un accès pour les personnes à mobilité réduite. Utilisez le point de rendez-vous indiqué pour votre visite.']],
      },
      en: {
        hours: 'The museum is closed for renovation. Group tours of the manufactory workshops continue by reservation.',
        tickets: 'Select a manufactory visit in the booking calendar. The session lists its price and entry terms.',
        practical: 'The museum and manufactory use different meeting points for some activities. Save the meeting address from your booking before leaving.',
        stay: 'Stay near Pont de Sèvres for Métro line 9, or on the T2 route for a direct ride to Musée de Sèvres.',
        route: ['Take tram T2 to Musée de Sèvres, or use exit 2 at Pont de Sèvres Métro and cross the bridge.', 'Follow your booking to the manufactory tour meeting point.', 'During the tour, watch for the stages of shaping and decoration that connect the craft to the finished pieces.'],
        faq: [['Can I see the museum galleries?', 'The galleries are closed for renovation. Manufactory tours have separate bookings.'], ['Is the tram more direct than the Métro?', 'T2 stops at Musée de Sèvres. From Métro line 9, cross the Seine on foot.'], ['Is the manufactory wheelchair accessible?', 'The institution lists the manufactory as accessible. Use the meeting point given for your tour.']],
      },
      zh: {
        hours: '博物馆因整修闭馆。制造工坊继续接受预约的团体参观。',
        tickets: '在票务日历选择制造工坊场次，价格及入场条件显示在对应场次内。',
        practical: '按所订活动的集合地址导航，博物馆正门和工坊活动集合点可能分开。',
        stay: '想利用地铁 9 号线可住 Pont de Sèvres 附近，住 T2 沿线则可直达 Musée de Sèvres 站。',
        route: ['乘 T2 到 Musée de Sèvres，或从地铁 Pont de Sèvres 站 2 号出口出站后过桥。', '按订单上的集合点前往制造工坊。', '跟着导览看成型和装饰工序，把手上的工艺与最后成品对照起来。'],
        faq: [['现在能进博物馆展厅吗？', '展厅在整修期间关闭。制造工坊参观单独预约。'], ['有轨电车和地铁哪条更直接？', 'T2 直达 Musée de Sèvres，乘地铁 9 号线则需步行过塞纳河。'], ['坐轮椅能进制造工坊吗？', '馆方列明制造工坊支持行动不便访客。按所订行程提供的集合点抵达。']],
      },
    },
  },
  'musee-des-avelines': {
    address: '60 rue Gounod, 92210 Saint-Cloud',
    source: 'https://www.musee-saintcloud.fr/',
    text: {
      fr: {
        hours: 'Du mercredi au samedi de 12 h à 18 h, le dimanche de 14 h à 18 h. Fermé les jours fériés et en août. Fermeture de fin d’année du 23 décembre 2026 au 1er janvier 2027 inclus.',
        tickets: 'Entrée gratuite.',
        practical: 'Consultez le programme des ateliers avant une sortie en famille. L’âge conseillé figure sur chaque activité.',
        stay: 'Choisissez le quartier de la gare de Saint-Cloud si vous combinez le musée avec le domaine national.',
        route: ['Depuis l’arrêt Général Leclerc, rejoignez le jardin au 60 rue Gounod.', 'Repérez la villa Brunet depuis le jardin, puis entrez au musée.', 'Choisissez une vue ancienne de Saint-Cloud et comparez-la avec les repères du quartier à la sortie.'],
        faq: [['L’entrée est-elle payante ?', 'L’entrée au musée est gratuite.'], ['Puis-je venir le dimanche matin ?', 'Le musée ouvre à 14 h le dimanche.'], ['Y a-t-il des activités pour les enfants ?', 'Le programme propose des ateliers par âge et des activités parent-enfant.']],
      },
      en: {
        hours: 'Wednesday–Saturday noon–6 pm and Sunday 2–6 pm. Closed on public holidays and in August. Year-end closure runs from 23 December 2026 to 1 January 2027 inclusive.',
        tickets: 'Free museum admission.',
        practical: 'Check the workshop calendar for a family visit. Each activity lists the suggested age.',
        stay: 'Stay near Saint-Cloud station to combine the museum with a walk in the national estate.',
        route: ['From the Général Leclerc stop, head to the garden at 60 Rue Gounod.', 'Look at Villa Brunet from the garden, then enter the museum.', 'Pick an old view of Saint-Cloud and compare it with the neighbourhood on your way out.'],
        faq: [['Do I pay to enter?', 'Museum admission is free.'], ['Can I visit on Sunday morning?', 'The museum opens at 2 pm on Sunday.'], ['Are there activities for children?', 'The programme lists workshops for specific ages and parent-child activities.']],
      },
      zh: {
        hours: '周三至周六 12:00–18:00，周日 14:00–18:00。公共假日和 8 月闭馆。2026 年 12 月 23 日至 2027 年 1 月 1 日闭馆。',
        tickets: '博物馆免费入场。',
        practical: '带孩子来可以先看活动日历，每场工作坊均标注适龄范围。',
        stay: '想同一天游博物馆和圣克卢国家庄园，住宿可选圣克卢火车站附近。',
        route: ['从 Général Leclerc 站步行到 Rue Gounod 60 号的花园入口。', '在花园看布吕内别墅外观，再进馆参观。', '选一幅圣克卢旧景，出馆后对照周边街区的地标。'],
        faq: [['入馆收费吗？', '博物馆免费入场。'], ['周日上午能参观吗？', '周日 14:00 开馆。'], ['有适合孩子的活动吗？', '活动日历列出不同年龄段的工作坊以及亲子活动。']],
      },
    },
  },
  'maison-de-chateaubriand': {
    address: '87 rue de Chateaubriand, 92290 Châtenay-Malabry',
    source: 'https://www.chatenay-malabry.fr/loisirs/maison-de-chateaubriand/',
    text: {
      fr: {
        hours: 'Maison du mardi au dimanche à partir de 13 h. Fermeture à 16 h 30 de novembre à février, à 18 h en mars et octobre, à 18 h 30 d’avril à septembre. Dernière entrée 45 minutes avant. Parc ouvert à 9 h, maison et parc fermés les 1er janvier et 25 décembre.',
        tickets: 'Parc gratuit. Maison : 4 €, réduit 3 €. Pendant les expositions : 5 €, réduit 4 €. Premier dimanche du mois gratuit.',
        practical: 'Arrivez dans le parc le matin si vous souhaitez marcher avant l’ouverture de la maison. Pour visiter les salles, gardez 45 minutes de marge avant la fermeture.',
        stay: 'Choisissez Châtenay-Malabry pour consacrer du temps à la Vallée-aux-Loups, ou Robinson pour privilégier le RER B.',
        route: ['Entrez dans le domaine par le 87 rue de Chateaubriand.', 'Faites le tour de la maison par les allées du parc pour situer la demeure dans le relief.', 'Entrez dans la maison après 13 h, puis revenez au parc pour terminer la promenade.'],
        faq: [['Le parc est-il payant ?', 'Le parc est gratuit, la maison dispose de sa propre billetterie.'], ['Puis-je visiter la maison le matin ?', 'Les matinées sont réservées aux groupes. Les visites individuelles commencent à 13 h.'], ['Quel jour la maison est-elle gratuite ?', 'L’entrée est gratuite le premier dimanche du mois.']],
      },
      en: {
        hours: 'House opens Tuesday–Sunday from 1 pm. It closes at 4:30 pm November–February, 6 pm in March and October, and 6:30 pm April–September. Last admission 45 minutes before closing. The park opens at 9 am. Both close on 1 January and 25 December.',
        tickets: 'The park is free. House €4 full price or €3 reduced. During exhibitions, €5 full price or €4 reduced. Free on the first Sunday of the month.',
        practical: 'Start in the park in the morning if you want a walk before the house opens. Allow for the last admission, 45 minutes before closing.',
        stay: 'Choose Châtenay-Malabry for time in the Vallée-aux-Loups, or Robinson for access to RER B.',
        route: ['Enter the grounds at 87 Rue de Chateaubriand.', 'Use the garden paths to see how the house sits in the landscape.', 'Visit the house after 1 pm, then return to the park to finish the walk.'],
        faq: [['Is there a charge for the park?', 'The park is free. The house has separate admission.'], ['Can individuals visit the house in the morning?', 'Mornings are reserved for groups. Individual visits start at 1 pm.'], ['When is house admission free?', 'House admission is free on the first Sunday of the month.']],
      },
      zh: {
        hours: '故居周二至周日 13:00 开馆，11 月至次年 2 月 16:30 闭馆，3 月和 10 月 18:00 闭馆，4–9 月 18:30 闭馆。闭馆前 45 分钟停止入场。公园 09:00 开门，故居和公园均在 1 月 1 日、12 月 25 日关闭。',
        tickets: '公园免费。故居全价 4 欧元、优惠价 3 欧元，展览期间为 5 欧元及 4 欧元。每月第一个周日免费。',
        practical: '上午适合先走公园，想进故居请把闭馆前 45 分钟的停止入场时间算进行程。',
        stay: '想多留时间游狼谷，可住沙特奈马拉布里。优先考虑 RER B 接驳，可住 Robinson 站附近。',
        route: ['从 Rue de Chateaubriand 87 号进园。', '先走故居周围的花园步道，看看建筑和坡地的关系。', '13:00 后入内参观故居，出馆可回到公园再走一段。'],
        faq: [['公园需要买票吗？', '公园免费，参观故居另购门票。'], ['上午能进故居参观吗？', '上午时段留给团体，散客从 13:00 开始入场。'], ['故居什么时候免费？', '每月第一个周日免费入场。']],
      },
    },
  },
  "domaine-de-sceaux": {
    "address": "Allée d’Honneur, 8 avenue Claude-Perrault, 92330 Sceaux",
    "source": "https://domaine-de-sceaux.hauts-de-seine.fr/preparez-votre-visite/informations-pratiques/horaires-et-acces",
    "booking": "https://domaine-de-sceaux.hauts-de-seine.fr/preparez-votre-visite/informations-pratiques/tarifs/billetterie",
    "text": {
      "fr": {
        "hours": "Parc : novembre–janvier 8 h–17 h, février 8 h–18 h, mars 7 h 30–19 h (20 h 30 après le changement d’heure), avril et août 7 h–20 h 30, mai–juillet 7 h–21 h, septembre 7 h 30–20 h, octobre 8 h–19 h (17 h après le changement d’heure). Château : 14 h–18 h 30 de mars au changement d’heure d’octobre, puis 13 h–17 h jusqu’à fin février. Fermé le lundi, le 1er janvier, le 1er mai et le 25 décembre.",
        "tickets": "Parc gratuit. Visite libre du musée : 6 €, tarif réduit 4 €.",
        "practical": "Dernière admission au château 30 minutes avant la fermeture. Le parking gratuit le plus proche du château se trouve face à l’allée d’Honneur.",
        "stay": "Logez à Sceaux ou près du RER B pour rejoindre le domaine facilement.",
        "route": [
          "Entrez par l’allée d’Honneur, au 8 avenue Claude-Perrault.",
          "Visitez le château puis rejoignez les parterres pour voir la façade dans son axe.",
          "Descendez vers le Grand Canal et remontez par les allées vers votre sortie."
        ],
        "faq": [
          [
            "La promenade au Grand Canal est-elle payante ?",
            "Le parc et ses allées sont gratuits."
          ],
          [
            "À quelle heure arrive-t-on au plus tard en hiver ?",
            "Pour entrer au château avant la fermeture de 17 h, présentez-vous avant la dernière admission à 16 h 30."
          ],
          [
            "Par quelle station venir depuis Paris ?",
            "Le RER B dessert plusieurs côtés du domaine. Pour une visite du château, visez l’allée d’Honneur."
          ]
        ]
      },
      "en": {
        "hours": "Park: November–January 8 am–5 pm, February 8 am–6 pm, March 7:30 am–7 pm (8:30 pm after the clock change), April and August 7 am–8:30 pm, May–July 7 am–9 pm, September 7:30 am–8 pm, October 8 am–7 pm (5 pm after the clock change). Château: 2–6:30 pm from March to the October clock change, then 1–5 pm through February. Closed Mondays, 1 January, 1 May and 25 December.",
        "tickets": "The park is free. Self-guided museum admission €6, reduced €4.",
        "practical": "Last admission to the château is 30 minutes before closing. The closest free car park faces the Allée d’Honneur.",
        "stay": "Stay in Sceaux or near an RER B station to simplify the trip.",
        "route": [
          "Enter via Allée d’Honneur at 8 Avenue Claude-Perrault.",
          "Visit the château, then use the formal gardens for a view along the axis of the façade.",
          "Walk down to the Grand Canal and follow the paths uphill to your chosen exit."
        ],
        "faq": [
          [
            "Is the Grand Canal walk free?",
            "The park and its paths are free to enter."
          ],
          [
            "What is the last entry in winter?",
            "For a 5 pm château closing time, arrive by last admission at 4:30 pm."
          ],
          [
            "Which train should I take from Paris?",
            "RER B serves several sides of the park. For the château, aim for Allée d’Honneur."
          ]
        ]
      },
      "zh": {
        "hours": "公园：11 月至次年 1 月 08:00–17:00，2 月 08:00–18:00，3 月 07:30–19:00（换夏令时后至 20:30），4 月和 8 月 07:00–20:30，5–7 月 07:00–21:00，9 月 07:30–20:00，10 月 08:00–19:00（换冬令时后至 17:00）。 城堡：3 月至 10 月换冬令时前 14:00–18:30，换时后至次年 2 月 13:00–17:00。周一、1 月 1 日、5 月 1 日及 12 月 25 日闭馆。",
        "tickets": "公园免费。博物馆自由参观全价 6 欧元、优惠价 4 欧元。",
        "practical": "城堡闭馆前 30 分钟停止入场。自驾可停在荣誉大道对面的免费停车场，离城堡最近。",
        "stay": "可住索镇或 RER B 沿线，往返庄园更方便。",
        "route": [
          "从 Avenue Claude-Perrault 8 号的荣誉大道入口进园。",
          "参观城堡后到花坛一侧，沿园林轴线看建筑立面。",
          "下行到大运河，再沿步道上坡回选好的出口。"
        ],
        "faq": [
          [
            "散步到大运河需要买票吗？",
            "公园和园内步道免费开放。"
          ],
          [
            "冬季最晚几点进城堡？",
            "冬季城堡 17:00 关闭，最后入场是 16:30。"
          ],
          [
            "从巴黎坐哪条车？",
            "乘 RER B 可抵达庄园不同方向。以城堡为主时，导航到荣誉大道入口。"
          ]
        ]
      }
    }
  },
  "parc-henri-sellier": {
    "address": "Avenue Charles-de-Gaulle, 92350 Le Plessis-Robinson",
    "source": "https://www.hauts-de-seine.fr/faq-parc-departemental-henri-sellier",
    "text": {
      "fr": {
        "hours": "Parc : novembre–janvier 8 h–17 h, février 8 h–18 h, mars 7 h 30–19 h (20 h 30 après le changement d’heure), avril et août 7 h–20 h 30, mai–juillet 7 h–21 h, septembre 7 h 30–20 h, octobre 8 h–19 h (17 h après le changement d’heure).",
        "tickets": "Entrée gratuite.",
        "practical": "Prenez le plan à l’entrée pour choisir les allées adaptées à votre mobilité. Les vélos et trottinettes restent à l’extérieur.",
        "stay": "Logez au Plessis-Robinson pour commencer la promenade dans le quartier.",
        "route": [
          "Entrez côté avenue Charles-de-Gaulle.",
          "Montez par les allées vers la terrasse haute pour ouvrir la vue.",
          "Redescendez vers l’aire de jeux ou les tables de pique-nique avant de retrouver votre sortie."
        ],
        "faq": [
          [
            "Peut-on entrer à vélo ?",
            "Laissez vélos et trottinettes à l’extérieur, puis parcourez les allées à pied."
          ],
          [
            "Quels accès choisir ?",
            "Les deux accès principaux sont avenue Charles-de-Gaulle et rue de Malabry."
          ],
          [
            "Où faire une pause avec des enfants ?",
            "Le parc comporte une aire de jeux et des tables de pique-nique."
          ]
        ]
      },
      "en": {
        "hours": "Park: November–January 8 am–5 pm, February 8 am–6 pm, March 7:30 am–7 pm (8:30 pm after the clock change), April and August 7 am–8:30 pm, May–July 7 am–9 pm, September 7:30 am–8 pm, October 8 am–7 pm (5 pm after the clock change).",
        "tickets": "Free entry.",
        "practical": "Use the entrance map to choose paths that suit your mobility. Leave bikes and scooters outside.",
        "stay": "Stay in Le Plessis-Robinson if you want to start the walk in the neighbourhood.",
        "route": [
          "Enter from Avenue Charles-de-Gaulle.",
          "Follow the uphill paths to the upper terrace for the view.",
          "Descend towards the playground or picnic tables before returning to your exit."
        ],
        "faq": [
          [
            "Can I bring a bicycle into the park?",
            "Leave bikes and scooters outside and follow the paths on foot."
          ],
          [
            "Which gates should I look for?",
            "The main entrances are on Avenue Charles-de-Gaulle and Rue de Malabry."
          ],
          [
            "Where can families take a break?",
            "The park has a playground and picnic tables."
          ]
        ]
      },
      "zh": {
        "hours": "公园：11 月至次年 1 月 08:00–17:00，2 月 08:00–18:00，3 月 07:30–19:00（换夏令时后至 20:30），4 月和 8 月 07:00–20:30，5–7 月 07:00–21:00，9 月 07:30–20:00，10 月 08:00–19:00（换冬令时后至 17:00）。",
        "tickets": "免费入园。",
        "practical": "入口有园区图，可按步行能力选择坡度合适的路段。自行车和滑板车停在园外。",
        "stay": "想以这里作为上午第一站，可住勒普莱西罗班松镇内。",
        "route": [
          "从 Avenue Charles-de-Gaulle 一侧入园。",
          "沿步道上行到高台，看看林地和远景。",
          "下行到游乐区或野餐桌短休，再走回选定的出口。"
        ],
        "faq": [
          [
            "自行车能骑进园吗？",
            "骑行和滑板车停在园外，园内步行。"
          ],
          [
            "地图上要找哪个入口？",
            "主要入口在 Avenue Charles-de-Gaulle 和 Rue de Malabry。"
          ],
          [
            "带小朋友在哪里休息？",
            "园内设有儿童游乐区和野餐桌。"
          ]
        ]
      }
    }
  },
};

export function regionalVisit(slug: string) {
  return visits[slug] as RegionalVisit | undefined;
}
