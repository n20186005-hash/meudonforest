import type { NearbyPlace } from './index';

const estate = 'https://pop.culture.gouv.fr/notice/merimee/DN00000014';
const townWalk = 'https://destination.hauts-de-seine.fr/cdt92/journee-decouverte-de-meudon-hauts-de-seine.html';
const cityParks = 'https://data.meudon.fr/explore/dataset/parcs-et-jardins/';
const town = 'Meudon';

export const meudonPlaces: NearbyPlace[] = [
  {
    slug: 'hangar-y', name: 'Hangar Y', town, category: 'culture', manager: 'Hangar Y',
    source: 'https://hangar-y.com/histoire-du-lieu/', more: 'https://hangar-y.com/infos-pratiques/',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Hangar_Y_mai_2023_%2818%29.jpg',
      credit: 'Ibex73 · CC BY-SA 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Hangar_Y_mai_2023_(18).jpg',
    },
    text: {
      fr: ["Le bâtiment de la fin du XIXe siècle a abrité les débuts du dirigeable. Classé monument historique en 2000, il a été restauré pour accueillir une programmation culturelle.", "La nef métallique donne une idée du volume nécessaire aux aéronefs. Le parc et le bassin de Chalais permettent de voir le bâtiment à l’échelle du domaine.", "En transports, choisissez une liaison vers le 9, avenue de Trivaux. Pour terminer à pied, visez l’entrée officielle et non un portail forestier.", "Consultez le programme du jour et distinguez l’accès au parc, les expositions et les événements. Réservez du temps pour regarder la structure de la nef.", "Depuis l’allée autorisée, reculez pour cadrer la silhouette entière. Pour l’intérieur, vérifiez avec l’équipe les règles photo de l’exposition.", "Une balade en forêt permet-elle de visiter le hangar ?", "Le lieu culturel a son propre accès et sa programmation. Consultez la billetterie officielle avant de faire le détour."],
      en: ["This late nineteenth-century building housed early airships. It was listed as a historic monument in 2000 and restored as a cultural venue.", "The metal hall shows the scale needed to house aircraft. The park and Chalais basin let you see the building in the context of the estate.", "Plan public transport to 9 Avenue de Trivaux. Finish on foot at the venue entrance rather than at a forest gate.", "Check the day’s programme and distinguish park access, exhibitions and events. Give yourself time to look up at the hall’s structure.", "Step back along a public path to photograph the full silhouette. Inside, check photography rules with the exhibition staff.", "Can I visit the hangar during a forest walk?", "Yes, if it is open for your visit. The culture venue has its own access and schedule; check the official ticketing information first."],
      zh: ["这座 19 世纪末建筑曾用于早期飞艇。2000 年列为历史遗迹后，经修复成为文化场馆。", "金属结构大厅展示了容纳飞行器所需的尺度。从公园和沙莱水池一带可观察建筑与整个庄园的关系。", "乘公交前往 Avenue de Trivaux 9 号。最后一段步行应导航到场馆入口，避免走到森林通道。", "查看当天活动，分别确认公园、展览和特别活动的入场安排。入内后留时间仰看大厅结构。", "沿开放路径后退取景，可拍下机库整个轮廓。入内拍摄前向展览工作人员确认规定。", "森林徒步途中能顺道看机库吗？", "能否入内取决于场馆当天的安排。文化场馆有自己的入口和活动日程，请先查官方票务。"],
    },
  },
  {
    slug: 'musee-rodin-meudon', name: 'Musée Rodin – Villa des Brillants', town, category: 'culture', manager: 'Musée Rodin',
    source: 'https://www.meudon.musee-rodin.fr/', more: 'https://www.meudon.musee-rodin.fr/preparer-sa-visite-meudon/informations-pratiques-meudon',
    image: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/8/83/Le_mus%C3%A9e_Rodin_%C3%A0_Meudon_%285262098748%29.jpg',
      credit: 'Jean-Pierre Dalbéra · CC BY 2.0',
      page: 'https://commons.wikimedia.org/wiki/File:Le_mus%C3%A9e_Rodin_%C3%A0_Meudon_(5262098748).jpg',
    },
    text: {
      fr: ["La Villa des Brillants fut la demeure d’Auguste Rodin. Le site conserve les traces de sa vie à Meudon et de son travail d’atelier.", "La maison, l’atelier et le parc se découvrent dans une même visite. Les plâtres permettent d’observer les étapes du travail avant la fonte d’un bronze.", "Rejoignez le 19, avenue Auguste-Rodin. Le musée indique notamment Les Moulineaux (T2), Meudon Val-Fleury (RER C) et l’arrêt Hôpital Percy, avec des approches différentes.", "Vérifiez les jours d’ouverture et les contraintes météo du parc. Si vous avez peu de temps, commencez par les espaces d’atelier accessibles le jour même.", "Dans le parc, incluez le paysage autour de la villa pour rendre l’implantation du site. Vérifiez les consignes avant de photographier les œuvres.", "Le billet ou l’adresse de Paris correspondent-ils à cette visite ?", "Choisissez le site de Meudon dans les informations officielles. Le musée parisien et la Villa des Brillants sont à des adresses différentes."],
      en: ["The Villa des Brillants was Auguste Rodin’s home. It preserves evidence of his life in Meudon and the way he worked in the studio.", "The house, workshop and garden belong to the same visit. The plaster works make it possible to study stages of sculpture before bronze casting.", "Aim for 19 Avenue Auguste Rodin. The museum lists Les Moulineaux (T2), Meudon Val-Fleury (RER C) and Hôpital Percy as different approaches.", "Check opening days and weather restrictions for the garden. On a short visit, start with the studio displays open that day.", "Include the garden setting around the villa in photographs. Ask about rules before taking pictures of works.", "Is this the same address as the Paris museum?", "Use the museum’s Meudon visitor information. The Paris museum and Villa des Brillants are at separate addresses."],
      zh: ["布里扬别墅曾是奥古斯特·罗丹的住所。这里保存了他在默东生活和在工作室创作的痕迹。", "故居、工作室和花园可安排在同一次参观。石膏作品便于观察浇铸青铜前的创作过程。", "地址是 Avenue Auguste Rodin 19 号。馆方列出 T2 的 Les Moulineaux、RER C 的 Meudon Val-Fleury 和 Hôpital Percy 公交站等方向。", "先核对开馆日和天气对花园开放的影响。时间有限时，可优先参观当日开放的工作室展区。", "拍别墅时把一部分庭园纳入画面。拍作品前应查看馆方规定。", "它和巴黎的罗丹博物馆是同一个地址吗？", "请选馆方的默东访问信息。巴黎馆与布里扬别墅地址各不相同。"],
    },
  },
  {
    slug: 'musee-art-histoire-meudon', name: 'Musée d’Art et d’Histoire de Meudon', town, category: 'culture', manager: 'Ville de Meudon',
    source: 'https://destination.hauts-de-seine.fr/musee-art-histoire-meudon.html', more: 'https://data.meudon.fr/explore/dataset/equipements-culturels/',
    image: {
      url: '/nearby/musee-art-histoire-meudon.webp',
      credit: 'Destination Hauts-de-Seine',
      page: 'https://destination.hauts-de-seine.fr/musee-art-histoire-meudon.html',
    },
    text: {
      fr: ["La maison a été associée au chirurgien Ambroise Paré puis à Armande Béjart. Le musée municipal raconte notamment l’histoire du domaine de Meudon.", "La demeure fournit le cadre d’une visite à taille humaine. Les paysages peints et les collections du XXe siècle offrent deux façons de découvrir le musée.", "Recherchez la Maison Armande Béjart dans le centre de Meudon. La balade départementale passe devant le musée entre les terrasses et la gare du Val-Fleury.", "Regardez le programme avant de choisir entre collection permanente et exposition temporaire. Prévoyez séparément le trajet en pente vers la terrasse.", "Depuis l’espace public, cadrez la maison avec un morceau de rue pour montrer son contexte dans le vieux Meudon.", "Armande Béjart désigne-t-elle un autre musée ?", "Non. Maison Armande Béjart désigne le bâtiment qui accueille le Musée d’Art et d’Histoire de Meudon."],
      en: ["The house was associated with surgeon Ambroise Paré and later with Armande Béjart. The municipal museum includes the story of the Meudon estate.", "The house makes for a compact visit. Landscape paintings and twentieth-century collections offer two different ways into the museum.", "Pin Maison Armande Béjart in central Meudon. The department’s walk passes the museum between the terraces and Val-Fleury station.", "Check current displays before choosing between the permanent collection and a temporary exhibition. Allow separately for the uphill walk to the terrace.", "From public space, include part of the street in your frame to set the house in old Meudon.", "Is Maison Armande Béjart a separate museum?", "It is the historic house in which Meudon’s Museum of Art and History is located."],
      zh: ["这座宅邸曾与外科医生安布鲁瓦兹·帕雷及演员阿尔芒德·贝雅尔有关。市立博物馆在这里讲述默东庄园等地方历史。", "展览设在历史宅邸里，适合短程参观。可从法国风景画或 20 世纪作品两个方向切入。", "在默东中心区导航到 Maison Armande Béjart。省旅游局的步行线路从观景台前往 Val-Fleury 车站时经过博物馆。", "看当期安排，选择常设展或特展。若还要上观景台，应单独预留上坡时间。", "从公共区域拍外观时可把一段街景带进去，交代它在旧城区的位置。", "阿尔芒德·贝雅尔故居是另一家博物馆吗？", "这是默东艺术与历史博物馆所在的历史宅邸。"],
    },
  },
  {
    slug: 'terrasse-de-meudon', name: 'Terrasse de l’Observatoire de Meudon', town, category: 'heritage',
    source: townWalk, more: estate,
    image: {
      url: "/nearby/terrasse-de-meudon.webp",
      credit: "Airial",
      page: "https://www.airial.travel/attractions/france/meudon/meudon-observatory-terrace--r-HAUMj",
    },
    text: {
      fr: ["La terrasse appartient au paysage de l’ancien domaine de Meudon, où l’Observatoire occupe le site du château. La perspective se prolonge en direction des bois.", "Le plateau ouvert offre un large point de vue sur Paris. Vers l’autre côté, la composition du domaine se lit en direction de l’ancienne perspective.", "Visez la terrasse publique sur le plan. L’itinéraire en ville depuis Meudon ou Val-Fleury monte; comparez les approches avant de partir.", "Une courte halte suffit pour le panorama. Pour une sortie plus longue, associez la terrasse au musée municipal en descendant vers le centre.", "En air clair, resserrez le cadre sur les lignes du paysage urbain. Par ciel couvert, privilégiez les murs et les axes de la terrasse.", "Un accès à la terrasse donne-t-il accès à l’Observatoire ?", "Les espaces publics de la terrasse et les espaces scientifiques se visitent selon des conditions distinctes. Vérifiez auprès de l’Observatoire pour une visite dédiée."],
      en: ["The terrace is part of the former Meudon estate. The observatory occupies the château site and the designed perspective runs towards the forest.", "This open plateau offers a broad view towards Paris. In the other direction, the grounds reveal how the historic estate was laid out.", "Pin the public terrace. Approaches from Meudon or Val-Fleury climb through town, so compare walking routes before setting out.", "Make a short stop for the view, or head downhill towards the municipal museum for a longer outing.", "On a clear day, focus on lines in the cityscape. In grey weather, use the terrace walls and sightlines in the foreground.", "Does access to the terrace include the observatory?", "The public terrace and the scientific facilities have separate access arrangements. Check directly with the observatory for a dedicated visit."],
      zh: ["观景台是旧默东庄园景观的一部分。天文台建在旧城堡所在地，历史景观轴线向森林延伸。", "开阔高台面向巴黎，从另一侧还能观察庄园旧轴线的布局。", "地图上应标记公共观景台。从 Meudon 或 Val-Fleury 站步行需要上坡，建议比较不同路线。", "只看全景可短暂停留。想安排较长的行程，可顺坡下到城区的市立博物馆。", "能见度高时用较紧的构图拍城市轮廓；阴天可以突出平台墙体和景观轴线。", "到了观景台就能进入天文台吗？", "公共观景台与科研设施各有访问规定。若想参观科研场所，请提前向天文台确认。"],
    },
  },
  {
    slug: 'orangerie-de-meudon', name: 'Orangerie du domaine national de Meudon', town, category: 'heritage',
    source: estate, more: townWalk,
    image: {
      url: "/nearby/orangerie-de-meudon.webp",
      credit: "Franck devedjian · CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:Orangerie_de_Meudon_2013.JPG",
    },
    text: {
      fr: ["L’Orangerie appartient à l’ensemble patrimonial du domaine de Meudon. Sa relation avec les terrasses rappelle le rôle des jardins dans l’ancien domaine.","La maçonnerie de l’Orangerie est un point d’observation à part dans la composition en niveaux du domaine. Regardez la transition entre le bâti, les murs et les jardins.","Dans le centre de Meudon, ciblez l’Orangerie, puis cherchez l’accès public depuis le secteur de l’Observatoire. Le point du panorama et le bâtiment ne sont pas interchangeables.","Prévoyez d’abord une observation extérieure depuis un chemin ouvert. Pour une visite intérieure ou une programmation, consultez l’organisateur.","Incluez la maçonnerie et la différence de niveau dans le cadre. La vue oblique rend mieux la profondeur qu’une façade cadrée de trop près.","Faut-il compter sur une visite intérieure ?","L’accès dépend des conditions du lieu. Prévoyez le parcours extérieur comme base et vérifiez les ouvertures annoncées."],
      en: ["The Orangerie belongs to the historic Meudon estate. Its relationship with the terraces shows the importance of gardens to the old grounds.","The masonry is a separate point of interest in the estate’s stepped layout. Look at the transition between building, walls and garden.","Pin the Orangerie in Meudon and check the public approach from the observatory area. The viewpoint and the building are different destinations.","Plan to look from an open outdoor path first. Check with the organiser if you want to go inside or attend a specific event.","Put the masonry and change of level in the same frame. An oblique view shows the depth better than a close frontal shot.","Can I count on going inside?","Access depends on the venue’s arrangements. Use the outdoor walk as your base and check announced openings."],
      zh: ["橘园建筑属于默东国家庄园的历史建筑群。它与台地的关系体现了花园在旧庄园中的地位。","庄园分层布置，橘园的石墙是单独值得观察的一站。可以比较建筑、挡墙与花园之间的过渡。","在默东镇中心导航到 Orangerie，再确认从天文台一带可走的公共通道。全景观景点和建筑本身是两个目的地。","先安排从开放步道看外观。想入内或参加活动，请核对当期开放消息。","把石墙和地势高差同时拍进去。斜向构图更容易表现空间深度。","可以把室内参观当作固定行程吗？","入内取决于开放安排。可先规划室外路线，再查当期通知。"],
    },
  },
  {
    slug: 'potager-du-dauphin', name: 'Potager du Dauphin', town, category: 'heritage', manager: 'Ville de Meudon',
    source: cityParks, more: townWalk,
    image: {
      url: "/nearby/potager-du-dauphin.webp",
      credit: "Tripadvisor",
      page: "https://www.tripadvisor.fr/Attraction_Review-g1941116-d8818145-Reviews-Le_Potager_du_Dauphin-Meudon_Hauts_de_Seine_Ile_de_France.html",
    },
    text: {
      fr: ["Le potager historique remonte aux aménagements du domaine par Louvois. Le site a été réaménagé pour accueillir des métiers d’art.","Ce jardin fait une pause au milieu du tissu ancien de Meudon. Les bâtiments et le cadre végétal permettent de relier le lieu à l’histoire du domaine.","Ciblez le Potager du Dauphin près de la rue de Porto-Riche. Depuis la terrasse, vérifiez le chemin piéton par les rues ouvertes du centre.","Considérez le parc et les ateliers comme deux visites. Vérifiez l’ouverture du jardin et contactez les artisans avant une rencontre.","Utilisez les lignes du jardin pour cadrer les bâtiments. Demandez leur accord aux personnes qui travaillent sur place avant de les photographier.","Peut-on entrer dans les ateliers au fil de la promenade ?","Les ateliers ont leurs propres conditions d’accueil. Vérifiez les visites annoncées ou prenez contact séparément."],
      en: ["This historic kitchen garden dates to Louvois’s work on the estate. The site was later adapted for craft workshops.","The garden is a pause in Meudon’s old street network. The buildings and planted spaces connect it to the estate’s story.","Aim for the Potager du Dauphin by Rue de Porto-Riche. From the terrace, use the public streets through central Meudon.","Treat the garden and workshops as separate visits. Check garden access and contact makers before planning to meet them.","Use lines in the garden to frame the buildings. Ask before photographing anyone working there.","Can I walk into an atelier as part of the garden visit?","The workshops have their own arrangements. Look for advertised visits or contact the maker separately."],
      zh: ["王太子菜园可追溯到卢瓦侯爵改造旧庄园的时期，后来改作手工艺工作场所。","花园在默东旧城区街巷间提供一处休息点。建筑和植物布局可与旧庄园历史对照观察。","入口应导航至 Rue de Porto-Riche 一带的 Potager du Dauphin。从观景台过来可走城区公共街道。","花园与工坊应分别安排。先查园地是否开放，有意面见艺匠可提前联系。","可利用花园线条为建筑构图。拍摄在此工作的人之前先征得同意。","逛花园时能直接进工坊吗？","各工坊有自己的接待安排，请查看公布的访客活动或单独联系。"],
    },
  },
  {
    slug: 'parc-paumier', name: 'Parc Paumier', town, category: 'parks', manager: 'Ville de Meudon',
    source: cityParks, more: 'https://destination.hauts-de-seine.fr/cdt92/parc-paumier-meudon.html',
    image: {
      url: "/nearby/parc-paumier.webp",
      credit: "Ville de Meudon",
      page: "https://jeparticipe.meudon.fr/project/budget-participatif-2022/collect/deposez-vos-projets/proposals/amenagement-du-parc-paumier",
    },
    text: {
      fr: ["Le parc porte le nom d’un donateur de la ville. Il figure dans la première partie de la boucle des étangs au départ du Val-Fleury.","Le parc municipal offre une pause dans la montée entre le quartier habité et les bois. Il se prête à une halte de quartier avant ou après la randonnée.","Partez de Meudon Val-Fleury et vérifiez l’entrée du Parc Paumier sur le plan. Pour continuer aux étangs, reprenez le tracé départemental.","Faites du parc le premier point de décision de la sortie. Si la météo se dégrade, gardez cette halte courte et revenez en ville.","Cadrez les allées avec les arbres, en laissant les jeux et les familles hors champ si le parc est fréquenté.","Peut-on l’associer à la promenade des étangs ?", "Oui. Le circuit officiel du département traverse le parc avant d’entrer dans la forêt."],
      en: ["The park takes its name from a town benefactor. It appears early in the department’s pond walk from Val-Fleury.","This municipal park offers a pause on the climb from the neighbourhood to the woods. It works as a short stop before or after hiking.","Start at Meudon Val-Fleury and pin the Parc Paumier entrance. Use the department’s route to continue towards the ponds.","Make the park your first decision point. If the weather turns, keep it a short stop and head back into town.","Frame the paths with trees. Leave play areas and families out of the shot when the park is busy.","Can I combine it with the pond walk?", "Yes. The department’s published walk goes through the park before entering the forest."],
      zh: ["保米耶公园以一位向默东捐赠的人命名。省旅游局从 Val-Fleury 出发的池塘徒步在前段经过此处。","公园位于从住宅区上行至森林的路上，可作为徒步前后在镇内的休息点。","从 Meudon Val-Fleury 站出发，在地图上找 Parc Paumier 的入口。继续前往池塘时可接回省旅游局路线。","可把公园设为行程判断点。天气变差时，可以只在这里短停然后返回城区。","用树木框住园路取景。人多时，留意避开儿童游乐区和其他家庭。","能和池塘徒步放在一起吗？","可以。上塞纳省公布的路线先经过此园，然后进入森林。"],
    },
  },
  {
    slug: 'parc-du-tronchet', name: 'Parc du Tronchet', town: 'Meudon-la-Forêt', category: 'parks', manager: 'Ville de Meudon',
    source: cityParks, more: 'https://destination.hauts-de-seine.fr/parc-du-tronchet-meudon.html',
    image: {
      url: "/nearby/parc-du-tronchet.webp",
      credit: "P’tit Explorer",
      page: "https://ptitexplorer.com/kidfriendly/ile-de-france/hauts-de-seine/chaville/accrocamp-foret-de-meudon",
    },
    text: {
      fr: ["Le Tronchet est un parc municipal du quartier de Meudon-la-Forêt. Il constitue un espace vert de proximité dans le quartier construit au sud du massif.","Le parc propose une halte urbaine à comparer avec le relief des chemins forestiers. Ses espaces ouverts permettent de faire une pause sans entrer dans les bois.","Depuis le T6 à Meudon-la-Forêt, choisissez sur la carte l’entrée du parc. Pour prolonger vers le massif, vérifiez le franchissement des voies autour du quartier.","Prévoyez une étape indépendante ou un retour par le tram. Vérifiez les équipements et ouvertures dans la fiche municipale.","Cadrez un chemin et sa bordure végétale. Préférez un moment calme si vous voulez montrer le parc sans passants.","Le parc est-il une entrée de la forêt domaniale ?", "C’est un parc du quartier. Repérez séparément l’accès forestier si vous voulez prolonger la promenade dans le massif."],
      en: ["Tronchet is a municipal park in Meudon-la-Forêt. It provides neighbourhood green space in the district south of the massif.","The park makes an urban break from the slopes and wooded trails nearby. Its open areas let you pause without committing to a walk in the woods.","From Meudon-la-Forêt on tram T6, pin the park entrance. If continuing to the forest, check pedestrian crossings around the district.","Plan a separate stop or an easy return to the tram. Check the municipal listing for facilities and access.","Frame a path and its planted edge. Try a quieter time if you want a picture without passers-by.","Is the park an entrance to the state forest?", "It is a neighbourhood park. Plan a separate forest access point if you want to continue into the woods."],
      zh: ["特龙谢公园是 Meudon-la-Forêt 街区的市立公园，为森林以南的居民区提供绿地。","和附近林中斜坡相比，这里适合短暂的城区休息。只想在开阔地停留时，可以不进森林。","从 T6 的 Meudon-la-Forêt 站出发，先在地图标记公园入口。继续前往林区时确认街区外围的步行过街点。","可把这里安排为独立一站，或散步后返回电车站。设施和开放安排请查市政资料。","拍园路时把沿路植物一同纳入画面。若希望避开人流，选择较安静的时段。","公园就是国有森林入口吗？","这里是街区公园。如果还要进森林，请另外标记公共进林入口。"],
    },
  },
  {
    slug: 'eglise-saint-martin-meudon', name: 'Église Saint-Martin de Meudon', town, category: 'heritage',
    source: 'https://pop.culture.gouv.fr/notice/merimee/PA00088118',
    image: {
      url: "/nearby/eglise-saint-martin-meudon.webp",
      credit: "Henry Salomé",
      page: "https://commons.wikimedia.org/wiki/File:Meudon_%C3%89glise_Saint-Martin.JPG",
    },
    text: {
      fr: ["L’église Saint-Martin est protégée au titre des monuments historiques. La notice du ministère identifie l’édifice dans le centre ancien de Meudon.","Le volume de l’église sert de repère dans la rue. Le passage du parvis aux rues voisines donne une autre lecture du centre que celle de la terrasse.","Depuis la gare de Meudon (ligne N), localisez l’église Saint-Martin et suivez les rues publiques vers le centre ancien.","Prévoyez l’observation extérieure comme base. Si l’église est ouverte, faites une visite discrète en dehors des offices.","Travaillez les angles de façade depuis l’espace public. À l’intérieur, vérifiez les consignes et évitez de photographier les personnes.","Peut-on enchaîner avec le musée municipal ?", "Oui, préparez une courte liaison à pied dans le centre. Vérifiez séparément l’ouverture du musée."],
      en: ["Saint-Martin is protected as a historic monument. The Ministry of Culture identifies it in the old centre of Meudon.","The church is a landmark among the streets. Its forecourt and adjacent streets offer a different view of town from the observatory terrace.","From Meudon station (Line N), pin Église Saint-Martin and use public streets into the old centre.","Plan to see the exterior first. If the church is open, keep any interior visit quiet and outside services.","Try oblique views of the facade from public space. Inside, follow posted rules and avoid photographing people.","Can I add the municipal museum to this stop?", "Yes, plan a short walk through the centre and check the museum’s hours separately."],
      zh: ["圣马丁教堂已列入历史遗迹保护。法国文化部的档案将它列在默东旧城区。","教堂体量在周围街巷中很醒目。从前广场走向相邻街道，可以观察观景台之外的老城面貌。","从 N 线 Meudon 站出发，先标记 Église Saint-Martin，再沿公共街道走入老城。","先安排看外观。教堂若开放，请避开礼拜，保持安静。","可从公共空间斜拍立面。入内时遵守告示，避免拍摄在场人员。","能和市立博物馆连在一起走吗？","可以在老城步行串联两处，请单独核对博物馆开放时间。"],
    },
  },
  {
    slug: 'viaduc-de-val-fleury', name: 'Viaduc du Val-Fleury', town, category: 'heritage',
    source: 'https://collections.domaine-de-sceaux.hauts-de-seine.fr/fr/notice/84-28-6-viaduc-du-val-fleury-pres-de-meudon-6d6c7682-df47-4966-95ee-1a1c79cbefdd',
    image: {
      url: "/nearby/viaduc-de-val-fleury.webp",
      credit: "Remontees · CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:Le_viaduc_de_Meudon.jpg",
    },
    text: {
      fr: ["Le viaduc ferroviaire est documenté par les collections du Domaine de Sceaux. Il témoigne de l’arrivée du rail dans un paysage de vallée.","Les arches donnent une mesure du relief du Val-Fleury. Pour comprendre l’ouvrage, cherchez une rue d’où les piles se détachent du bâti.","Utilisez le RER C jusqu’à Meudon Val-Fleury et choisissez un point de vue sur la voirie publique. L’accès aux voies ferrées reste réservé.","Prévoyez un arrêt d’observation, puis continuez vers le parc Paumier si vous voulez associer architecture et promenade.","Cadrez plusieurs arches à la fois depuis un emplacement autorisé. Utilisez les maisons ou le relief comme références d’échelle.","Peut-on traverser le viaduc à pied ?", "Prévoyez de le regarder depuis les rues publiques. Utilisez uniquement les traversées piétonnes indiquées autour des voies."],
      en: ["The railway viaduct is documented in the Domaine de Sceaux collections. It shows how rail was built into the valley landscape.","The arches reveal the depth of Val-Fleury. Find a public street where the piers stand clear of nearby buildings.","Take RER C to Meudon Val-Fleury and pick a viewpoint on a public street. Railway tracks are out of bounds.","Make it a viewpoint stop before continuing to Parc Paumier if you want to combine architecture and green space.","Include several arches in the frame from a safe public position. Use buildings or the slope to give them scale.","Can I walk across the viaduct?", "Plan to view it from public streets. Use only signed pedestrian crossings around the railway."],
      zh: ["这座铁路高架桥见于索镇庄园博物馆的馆藏资料，反映了铁路进入谷地后的工程布局。","拱券能帮助理解 Val-Fleury 谷地的深度。可找一条可看清桥墩的公共街道观察。","乘 RER C 至 Meudon Val-Fleury，在公共街道上选择观察点。铁路轨道不向游客开放。","可短暂停下来观察，再步行前往保米耶公园，串联铁路建筑与绿地。","在允许停留的地点拍下多个桥拱，用房屋或地形交代高架桥比例。","能走上桥过谷吗？","请从公共道路观赏，仅使用铁路周边标明的行人通行点。"],
    },
  },
];
