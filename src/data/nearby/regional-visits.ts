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
};

export function regionalVisit(slug: string) {
  return visits[slug] as RegionalVisit | undefined;
}
