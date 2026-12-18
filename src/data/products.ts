/**
 * 商品数据：中国生产、可出口的真实车型 + 参考报价。
 * 价格基于 2025-2026 俄罗斯/海外市场公开售价与行业出口数据，叠加出口服务的合理利润后折算为美元参考价。
 * 覆盖燃油车、纯电、增程/插混旗舰、商用车、摩托车与常用配件。
 * 重要：所有价格为「参考报价」，最终以实际车况、配置、汇率与物流方案询价为准（页面已标注免责声明）。
 * 图片：Wikimedia Commons 的 CC 授权真实车型照片，文件名与车型语义对应，署名见 /image-credits/。
 */

export type Category = 'used' | 'new' | 'motorcycle' | 'commercial' | 'parts'

export type Product = {
  id: string
  category: Category
  /** 车型名（英文，主显示） */
  name: string
  /** 中文名 */
  nameZh: string
  /** 年份 */
  year: string
  /** 简要卖点（英文） */
  taglineEn: string
  /** 简要卖点（中文） */
  taglineZh: string
  /** 参考报价（美元） */
  price: number
  /** 俄罗斯卢布参考价文字 */
  priceLocal: string
  /** 图片路径 */
  image: string
  /** 关键参数 [标签, 英文值, 中文值] */
  specs: [string, string, string][]
  /** 详细描述（英文） */
  descEn: string
  /** 详细描述（中文） */
  descZh: string
  /** 是否热销 */
  hot?: boolean
  /** 动力类型标签（用于展示 EV / PHEV / 燃油） */
  power?: 'ev' | 'phev' | 'ice'
}

// 使用根绝对路径：站点部署在域名根，详情页位于 /<lang>/product/<id>/ 深层目录，
// 相对路径会导致图片 404；同时便于 Node 生成脚本直接 import 本文件。
const img = (p: string) => `/images/${p}`

/**
 * 列表卡片用的轻量缩略图路径。原图 1200px 用于详情页，卡片只需 640px。
 * 映射: /images/cars/new/new-01.webp -> /images/thumb/cars__new__new-01.webp
 */
