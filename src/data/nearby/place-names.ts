import type { Locale } from '@/i18n/routing';
import type { NearbyPlace } from './index';

const translatedNames: Readonly<Record<string, Partial<Record<Locale, string>>>> = {
  'etang-de-meudon': { en: 'Meudon Pond', zh: '默东池塘' },
  'etang-d-ursine': { en: 'Ursine Pond', zh: '于尔西讷池塘' },
  'bassin-de-chalais': { en: 'Chalais Basin', zh: '沙莱水池' },
  'hangar-y': { zh: 'Y 号机库' },
  'musee-rodin-meudon': { en: 'Rodin Museum – Villa des Brillants', zh: '默东罗丹博物馆' },
  'musee-art-histoire-meudon': { en: 'Meudon Museum of Art and History', zh: '默东艺术与历史博物馆' },
  'terrasse-de-meudon': { en: 'Meudon Observatory Terrace', zh: '默东天文台观景台' },
  'parc-du-tronchet': { en: 'Tronchet Park', zh: '特龙谢公园' },
  'domaine-national-de-saint-cloud': { en: 'National Estate of Saint-Cloud', zh: '圣克卢国家庄园' },
  'musee-albert-kahn': { en: 'Albert-Kahn Museum', zh: '阿尔贝·卡恩博物馆' },
  'musee-national-de-ceramique': { en: 'National Ceramics Museum', zh: '塞夫尔国家陶瓷博物馆' },
  'musee-des-avelines': { en: 'Avelines Museum', zh: '阿沃利讷博物馆' },
  'maison-de-chateaubriand': { en: 'Chateaubriand House', zh: '夏多布里昂故居' },
  'domaine-de-sceaux': { en: 'Sceaux Estate', zh: '索镇庄园' },
  'parc-de-brimborion': { en: 'Brimborion Park', zh: '布兰博里翁公园' },
  'villa-savoye-poissy': { zh: '萨伏伊别墅' },
  'maison-de-balzac-paris': { en: 'Balzac House', zh: '巴尔扎克故居' },
  'musee-postal-paris': { en: 'Postal Museum', zh: '巴黎邮政博物馆' },
  'musee-marmottan-monet-paris': { en: 'Marmottan Monet Museum', zh: '马摩丹莫奈博物馆' },
  'musee-zadkine-paris': { en: 'Zadkine Museum', zh: '扎德金博物馆' },
  'parc-de-bagatelle': { en: 'Bagatelle Park', zh: '巴加泰勒公园' },
  'parc-georges-brassens': { en: 'Georges Brassens Park', zh: '乔治·布拉桑公园' },
  'parc-andre-citroen': { en: 'André Citroën Park', zh: '安德烈·雪铁龙公园' },
  'jardin-serres-auteuil': { en: 'Auteuil Greenhouse Garden', zh: '奥特伊温室花园' },
};

export function nearbyPlaceName(place: NearbyPlace, locale: Locale) {
  return translatedNames[place.slug]?.[locale] ?? place.name;
}