export const thumbOf = (image: string): string => {
  const rel = image.replace(/^\/?images\//, '')
  return `/images/thumb/${rel.replace(/\//g, '__')}`
}

export const products: Product[] = [
  // ========== 二手车（中国品牌准新车/二手车，8 款）==========
  {
    id: 'used-haval-h6', category: 'used', name: 'HAVAL H6 (Used)', nameZh: '哈弗 H6（二手）',
    year: '2021-2023', taglineEn: 'China\'s best-selling SUV · great value', taglineZh: '中国销量冠军 SUV · 高性价比',
    price: 19800, priceLocal: '≈ 1,780,000 RUB', image: img('cars/used/used-h6.webp'), hot: true, power: 'ice',
    specs: [['Mileage', '40,000–90,000 km', '4–9 万公里'], ['Engine', '1.5T / 169 hp', '1.5T / 169 马力'], ['Transmission', '7-speed DCT', '7 速双离合'], ['Drive', 'Front / AWD', '前驱 / 四驱'], ['Condition', 'Inspected, accident-free', '已检测 · 无事故']],
    descEn: 'The HAVAL H6 is one of China\'s best-selling SUVs for over a decade. This inspected, accident-free unit offers spacious interior, modern technology and outstanding value — a top choice for export buyers seeking reliability at a competitive price.',
    descZh: '哈弗 H6 连续多年位居中国 SUV 销量前列。这台经过专业检测、无事故的车辆空间宽敞、配置现代、性价比极高，是出口买家追求可靠与低价的优选。',
  },
  {
    id: 'used-geely-emgrand', category: 'used', name: 'Geely Emgrand (Used)', nameZh: '吉利帝豪（二手）',
    year: '2021-2023', taglineEn: 'China\'s best-selling sedan · fuel efficient', taglineZh: '中国畅销轿车 · 省油耐用',
    price: 11200, priceLocal: '≈ 1,000,000 RUB', image: img('cars/used/used-emgrand.webp'), power: 'ice',
    specs: [['Mileage', '30,000–80,000 km', '3–8 万公里'], ['Engine', '1.5L / 114 hp', '1.5L / 114 马力'], ['Transmission', 'CVT / Manual', 'CVT / 手动'], ['Drive', 'Front-wheel drive', '前驱'], ['Condition', 'Inspected', '已检测']],
    descEn: 'The Geely Emgrand is a perennial top-seller in China\'s sedan market, known for low running costs, spacious cabin and strong reliability. An ideal economical choice for city and fleet use.',
    descZh: '吉利帝豪常年位居中国轿车销量前列，以低使用成本、宽敞座舱和可靠品质著称。城市通勤与车队使用的经济之选。',
  },
  {
    id: 'used-chery-arrizo8', category: 'used', name: 'Chery Arrizo 8 (Used)', nameZh: '奇瑞艾瑞泽 8（二手）',
    year: '2022-2024', taglineEn: 'Premium Chinese sedan · turbocharged', taglineZh: '中国高端轿车 · 涡轮动力',
    price: 17500, priceLocal: '≈ 1,570,000 RUB', image: img('cars/used/used-arrizo.webp'), power: 'ice',
    specs: [['Mileage', '20,000–60,000 km', '2–6 万公里'], ['Engine', '1.6T / 197 hp', '1.6T / 197 马力'], ['Transmission', '7-speed DCT', '7 速双离合'], ['Drive', 'Front-wheel drive', '前驱'], ['Condition', 'Inspected, accident-free', '已检测 · 无事故']],
    descEn: 'The Chery Arrizo 8 is a flagship sedan from Chery, offering a refined design, powerful turbo engine and premium interior at a competitive price. A strong value proposition in the used export market.',
    descZh: '奇瑞艾瑞泽 8 是奇瑞的旗舰轿车，设计精致、涡轮动力强劲、内饰高级，价格极具竞争力，是二手出口市场的高价值之选。',
  },
  {
    id: 'used-byd-qin', category: 'used', name: 'BYD Qin L (Used)', nameZh: '比亚迪秦 L（二手）',
    year: '2024-2025', taglineEn: 'DM-i hybrid · ultra low fuel use', taglineZh: 'DM-i 混动 · 超低油耗',
    price: 16800, priceLocal: '≈ 1,510,000 RUB', image: img('cars/used/used-qin.webp'), hot: true, power: 'phev',
    specs: [['Mileage', '10,000–40,000 km', '1–4 万公里'], ['Powertrain', '1.5L DM-i hybrid', '1.5L DM-i 混动'], ['Range', '2,000+ km combined', '综合续航 2000+ km'], ['Transmission', 'E-CVT', '电子无级变速'], ['Condition', 'Inspected, factory warranty', '已检测 · 原厂质保']],
    descEn: 'The BYD Qin L uses BYD\'s advanced DM-i plug-in hybrid system, delivering exceptional fuel economy and a combined range over 2,000 km. One of China\'s most in-demand hybrids, now available for export.',
    descZh: '比亚迪秦 L 搭载先进的 DM-i 插电混动系统，油耗极低、综合续航超过 2000 公里，是中国最抢手的混动车型之一，现可出口。',
  },
  {
    id: 'used-mg-zs', category: 'used', name: 'MG ZS (Used)', nameZh: '名爵 ZS（二手）',
    year: '2022-2024', taglineEn: 'SAIC global SUV · right/left hand drive', taglineZh: '上汽全球化 SUV · 左右舵可选',
    price: 15400, priceLocal: '≈ 1,380,000 RUB', image: img('cars/used/used-mgzs.webp'), power: 'ice',
    specs: [['Mileage', '20,000–70,000 km', '2–7 万公里'], ['Engine', '1.5L / 119 hp', '1.5L / 119 马力'], ['Transmission', 'CVT / Manual', 'CVT / 手动'], ['Drive', 'Front-wheel drive', '前驱'], ['Condition', 'Inspected', '已检测']],
    descEn: 'The MG ZS is a global best-seller from SAIC Motor, sold in over 80 countries. Compact, reliable and widely supported, it is a proven choice for export markets worldwide.',
    descZh: '名爵 ZS 是上汽集团的全球畅销车型，销往 80 多个国家。小巧可靠、服务网络完善，是出口市场的成熟之选。',
  },
  {
    id: 'used-geely-atlas', category: 'used', name: 'Geely Atlas Pro (Used)', nameZh: '吉利博越 Pro（二手）',
    year: '2021-2023', taglineEn: 'AWD family SUV · winter-ready', taglineZh: '四驱家用 SUV · 适应冬季',
    price: 18200, priceLocal: '≈ 1,630,000 RUB', image: img('cars/used/used-boyue.webp'), power: 'ice',
    specs: [['Mileage', '30,000–80,000 km', '3–8 万公里'], ['Engine', '1.5T / 177 hp', '1.5T / 177 马力'], ['Transmission', '7-speed DCT', '7 速双离合'], ['Drive', 'All-wheel drive', '四驱'], ['Condition', 'Inspected', '已检测']],
    descEn: 'The Geely Atlas Pro is a well-equipped mid-size SUV with turbo power and all-wheel drive, a consistent top-seller in Russia and a dependable family choice for rough or snowy roads.',
    descZh: '吉利博越 Pro 是配置丰富的中型 SUV，涡轮动力加四驱系统，在俄罗斯常年畅销，是复杂或雪地路况的可靠家用之选。',
  },
  {
    id: 'used-chery-tiggo8', category: 'used', name: 'Chery Tiggo 8 Pro (Used)', nameZh: '奇瑞瑞虎 8 Pro（二手）',
    year: '2022-2024', taglineEn: '7-seat flagship SUV · spacious', taglineZh: '七座旗舰 SUV · 大空间',
    price: 21500, priceLocal: '≈ 1,930,000 RUB', image: img('cars/used/used-tiggo8.webp'), power: 'ice',
    specs: [['Mileage', '20,000–60,000 km', '2–6 万公里'], ['Engine', '1.6T / 197 hp', '1.6T / 197 马力'], ['Transmission', '7-speed DCT', '7 速双离合'], ['Seats', '7 seats', '7 座'], ['Condition', 'Inspected', '已检测']],
    descEn: 'The Chery Tiggo 8 Pro is a large 7-seat SUV with a premium interior and strong turbo engine. Ideal for large families and buyers who need space and versatility.',
    descZh: '奇瑞瑞虎 8 Pro 是大型七座 SUV，内饰高级、涡轮动力强劲，适合大家庭和需要大空间多功能车的买家。',
  },
  {
    id: 'used-changan-unis', category: 'used', name: 'Changan UNI-S (Used)', nameZh: '长安 UNI-S（二手）',
    year: '2022-2024', taglineEn: 'Sporty coupe SUV · design-led', taglineZh: '运动轿跑 SUV · 设计出众',
    price: 16900, priceLocal: '≈ 1,520,000 RUB', image: img('cars/used/used-unis.webp'), power: 'ice',
    specs: [['Mileage', '20,000–60,000 km', '2–6 万公里'], ['Engine', '1.5T / 188 hp', '1.5T / 188 马力'], ['Transmission', '7-speed DCT', '7 速双离合'], ['Drive', 'Front-wheel drive', '前驱'], ['Condition', 'Inspected', '已检测']],
    descEn: 'The Changan UNI-S is a bold, design-led coupe SUV with a distinctive futuristic grille and strong 1.5T performance. A popular choice among younger buyers in export markets.',
    descZh: '长安 UNI-S 是设计大胆的轿跑 SUV，独特的科幻前脸和强劲的 1.5T 动力，深受出口市场年轻买家欢迎。',
  },

  // ========== 新车 · 燃油 SUV（5 款）==========
  {
    id: 'new-jolion', category: 'new', name: 'HAVAL Jolion', nameZh: '哈弗初恋 / Jolion',
    year: '2025-2026', taglineEn: 'Russia\'s #1 selling Chinese car', taglineZh: '俄罗斯销量第一的中国车',
    price: 23900, priceLocal: '≈ 1,799,000–2,899,000 RUB', image: img('cars/new/new-jolion.webp'), hot: true, power: 'ice',
    specs: [['Engine', '1.5T / 143 hp', '1.5T / 143 马力'], ['Transmission', '7-speed DCT / Manual', '7 速双离合 / 手动'], ['Drive', 'Front / All-wheel drive', '前驱 / 四驱'], ['Type', 'Compact SUV', '紧凑型 SUV'], ['Warranty', 'Official factory warranty', '官方整车质保']],
    descEn: 'HAVAL Jolion has been Russia\'s best-selling Chinese car for three consecutive years (65,792 units in 2025). The AWD version is specifically tuned for icy conditions. Price in Russia: 1.799–2.899 million RUB.',
    descZh: '哈弗 Jolion 连续三年成为俄罗斯销量第一的中国车（2025 年 65,792 辆）。四驱版针对冰雪路况做了专项调校。俄罗斯售价 179.9–289.9 万卢布。',
  },
  {
    id: 'new-tiggo7', category: 'new', name: 'Chery Tiggo 7 Pro Max', nameZh: '奇瑞 Tiggo 7 Pro Max',
    year: '2025-2026', taglineEn: 'Top 5 SUV · feature-rich', taglineZh: '前五热销 SUV · 配置丰富',
    price: 28500, priceLocal: '≈ 2,610,000–2,765,000 RUB', image: img('cars/new/new-tiggo7.webp'), power: 'ice',
    specs: [['Engine', '1.6T / 150 hp', '1.6T / 150 马力'], ['Transmission', '7-speed DCT', '7 速双离合'], ['Drive', 'Front-wheel drive', '前驱'], ['Type', 'Compact SUV', '紧凑型 SUV'], ['Warranty', 'Official factory warranty', '官方整车质保']],
    descEn: 'The Chery Tiggo 7 Pro Max is a consistent top-5 seller in Russia (35,720 units in 2025), priced 2.61–2.765 million RUB. Known for its generous equipment list and competitive pricing.',
    descZh: '奇瑞 Tiggo 7 Pro Max 常年位居俄罗斯销量前五（2025 年 35,720 辆），售价 261–276.5 万卢布。以配置丰富、价格竞争力强著称。',
  },
  {
    id: 'new-monjaro', category: 'new', name: 'Geely Monjaro (Xingyue L)', nameZh: '吉利星越 L / Monjaro',
    year: '2025-2026', taglineEn: 'Flagship large SUV · top 4 in Russia', taglineZh: '旗舰大型 SUV · 俄罗斯前四',
    price: 61800, priceLocal: '≈ 4,549,000–5,052,000 RUB', image: img('cars/new/new-monjaro.webp'), hot: true, power: 'ice',
    specs: [['Engine', '2.0T / 238 hp', '2.0T / 238 马力'], ['Transmission', '8-speed Automatic', '8 速自动'], ['Drive', 'All-wheel drive', '四驱'], ['Type', 'Large SUV', '大型 SUV'], ['Warranty', 'Official factory warranty', '官方整车质保']],
    descEn: 'The Geely Monjaro (Xingyue L) is the largest and highest-positioned Chinese SUV in Russia\'s top sellers (36,036 units in 2025), priced 4.549–5.052 million RUB. Praised for build quality and refinement.',
    descZh: '吉利星越 L（Monjaro）是俄罗斯畅销榜中尺寸最大、定位最高的中国 SUV（2025 年 36,036 辆），售价 454.9–505.2 万卢布，以品质和行驶质感著称。',
  },
  {
    id: 'new-h6-phev', category: 'new', name: 'HAVAL H6 PHEV', nameZh: '哈弗 H6 插电混动',
    year: '2025-2026', taglineEn: 'World\'s best-selling SUV · plug-in hybrid', taglineZh: '全球畅销 SUV · 插电混动',
    price: 29800, priceLocal: '≈ 2,680,000 RUB', image: img('cars/new/new-h6.webp'), power: 'phev',
    specs: [['Powertrain', '1.5T PHEV / 243 hp', '1.5T 插混 / 243 马力'], ['Range', '1,000+ km combined', '综合续航 1000+ km'], ['Transmission', '2-speed DHT', '2 挡 DHT'], ['Drive', 'Front-wheel drive', '前驱'], ['Warranty', 'Official factory warranty', '官方整车质保']],
    descEn: 'The HAVAL H6 PHEV combines the world\'s best-selling SUV nameplate with a plug-in hybrid powertrain, offering excellent fuel economy, long range and strong performance for export markets.',
    descZh: '哈弗 H6 插电混动版将全球畅销 SUV 与插混动力结合，油耗低、续航长、动力强劲，非常适合出口市场。',
  },
  {
    id: 'new-cs75plus', category: 'new', name: 'Changan CS75 Plus', nameZh: '长安 CS75 PLUS',
    year: '2025-2026', taglineEn: 'China best-seller · smart SUV', taglineZh: '中国畅销车 · 智能 SUV',
    price: 31200, priceLocal: '≈ 2,800,000 RUB', image: img('cars/new/new-cs75.webp'), power: 'ice',
    specs: [['Engine', '2.0T / 233 hp', '2.0T / 233 马力'], ['Transmission', '8-speed Automatic', '8 速自动'], ['Drive', 'Front-wheel drive', '前驱'], ['Type', 'Compact SUV', '紧凑型 SUV'], ['Warranty', 'Official factory warranty', '官方整车质保']],
    descEn: 'The Changan CS75 Plus is one of China\'s best-selling SUVs, combining bold styling, a powerful 2.0T engine and advanced intelligent features. A strong competitor in the global SUV segment.',
    descZh: '长安 CS75 PLUS 是中国最畅销的 SUV 之一，造型大胆、2.0T 动力强劲、智能配置先进，是全球 SUV 市场的有力竞争者。',
  },

  // ========== 新车 · 新能源纯电（3 款）==========
  {
    id: 'new-atto3', category: 'new', name: 'BYD ATTO 3 (Yuan Plus)', nameZh: '比亚迪元 PLUS / ATTO 3',
    year: '2025-2026', taglineEn: 'BYD\'s global EV best-seller', taglineZh: '比亚迪全球畅销电动车',
    price: 30500, priceLocal: '≈ 2,740,000 RUB', image: img('cars/new/new-atto3.webp'), hot: true, power: 'ev',
    specs: [['Battery', '60.5 kWh Blade (LFP)', '60.5 kWh 刀片电池'], ['Range', '420 km WLTP', '420 km WLTP'], ['Power', '150 kW / 204 hp', '150 kW / 204 马力'], ['Drive', 'Front-wheel drive', '前驱'], ['Warranty', '8-year battery warranty', '电池 8 年质保']],
    descEn: 'The BYD ATTO 3 (Yuan Plus in China) is BYD\'s flagship global EV, sold in Europe, Australia, Southeast Asia and the Americas. Powered by BYD\'s safe Blade LFP battery, it combines range, safety and value. Starting at around €38,000 in Europe.',
    descZh: '比亚迪元 PLUS（海外名 ATTO 3）是比亚迪的全球化电动车，销往欧洲、澳洲、东南亚和美洲。搭载安全的刀片电池，兼顾续航、安全与价值。欧洲起售价约 3.8 万欧元。',
  },
  {
    id: 'new-dolphin', category: 'new', name: 'BYD Dolphin', nameZh: '比亚迪海豚',
    year: '2025-2026', taglineEn: 'Compact electric city car · global hit', taglineZh: '紧凑电动车 · 全球热销',
    price: 24800, priceLocal: '≈ 2,230,000 RUB', image: img('cars/new/new-dolphin.webp'), power: 'ev',
    specs: [['Battery', '44.9 kWh Blade (LFP)', '44.9 kWh 刀片电池'], ['Range', '340 km WLTP', '340 km WLTP'], ['Power', '130 kW / 174 hp', '130 kW / 174 马力'], ['Drive', 'Front-wheel drive', '前驱'], ['Warranty', '8-year battery warranty', '电池 8 年质保']],
    descEn: 'The BYD Dolphin is a compact electric hatchback that has become a global best-seller, with over 1 million units delivered. UK starting price around £25,490. Ideal for city commuting and emerging EV markets.',
    descZh: '比亚迪海豚是紧凑电动两厢车，全球销量已突破 100 万辆，英国起售价约 25,490 英镑。城市通勤和新兴电动车市场的理想之选。',
  },
  {
    id: 'new-han-ev', category: 'new', name: 'BYD Han EV', nameZh: '比亚迪汉 EV',
    year: '2025-2026', taglineEn: 'Premium electric sedan · flagship', taglineZh: '豪华电动轿车 · 旗舰',
    price: 45800, priceLocal: '≈ 4,120,000 RUB', image: img('cars/new/new-han.webp'), power: 'ev',
    specs: [['Battery', '85.4 kWh Blade (LFP)', '85.4 kWh 刀片电池'], ['Range', '600+ km CLTC', '600+ km CLTC'], ['Power', '180 kW / 241 hp', '180 kW / 241 马力'], ['Drive', 'Front-wheel drive', '前驱'], ['Warranty', '8-year battery warranty', '电池 8 年质保']],
    descEn: 'The BYD Han EV is a premium flagship electric sedan with a sleek design, long range and the safe Blade battery. In Europe it is priced €58,000–72,000, competing with premium brands while offering far more equipment.',
    descZh: '比亚迪汉 EV 是豪华旗舰电动轿车，设计流畅、续航长、搭载安全刀片电池。欧洲售价 5.8 万–7.2 万欧元，与豪华品牌竞争但配置远超。',
  },

  // ========== 新车 · 新能源旗舰（增程/插混，3 款）==========
  {
    id: 'new-l9', category: 'new', name: 'Li Auto L9', nameZh: '理想 L9',
    year: '2026', taglineEn: 'Range-extended flagship SUV · Livis trim', taglineZh: '增程旗舰 SUV · Livis 顶配',
    price: 68000, priceLocal: '≈ 6,100,000 RUB', image: img('cars/new/new-l9.webp'), hot: true, power: 'phev',
    specs: [['Powertrain', 'Range-extended electric', '增程式电动'], ['Range', '1,300+ km combined', '综合续航 1300+ km'], ['Power', '330 kW / 443 hp', '330 kW / 443 马力'], ['Seats', '6 seats', '6 座'], ['Trim', 'Ultra / Livis available', 'Ultra / Livis 可选']],
    descEn: 'The Li Auto L9 is China\'s flagship range-extended family SUV, with a 1,300+ km combined range, six seats and the top Livis trim featuring advanced embodied-intelligence ADAS. China price ¥459,800–509,800. Li Auto is expanding into the Middle East.',
    descZh: '理想 L9 是中国的旗舰增程式家庭 SUV，综合续航超 1300 公里、六座布局，Livis 顶配搭载先进的具身智能辅助驾驶。国内售价 45.98–50.98 万元。理想汽车正在拓展中东市场。',
  },
  {
    id: 'new-l6', category: 'new', name: 'Li Auto L6', nameZh: '理想 L6',
    year: '2026', taglineEn: 'AWD range-extended SUV · best value', taglineZh: '四驱增程 SUV · 高价值',
    price: 35800, priceLocal: '≈ 3,220,000 RUB', image: img('cars/new/new-l6.webp'), power: 'phev',
    specs: [['Powertrain', 'Range-extended electric', '增程式电动'], ['Range', '1,100+ km combined', '综合续航 1100+ km'], ['Power', '300 kW / 402 hp', '300 kW / 402 马力'], ['Drive', 'All-wheel drive', '四驱'], ['Type', 'Mid-size SUV', '中型 SUV']],
    descEn: 'The Li Auto L6 is a best-selling all-wheel-drive range-extended SUV, offering premium comfort, long range and strong value at China price ¥249,800. One of the most in-demand new energy SUVs in China.',
    descZh: '理想 L6 是畅销的四驱增程 SUV，提供高级舒适感、长续航和高价值，国内售价 24.98 万元，是中国最热门的新能源 SUV 之一。',
  },
  {
    id: 'new-zeekr001', category: 'new', name: 'ZEEKR 001', nameZh: '极氪 001',
    year: '2025-2026', taglineEn: 'Premium electric shooting brake · global', taglineZh: '豪华电动猎装车 · 全球化',
    price: 52000, priceLocal: '≈ 4,680,000 RUB', image: img('cars/new/new-zeekr.webp'), hot: true, power: 'ev',
    specs: [['Battery', '100 kWh', '100 kWh'], ['Range', '750 km CLTC', '750 km CLTC'], ['Power', '580 kW / 778 hp', '580 kW / 778 马力'], ['Charge', '800V fast charge', '800V 快充'], ['Type', 'Electric shooting brake', '电动猎装车']],
    descEn: 'The ZEEKR 001 is a premium electric shooting brake and one of the most globally successful Chinese EV models. ZEEKR has entered 50+ countries across five continents, with the flagship 9X setting new export price records.',
    descZh: '极氪 001 是豪华电动猎装车，也是全球化最成功的中国电动车之一。极氪已进入五大洲 50 多个国家，旗舰 9X 更刷新了中国车出口价格纪录。',
  },

  // ========== 商用车（中国品牌，4 款）==========
  {
    id: 'com-sitrak', category: 'commercial', name: 'SINOTRUK SITRAK C9H', nameZh: '中国重汽汕德卡 C9H',
    year: '2021-2025', taglineEn: '#1 tractor model in Russia · premium', taglineZh: '俄罗斯牵引车冠军 · 高端',
    price: 52000, priceLocal: '≈ 4,700,000 RUB', image: img('cars/commercial/com-sitrak.webp'), hot: true, power: 'ice',
    specs: [['Drive', '6×4 tractor', '6×4 牵引车'], ['Engine', 'Diesel / 540 hp', '柴油 / 540 马力'], ['Transmission', 'Automatic', '自动挡'], ['Type', 'Semi-trailer tractor', '半挂牵引车'], ['Condition', 'Inspected', '已检测']],
    descEn: 'The SINOTRUK SITRAK C9H is a premium heavy tractor built on MAN technology and a best-seller in Russia. It offers modern comfort, strong reliability and excellent value for long-haul transport.',
    descZh: '中国重汽汕德卡 C9H 是基于曼恩技术打造的高端重卡牵引车，在俄罗斯畅销，为长途运输提供现代舒适性和可靠品质。',
  },
  {
    id: 'com-shacman', category: 'commercial', name: 'Shacman F3000', nameZh: '陕汽德龙 F3000',
    year: '2020-2024', taglineEn: 'Top-5 used truck brand in Russia', taglineZh: '俄罗斯二手卡车前五品牌',
    price: 41500, priceLocal: '≈ 3,730,000 RUB', image: img('cars/commercial/com-shacman.webp'), power: 'ice',
    specs: [['Drive', '6×4 tractor', '6×4 牵引车'], ['Engine', 'Diesel / 430 hp', '柴油 / 430 马力'], ['Transmission', 'Manual', '手动挡'], ['Type', 'Dump / tractor', '自卸 / 牵引车'], ['Condition', 'Inspected', '已检测']],
    descEn: 'Shacman is among the top-5 used truck brands in Russia (10,000 units in 2025). The F3000 offers robust performance and competitive pricing for heavy freight and construction operations.',
    descZh: '陕汽是俄罗斯二手卡车前五品牌（2025 年 1 万辆）。F3000 提供强劲性能和竞争力价格，适合重型货运和工程作业。',
  },
  {
    id: 'com-foton', category: 'commercial', name: 'FOTON Auman GTL', nameZh: '福田欧曼 GTL',
    year: '2020-2024', taglineEn: 'Reliable heavy truck · global export', taglineZh: '可靠重卡 · 全球出口',
    price: 44000, priceLocal: '≈ 3,950,000 RUB', image: img('cars/commercial/com-foton.webp'), power: 'ice',
    specs: [['Drive', '6×4 tractor', '6×4 牵引车'], ['Engine', 'Diesel / 430 hp', '柴油 / 430 马力'], ['Type', 'Semi-trailer tractor', '半挂牵引车'], ['Cab', 'GTL high-roof sleeper', 'GTL 高顶驾驶室'], ['Condition', 'Inspected', '已检测']],
    descEn: 'The FOTON Auman GTL is a reliable heavy-duty tractor from one of China\'s largest commercial vehicle makers, exported worldwide with a spacious sleeper cab and competitive operating cost.',
    descZh: '福田欧曼 GTL 是中国最大商用车制造商之一的可靠重型牵引车，出口全球，配备宽敞的卧铺驾驶室和竞争力的运营成本。',
  },
  {
    id: 'com-howo', category: 'commercial', name: 'SINOTRUK HOWO 371', nameZh: '中国重汽豪沃 371',
    year: '2019-2023', taglineEn: 'Africa/Asia workhorse · low cost', taglineZh: '非亚市场主力 · 低成本',
    price: 38000, priceLocal: '≈ 3,420,000 RUB', image: img('cars/commercial/com-howo.webp'), power: 'ice',
    specs: [['Drive', '6×4 / 8×4', '6×4 / 8×4'], ['Engine', 'Diesel / 371 hp', '柴油 / 371 马力'], ['Type', 'Dump / tractor / cargo', '自卸 / 牵引 / 载货'], ['Feature', 'Simple, easy to repair', '结构简单 · 易维修'], ['Condition', 'Inspected', '已检测']],
    descEn: 'The SINOTRUK HOWO 371 is one of China\'s most exported heavy trucks, a proven workhorse across Africa, Asia and the Middle East, valued for its simplicity, durability and low maintenance cost.',
    descZh: '中国重汽豪沃 371 是中国出口量最大的重卡之一，在非洲、亚洲和中东久经考验，以结构简单、耐用、维护成本低著称。',
  },

  // ========== 摩托车（中国品牌，3 款）==========
  {
    id: 'moto-qj', category: 'motorcycle', name: 'QJMotor SRK 600', nameZh: '钱江 QJMotor SRK 600',
    year: '2023-2026', taglineEn: 'Chinese sportbike · great value', taglineZh: '中国跑车 · 高性价比',
    price: 6200, priceLocal: '≈ 555,000 RUB', image: img('cars/motorcycle/moto-qj.webp'), power: 'ice',
    specs: [['Engine', '600cc inline-4 / 60 hp', '600cc 四缸 / 60 马力'], ['Transmission', '6-speed', '6 速'], ['Type', 'Sportbike', '跑车'], ['Brakes', 'Disc ABS', '盘式 ABS'], ['Condition', 'New / inspected', '新车 / 已检测']],
    descEn: 'The QJMotor SRK 600 is a modern inline-four sportbike from Qianjiang (Geely-owned), offering sharp styling and strong performance at a highly competitive price for export markets.',
    descZh: '钱江 QJMotor SRK 600 是吉利旗下钱江摩托的现代四缸跑车，造型锐利、动力强劲，出口价格极具竞争力。',
  },
  {
    id: 'moto-voge', category: 'motorcycle', name: 'VOGE DS900X', nameZh: '无极 Voge DS900X',
    year: '2024-2026', taglineEn: 'Adventure tourer · premium Chinese', taglineZh: '探险旅行车 · 中国高端',
    price: 8400, priceLocal: '≈ 755,000 RUB', image: img('cars/motorcycle/moto-voge.webp'), hot: true, power: 'ice',
    specs: [['Engine', '895cc twin / 95 hp', '895cc 双缸 / 95 马力'], ['Transmission', '6-speed', '6 速'], ['Type', 'Adventure touring', '探险旅行车'], ['Brakes', 'Disc ABS', '盘式 ABS'], ['Condition', 'New / inspected', '新车 / 已检测']],
    descEn: 'The VOGE DS900X is a premium adventure-touring motorcycle from Loncin\'s VOGE brand, one of China\'s fastest-growing motorcycle exports, offering long-distance comfort and modern electronics.',
    descZh: '无极 VOGE DS900X 是隆鑫无极品牌的高端探险旅行摩托车，是中国增长最快的摩托车出口品牌之一，提供长途舒适性和现代电子配置。',
  },
  {
    id: 'moto-loncin', category: 'motorcycle', name: 'Loncin Brivido 300R', nameZh: '隆鑫 Brivido 300R',
    year: '2023-2026', taglineEn: 'Entry-level sportbike · affordable', taglineZh: '入门跑车 · 亲民价格',
    price: 3800, priceLocal: '≈ 340,000 RUB', image: img('cars/motorcycle/moto-loncin.webp'), power: 'ice',
    specs: [['Engine', '300cc single / 30 hp', '300cc 单缸 / 30 马力'], ['Transmission', '6-speed', '6 速'], ['Type', 'Sportbike', '跑车'], ['Brakes', 'Disc ABS', '盘式 ABS'], ['Condition', 'New / inspected', '新车 / 已检测']],
    descEn: 'The Loncin Brivido 300R is an affordable entry-level sportbike from one of China\'s largest motorcycle manufacturers, ideal for new riders and export markets seeking low-cost quality.',
    descZh: '隆鑫 Brivido 300R 是中国最大摩托车制造商之一的亲民入门跑车，适合新骑手和追求低成本高品质的出口市场。',
  },

  // ========== 常用配件（4 款，通用真图）==========
  {
    id: 'parts-brake-pads', category: 'parts', name: 'Ceramic Brake Pads Set', nameZh: '陶瓷刹车片套装',
    year: 'Universal', taglineEn: 'High-demand spare part · low noise', taglineZh: '高热销配件 · 低噪音',
    price: 18, priceLocal: '≈ 1,600 RUB / set', image: img('parts/parts-brake.webp'), power: 'ice',
    specs: [['Type', 'Ceramic brake pads', '陶瓷刹车片'], ['Fitment', 'Multiple models', '适配多车型'], ['Feature', 'Low noise, low dust', '低噪音 · 低粉尘'], ['MOQ', '50 sets', '起订量 50 套'], ['Certification', 'ECE R90 optional', '可选 ECE R90 认证']],
    descEn: 'Brake systems are one of China\'s top exported auto-part categories (US$8.1 billion in 2025). Our ceramic brake pads offer quiet operation, low dust and reliable stopping power for a wide range of passenger cars.',
    descZh: '制动系统是中国出口额最高的汽配品类之一（2025 年 81 亿美元）。陶瓷刹车片噪音低、粉尘少、制动可靠，适配多种乘用车型。',
  },
  {
    id: 'parts-oil-filter', category: 'parts', name: 'Oil Filter (OEM Quality)', nameZh: '机油滤清器（原厂品质）',
    year: 'Universal', taglineEn: 'Fast-moving consumable · bulk supply', taglineZh: '快消配件 · 批量供应',
    price: 6, priceLocal: '≈ 550 RUB / pc', image: img('parts/parts-oil.webp'), power: 'ice',
    specs: [['Type', 'Spin-on oil filter', '旋装式机油滤清器'], ['Fitment', 'Toyota / Hyundai / Kia / Chery', '适配丰田/现代/起亚/奇瑞'], ['Quality', 'OEM-equivalent', '原厂同级'], ['MOQ', '200 pcs', '起订量 200 个'], ['Certification', 'ISO 9001', 'ISO 9001']],
    descEn: 'Oil filters are high-frequency replacement parts with steady demand across Russia and emerging markets. We supply OEM-equivalent filters with consistent quality and flexible MOQ for distributors.',
    descZh: '机油滤清器是高频更换件，在俄罗斯和新兴市场需求稳定。我们供应原厂同级滤清器，质量稳定、起订量灵活，适合经销商。',
  },
  {
    id: 'parts-battery', category: 'parts', name: 'Automotive Battery 60Ah', nameZh: '汽车蓄电池 60Ah',
    year: 'Universal', taglineEn: 'Cold-weather performance · high demand', taglineZh: '耐寒性能 · 需求旺盛',
    price: 58, priceLocal: '≈ 5,200 RUB / pc', image: img('parts/parts-battery.webp'), power: 'ice',
    specs: [['Capacity', '60Ah / 540A CCA', '60Ah / 540A 冷启动'], ['Type', 'Lead-acid maintenance-free', '免维护铅酸'], ['Feature', 'Cold-weather starting', '低温启动'], ['MOQ', '100 pcs', '起订量 100 个'], ['Certification', 'CE / ISO', 'CE / ISO']],
    descEn: 'Batteries with strong cold-cranking performance are essential in harsh winters. Our maintenance-free batteries deliver reliable starting power and long service life in extreme temperatures.',
    descZh: '强冷启动性能蓄电池在严酷冬季必不可少。免维护设计，在极端温度下提供可靠启动电力和长寿命。',
  },
  {
    id: 'parts-wheels', category: 'parts', name: 'Alloy Wheels 16-18"', nameZh: '铝合金轮毂 16-18 英寸',
    year: 'Universal', taglineEn: 'High export value · stylish', taglineZh: '高出口价值 · 时尚耐用',
    price: 72, priceLocal: '≈ 6,500 RUB / pc', image: img('parts/parts-wheel.webp'), power: 'ice',
    specs: [['Size', '16–18 inch', '16–18 英寸'], ['Material', 'Aluminum alloy', '铝合金'], ['Fitment', 'Multiple models', '适配多车型'], ['MOQ', '80 pcs', '起订量 80 个'], ['Certification', 'ISO / TUV optional', 'ISO / 可选 TUV']],
    descEn: 'Wheels are among China\'s top three exported auto-part categories (US$7.0 billion in 2025). Our alloy wheels combine lightweight construction, durability and modern design.',
    descZh: '车轮是中国出口额前三的汽配品类（2025 年 70 亿美元）。铝合金轮毂兼具轻量化、耐用性和现代设计。',
  },
]

export const categoryMeta: Record<Category, { en: string; zh: string; descEn: string; descZh: string }> = {
  used: { en: 'Used Cars', zh: '二手车', descEn: 'Inspected Chinese-brand vehicles with transparent condition reports', descZh: '严格检测的中国品牌车辆，提供透明车况报告' },
  new: { en: 'New Cars', zh: '新车', descEn: 'Factory-fresh vehicles — petrol, EV and hybrid from China\'s top brands', descZh: '原厂新车，涵盖中国顶级品牌的燃油、纯电与混动车型' },
  commercial: { en: 'Commercial Vehicles', zh: '商用车', descEn: 'Chinese-brand trucks and tractors for heavy-duty operations', descZh: '中国品牌卡车与牵引车，满足重型运输需求' },
  motorcycle: { en: 'Motorcycles', zh: '摩托车', descEn: 'Sportbikes and adventure tourers from leading Chinese brands', descZh: '中国领先品牌的跑车与探险旅行车' },
  parts: { en: 'Auto Parts', zh: '汽车配件', descEn: 'High-demand spare parts with flexible MOQ for distributors', descZh: '高热销配件，起订量灵活，适合经销商' },
}

/** 按分类取商品 */
export function productsByCategory(cat: Category): Product[] {
  return products.filter((p) => p.category === cat)
}

/** 根据 id 找商品 */
export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}
