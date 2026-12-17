/**
 * 商品数据：真实车型 + 参考报价。
 * 价格基于 2025-2026 俄罗斯市场公开成交价/新车指导价，叠加出口服务的合理利润后折算为美元参考价。
 * 重要：所有价格为「参考报价」，最终以实际车况、配置、汇率与物流方案询价为准（页面已标注免责声明）。
 */

export type Category = 'used' | 'new' | 'commercial' | 'motorcycle' | 'parts'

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
  /** 是否俄罗斯市场热销 */
  hot?: boolean
}

// 使用根绝对路径：站点部署在域名根，且商品详情页位于 /<lang>/product/<id>/ 深层目录，
// 相对路径会导致图片 404。同时便于 Node 生成脚本直接 import 本文件。
const img = (p: string) => `/images/${p}`

export const products: Product[] = [
  // ========== 二手车 TOP10（俄罗斯热销，参考均价来自 Avito Auto / Autostat 2026）==========
  {
    id: 'used-toyota-camry', category: 'used', name: 'Toyota Camry 2.5 AT', nameZh: '丰田凯美瑞 2.5L 自动',
    year: '2019-2021', taglineEn: 'Russia\'s #1 used car · reliable sedan', taglineZh: '俄罗斯二手车销量冠军 · 可靠轿车',
    price: 26800, priceLocal: '≈ 2,400,000 RUB', image: img('cars/used/used-01.webp'), hot: true,
    specs: [['Mileage', '60,000–110,000 km', '6–11 万公里'], ['Engine', '2.5L Petrol / 200 hp', '2.5L 汽油 / 200 马力'], ['Transmission', 'Automatic', '自动挡'], ['Drive', 'Front-wheel drive', '前驱'], ['Condition', 'Inspected, accident-free', '已检测 · 无事故']],
    descEn: 'The Toyota Camry is the most sought-after used car in Russia (Avito Auto 2026, average ~2.4 million RUB). Known for exceptional reliability, low maintenance cost and strong resale value. Each unit is professionally inspected with a transparent condition report before export.',
    descZh: '丰田凯美瑞是俄罗斯最抢手的二手车（Avito Auto 2026 数据，均价约 240 万卢布）。以极高的可靠性、低维护成本和保值率著称。每台车出口前均经过专业检测并出具透明车况报告。',
  },
  {
    id: 'used-hyundai-solaris', category: 'used', name: 'Hyundai Solaris 1.6 AT', nameZh: '现代 Solaris 1.6L 自动',
    year: '2017-2020', taglineEn: 'Top 3 bestseller · economical city car', taglineZh: '销量前三 · 经济型城市轿车',
    price: 13400, priceLocal: '≈ 1,200,000 RUB', image: img('cars/used/used-02.webp'), hot: true,
    specs: [['Mileage', '70,000–130,000 km', '7–13 万公里'], ['Engine', '1.6L Petrol / 123 hp', '1.6L 汽油 / 123 马力'], ['Transmission', 'Automatic / Manual', '自动 / 手动'], ['Drive', 'Front-wheel drive', '前驱'], ['Condition', 'Inspected, service history', '已检测 · 有保养记录']],
    descEn: 'The Hyundai Solaris consistently ranks in Russia\'s top 3 used cars thanks to its affordability, fuel economy and readily available spare parts. Ideal for first-time buyers and fleet use.',
    descZh: '现代 Solaris 凭借亲民价格、燃油经济性和充足的配件供应，常年位居俄罗斯二手车销量前三。适合首次购车者和车队使用。',
  },
  {
    id: 'used-kia-rio', category: 'used', name: 'Kia Rio 1.6 AT', nameZh: '起亚 Rio 1.6L 自动',
    year: '2017-2020', taglineEn: 'Top 3 bestseller · great value sedan', taglineZh: '销量前三 · 高性价比轿车',
    price: 12900, priceLocal: '≈ 1,150,000 RUB', image: img('cars/used/used-03.webp'), hot: true,
    specs: [['Mileage', '60,000–120,000 km', '6–12 万公里'], ['Engine', '1.6L Petrol / 123 hp', '1.6L 汽油 / 123 马力'], ['Transmission', 'Automatic / Manual', '自动 / 手动'], ['Drive', 'Front-wheel drive', '前驱'], ['Condition', 'Inspected, accident-free', '已检测 · 无事故']],
    descEn: 'The Kia Rio is a perennial favorite in Russia, prized for its low running costs, comfortable cabin and strong dealer network. A smart choice for urban and highway driving.',
    descZh: '起亚 Rio 常年稳居俄罗斯热销榜，以低使用成本、舒适座舱和完善的经销网络著称。城市与高速驾驶的明智之选。',
  },
  {
    id: 'used-lada-granta', category: 'used', name: 'LADA Granta 1.6', nameZh: '拉达 Granta 1.6',
    year: '2018-2021', taglineEn: 'Russia\'s best-selling budget car', taglineZh: '俄罗斯最畅销的经济型轿车',
    price: 7200, priceLocal: '≈ 650,000 RUB', image: img('cars/used/used-04.webp'), hot: true,
    specs: [['Mileage', '40,000–100,000 km', '4–10 万公里'], ['Engine', '1.6L Petrol / 90 hp', '1.6L 汽油 / 90 马力'], ['Transmission', 'Manual / Automatic', '手动 / 自动'], ['Drive', 'Front-wheel drive', '前驱'], ['Condition', 'Inspected', '已检测']],
    descEn: 'LADA Granta is the best-selling car in Russia (median ~510,000 RUB in 2026). Extremely affordable, simple to repair, with cheap parts — ideal for harsh climates and budget-conscious buyers.',
    descZh: '拉达 Granta 是俄罗斯销量冠军（2026 年中位价约 51 万卢布）。价格极低、维修简单、配件便宜，非常适合严酷气候和预算敏感买家。',
  },
  {
    id: 'used-lada-vesta', category: 'used', name: 'LADA Vesta 1.6', nameZh: '拉达 Vesta 1.6',
    year: '2018-2021', taglineEn: 'Modern Russian sedan · ~1M RUB', taglineZh: '现代俄系轿车 · 约 100 万卢布',
    price: 11200, priceLocal: '≈ 1,000,000 RUB', image: img('cars/used/used-05.webp'),
    specs: [['Mileage', '50,000–110,000 km', '5–11 万公里'], ['Engine', '1.6L Petrol / 106 hp', '1.6L 汽油 / 106 马力'], ['Transmission', 'Manual / Automatic', '手动 / 自动'], ['Drive', 'Front-wheel drive', '前驱'], ['Condition', 'Inspected', '已检测']],
    descEn: 'The LADA Vesta is one of Russia\'s most popular domestic sedans (~1 million RUB), offering a comfortable ride, modern design and excellent spare parts availability at a very accessible price.',
    descZh: '拉达 Vesta 是俄罗斯最受欢迎的本国轿车之一（约 100 万卢布），提供舒适驾乘、现代设计和极佳的配件可获得性，价格非常亲民。',
  },
  {
    id: 'used-toyota-rav4', category: 'used', name: 'Toyota RAV4 2.0 AT 4WD', nameZh: '丰田 RAV4 2.0L 四驱',
    year: '2019-2021', taglineEn: 'Best-selling SUV · 4WD for snow', taglineZh: '热销 SUV · 四驱适应雪地',
    price: 29800, priceLocal: '≈ 2,700,000 RUB', image: img('cars/used/used-06.webp'), hot: true,
    specs: [['Mileage', '50,000–100,000 km', '5–10 万公里'], ['Engine', '2.0L Petrol / 149 hp', '2.0L 汽油 / 149 马力'], ['Transmission', 'Automatic (CVT)', '自动（CVT）'], ['Drive', 'All-wheel drive', '四驱'], ['Condition', 'Inspected, accident-free', '已检测 · 无事故']],
    descEn: 'The Toyota RAV4 is one of the best-selling used SUVs in Russia, with demand up 32.8% in 2026. Its all-wheel-drive system and reliability make it perfectly suited to Russian winter roads.',
    descZh: '丰田 RAV4 是俄罗斯最畅销的二手 SUV 之一，2026 年需求上涨 32.8%。四驱系统与可靠性使其非常适合俄罗斯冬季路况。',
  },
  {
    id: 'used-kia-sportage', category: 'used', name: 'Kia Sportage 2.0 AT 4WD', nameZh: '起亚狮铂拓界 2.0L 四驱',
    year: '2017-2020', taglineEn: 'Popular crossover · winter-ready', taglineZh: '热门跨界车 · 适应冬季',
    price: 21500, priceLocal: '≈ 1,950,000 RUB', image: img('cars/used/used-07.webp'),
    specs: [['Mileage', '60,000–120,000 km', '6–12 万公里'], ['Engine', '2.0L Petrol / 150 hp', '2.0L 汽油 / 150 马力'], ['Transmission', 'Automatic', '自动挡'], ['Drive', 'All-wheel drive', '四驱'], ['Condition', 'Inspected', '已检测']],
    descEn: 'The Kia Sportage is among Russia\'s most in-demand crossovers, especially in 4WD configuration. Spacious, comfortable and well-equipped for Northern climates.',
    descZh: '起亚狮铂拓界是俄罗斯需求最旺盛的跨界车之一，四驱版本尤其受欢迎。空间宽敞、舒适，配置适合北方气候。',
  },
  {
    id: 'used-nissan-qashqai', category: 'used', name: 'Nissan Qashqai 2.0 CVT', nameZh: '日产逍客 2.0L CVT',
    year: '2018-2020', taglineEn: 'Demand up 33% · family crossover', taglineZh: '需求上涨 33% · 家用跨界车',
    price: 20300, priceLocal: '≈ 1,850,000 RUB', image: img('cars/used/used-08.webp'),
    specs: [['Mileage', '50,000–110,000 km', '5–11 万公里'], ['Engine', '2.0L Petrol / 144 hp', '2.0L 汽油 / 144 马力'], ['Transmission', 'CVT', '无级变速'], ['Drive', 'Front / All-wheel drive', '前驱 / 四驱'], ['Condition', 'Inspected', '已检测']],
    descEn: 'Nissan Qashqai demand in Russia rose 33% in 2026. A practical family crossover with a comfortable ride and good ground clearance for rough roads.',
    descZh: '日产逍客在俄罗斯 2026 年需求上涨 33%。实用的家用跨界车，驾乘舒适、离地间隙高，适合复杂路况。',
  },
  {
    id: 'used-mazda-cx5', category: 'used', name: 'Mazda CX-5 2.0 AT 4WD', nameZh: '马自达 CX-5 2.0L 四驱',
    year: '2018-2021', taglineEn: 'Demand up 25% · driving pleasure', taglineZh: '需求上涨 25% · 操控出色',
    price: 23400, priceLocal: '≈ 2,100,000 RUB', image: img('cars/used/used-09.webp'),
    specs: [['Mileage', '50,000–100,000 km', '5–10 万公里'], ['Engine', '2.0L Petrol / 150 hp', '2.0L 汽油 / 150 马力'], ['Transmission', 'Automatic', '自动挡'], ['Drive', 'All-wheel drive', '四驱'], ['Condition', 'Inspected, accident-free', '已检测 · 无事故']],
    descEn: 'Mazda CX-5 demand grew 25% in Russia. Combines engaging driving dynamics, premium interior and reliable all-wheel drive — a top choice among imported crossovers.',
    descZh: '马自达 CX-5 在俄罗斯需求上涨 25%。兼具出色操控、高级内饰和可靠四驱，是进口跨界车的首选之一。',
  },
  {
    id: 'used-bmw-5', category: 'used', name: 'BMW 5 Series 520i', nameZh: '宝马 5 系 520i',
    year: '2018-2020', taglineEn: 'Premium sedan · Moscow top 5', taglineZh: '豪华轿车 · 莫斯科前五热销',
    price: 33500, priceLocal: '≈ 3,000,000 RUB', image: img('cars/used/used-10.webp'),
    specs: [['Mileage', '60,000–120,000 km', '6–12 万公里'], ['Engine', '2.0L Turbo / 170 hp', '2.0T / 170 马力'], ['Transmission', 'Automatic', '自动挡'], ['Drive', 'Rear-wheel drive', '后驱'], ['Condition', 'Inspected, accident-free', '已检测 · 无事故']],
    descEn: 'The BMW 5 Series is a top-5 used car in Moscow, with demand for premium brands up 32% nationwide. Offers timeless design, driving dynamics and prestige at a fraction of new-car cost.',
    descZh: '宝马 5 系是莫斯科二手车前五热销车型，全俄豪华品牌需求上涨 32%。以经典设计、驾驶乐趣和品牌价值著称，价格远低于新车。',
  },

  // ========== 新车（中国品牌在俄 2025 销量 TOP）==========
  {
    id: 'new-haval-jolion', category: 'new', name: 'HAVAL Jolion', nameZh: '哈弗初恋 / Jolion',
    year: '2025-2026', taglineEn: 'Russia\'s #1 selling Chinese car', taglineZh: '俄罗斯销量第一的中国车',
    price: 23900, priceLocal: '≈ 1,799,000–2,899,000 RUB', image: img('cars/new/new-01.webp'), hot: true,
    specs: [['Engine', '1.5T / 143 hp', '1.5T / 143 马力'], ['Transmission', '7-speed DCT / Manual', '7 速双离合 / 手动'], ['Drive', 'Front / All-wheel drive', '前驱 / 四驱'], ['Type', 'Compact SUV', '紧凑型 SUV'], ['Warranty', 'Official factory warranty', '官方整车质保']],
    descEn: 'HAVAL Jolion has been Russia\'s best-selling Chinese car for three consecutive years (65,792 units in 2025). The AWD version is specifically tuned for icy conditions. Price in Russia: 1.799–2.899 million RUB.',
    descZh: '哈弗 Jolion 连续三年成为俄罗斯销量第一的中国车（2025 年 65,792 辆）。四驱版针对冰雪路况做了专项调校。俄罗斯售价 179.9–289.9 万卢布。',
  },
  {
    id: 'new-geely-monjaro', category: 'new', name: 'Geely Monjaro', nameZh: '吉利星越 L / Monjaro',
    year: '2025-2026', taglineEn: 'Flagship large SUV · top 4 in Russia', taglineZh: '旗舰大型 SUV · 俄罗斯前四',
    price: 61800, priceLocal: '≈ 4,549,000–5,052,000 RUB', image: img('cars/new/new-02.webp'), hot: true,
    specs: [['Engine', '2.0T / 238 hp', '2.0T / 238 马力'], ['Transmission', '8-speed Automatic', '8 速自动'], ['Drive', 'All-wheel drive', '四驱'], ['Type', 'Large SUV', '大型 SUV'], ['Warranty', 'Official factory warranty', '官方整车质保']],
    descEn: 'The Geely Monjaro is the largest and highest-positioned Chinese SUV in Russia\'s top sellers (36,036 units in 2025), priced 4.549–5.052 million RUB. Praised for build quality, features and refinement.',
    descZh: '吉利星越 L 是俄罗斯畅销榜中尺寸最大、定位最高的中国 SUV（2025 年 36,036 辆），售价 454.9–505.2 万卢布。以品质、配置和行驶质感著称。',
  },
  {
    id: 'new-chery-tiggo7', category: 'new', name: 'Chery Tiggo 7 Pro Max', nameZh: '奇瑞 Tiggo 7 Pro Max',
    year: '2025-2026', taglineEn: 'Top 5 SUV · feature-rich', taglineZh: '前五热销 SUV · 配置丰富',
    price: 35200, priceLocal: '≈ 2,610,000–2,765,000 RUB', image: img('cars/new/new-03.webp'),
    specs: [['Engine', '1.6T / 150 hp', '1.6T / 150 马力'], ['Transmission', '7-speed DCT', '7 速双离合'], ['Drive', 'Front-wheel drive', '前驱'], ['Type', 'Compact SUV', '紧凑型 SUV'], ['Warranty', 'Official factory warranty', '官方整车质保']],
    descEn: 'The Chery Tiggo 7 Pro Max is a consistent top-5 seller in Russia (35,720 units in 2025), priced 2.61–2.765 million RUB. Known for its generous equipment list and competitive pricing.',
    descZh: '奇瑞 Tiggo 7 Pro Max 常年位居俄罗斯销量前五（2025 年 35,720 辆），售价 261–276.5 万卢布。以配置丰富、价格竞争力强著称。',
  },
  {
    id: 'new-haval-h6', category: 'new', name: 'HAVAL H6', nameZh: '哈弗 H6',
    year: '2025-2026', taglineEn: 'Best-selling SUV worldwide', taglineZh: '全球畅销 SUV',
    price: 25600, priceLocal: '≈ 2,100,000–2,600,000 RUB', image: img('cars/new/new-04.webp'),
    specs: [['Engine', '1.5T / 169 hp', '1.5T / 169 马力'], ['Transmission', '7-speed DCT', '7 速双离合'], ['Drive', 'Front / All-wheel drive', '前驱 / 四驱'], ['Type', 'Compact SUV', '紧凑型 SUV'], ['Warranty', 'Official factory warranty', '官方整车质保']],
    descEn: 'The HAVAL H6 is one of the world\'s best-selling SUVs and a strong performer in Russia. Combines spaciousness, modern technology and excellent value for money.',
    descZh: '哈弗 H6 是全球最畅销的 SUV 之一，在俄罗斯市场表现强劲。兼具大空间、现代科技和极高的性价比。',
  },
  {
    id: 'new-changan-unis', category: 'new', name: 'Changan Uni-S (CS55 Plus)', nameZh: '长安 Uni-S（CS55 Plus）',
    year: '2025-2026', taglineEn: 'Sales up 380% · top 6', taglineZh: '销量上涨 380% · 前六',
    price: 39800, priceLocal: '≈ 2,939,900–3,209,000 RUB', image: img('cars/new/new-05.webp'),
    specs: [['Engine', '1.5T / 188 hp', '1.5T / 188 马力'], ['Transmission', '7-speed DCT', '7 速双离合'], ['Drive', 'Front-wheel drive', '前驱'], ['Type', 'Compact SUV', '紧凑型 SUV'], ['Warranty', 'Official factory warranty', '官方整车质保']],
    descEn: 'Changan Uni-S (formerly CS55 Plus) saw sales surge 380% in Russia in 2025, priced 2.94–3.21 million RUB. A balanced, well-equipped sports-style SUV.',
    descZh: '长安 Uni-S（原 CS55 Plus）2025 年在俄罗斯销量暴涨 380%，售价 294–321 万卢布。产品力均衡、配置丰富的运动风格 SUV。',
  },
  {
    id: 'new-geely-atlas', category: 'new', name: 'Geely Atlas Pro', nameZh: '吉利博越 Pro / Atlas Pro',
    year: '2025-2026', taglineEn: 'Russia top 10 · AWD family SUV', taglineZh: '俄罗斯前十 · 四驱家用 SUV',
    price: 34500, priceLocal: '≈ 2,700,000–3,100,000 RUB', image: img('cars/new/new-06.webp'),
    specs: [['Engine', '1.5T / 177 hp', '1.5T / 177 马力'], ['Transmission', '7-speed DCT', '7 速双离合'], ['Drive', 'All-wheel drive', '四驱'], ['Type', 'Mid-size SUV', '中型 SUV'], ['Warranty', 'Official factory warranty', '官方整车质保']],
    descEn: 'The Geely Atlas is a consistent top-10 seller in Russia. The Atlas Pro adds turbo power and all-wheel drive, making it a strong family choice for Russian roads.',
    descZh: '吉利 Atlas 常年位居俄罗斯销量前十。Atlas Pro 版增加涡轮动力与四驱系统，是适合俄罗斯路况的家用优选。',
  },

  // ========== 商用车 ==========
  {
    id: 'com-kamaz-43118', category: 'commercial', name: 'KAMAZ 43118 (6×6)', nameZh: '卡玛兹 43118 六驱卡车',
    year: '2020-2024', taglineEn: 'Russia\'s #1 truck · 6×6 all-terrain', taglineZh: '俄罗斯第一卡车 · 6×6 全地形',
    price: 46500, priceLocal: '≈ 4,200,000 RUB', image: img('cars/commercial/com-01.webp'), hot: true,
    specs: [['Drive', '6×6 all-wheel drive', '6×6 全驱'], ['Payload', '12 tonnes', '12 吨'], ['Engine', 'Diesel / 300 hp', '柴油 / 300 马力'], ['Type', 'Flatbed / cargo truck', '栏板式货车'], ['Condition', 'Inspected, service history', '已检测 · 有保养记录']],
    descEn: 'The KAMAZ 43118 is the best-selling truck model in Russia (4,336 units in 2025). Its 6×6 drivetrain and rugged construction make it ideal for construction, mining and remote-area logistics.',
    descZh: '卡玛兹 43118 是俄罗斯销量第一的卡车车型（2025 年 4,336 辆）。6×6 驱动和坚固结构非常适合建筑、采矿和偏远地区物流。',
  },
  {
    id: 'com-kamaz-65115', category: 'commercial', name: 'KAMAZ 65115 Dump Truck', nameZh: '卡玛兹 65115 自卸车',
    year: '2019-2023', taglineEn: 'Top-2 used truck in Russia', taglineZh: '俄罗斯二手卡车销量第二',
    price: 38200, priceLocal: '≈ 3,500,000 RUB', image: img('cars/commercial/com-02.webp'),
    specs: [['Drive', '6×4', '6×4'], ['Payload', '15 tonnes', '15 吨'], ['Engine', 'Diesel / 300 hp', '柴油 / 300 马力'], ['Type', 'Dump truck', '自卸车'], ['Condition', 'Inspected', '已检测']],
    descEn: 'The KAMAZ 65115 is one of Russia\'s most popular used trucks (7,700 units sold in 2025). A reliable workhorse for construction and bulk material transport.',
    descZh: '卡玛兹 65115 是俄罗斯最受欢迎的二手卡车之一（2025 年售出 7,700 辆）。建筑和大宗物料运输的可靠主力。',
  },
  {
    id: 'com-sitrak-c7h', category: 'commercial', name: 'SITRAK C7H Tractor', nameZh: '汕德卡 C7H 牵引车',
    year: '2020-2024', taglineEn: '#1 tractor model in Russia 2026', taglineZh: '2026 俄罗斯牵引车销量冠军',
    price: 52000, priceLocal: '≈ 4,700,000 RUB', image: img('cars/commercial/com-03.webp'), hot: true,
    specs: [['Drive', '6×4 tractor', '6×4 牵引车'], ['Engine', 'Diesel / 540 hp', '柴油 / 540 马力'], ['Transmission', 'Automatic', '自动挡'], ['Type', 'Semi-trailer tractor', '半挂牵引车'], ['Condition', 'Inspected, service history', '已检测 · 有保养记录']],
    descEn: 'The SITRAK C7H is the best-selling tractor model in Russia in 2026 (10% share). Built on Sinotruk technology, it offers modern comfort and strong reliability for long-haul transport.',
    descZh: '汕德卡 C7H 是 2026 年俄罗斯销量第一的牵引车车型（10% 份额）。基于中国重汽技术，为长途运输提供现代舒适性和可靠性。',
  },
  {
    id: 'com-shacman-h3000', category: 'commercial', name: 'Shacman H3000 Tractor', nameZh: '陕汽 H3000 牵引车',
    year: '2021-2024', taglineEn: 'Top-5 used truck brand in Russia', taglineZh: '俄罗斯二手卡车前五品牌',
    price: 41000, priceLocal: '≈ 3,700,000 RUB', image: img('cars/commercial/com-04.webp'),
    specs: [['Drive', '6×4 tractor', '6×4 牵引车'], ['Engine', 'Diesel / 430 hp', '柴油 / 430 马力'], ['Transmission', 'Manual', '手动挡'], ['Type', 'Semi-trailer tractor', '半挂牵引车'], ['Condition', 'Inspected', '已检测']],
    descEn: 'Shacman is among the top-5 used truck brands in Russia (10,000 units in 2025). The H3000 offers robust performance and competitive pricing for heavy freight operations.',
    descZh: '陕汽是俄罗斯二手卡车前五品牌（2025 年 1 万辆）。H3000 提供强劲性能和竞争力价格，适合重型货运。',
  },
  {
    id: 'com-volvo-fh', category: 'commercial', name: 'Volvo FH 500', nameZh: '沃尔沃 FH 500 牵引车',
    year: '2019-2022', taglineEn: '#1 used truck model · 8,300 sold', taglineZh: '二手卡车销量第一 · 8300 辆',
    price: 58000, priceLocal: '≈ 5,200,000 RUB', image: img('cars/commercial/com-05.webp'),
    specs: [['Drive', '6×4 tractor', '6×4 牵引车'], ['Engine', 'Diesel / 500 hp', '柴油 / 500 马力'], ['Transmission', 'Automatic', '自动挡'], ['Type', 'Semi-trailer tractor', '半挂牵引车'], ['Condition', 'Inspected, service history', '已检测 · 有保养记录']],
    descEn: 'The Volvo FH is the best-selling used truck model in Russia (8,300 units in 2025). Renowned for driver comfort, fuel efficiency and long service life in international transport.',
    descZh: '沃尔沃 FH 是俄罗斯销量第一的二手卡车车型（2025 年 8,300 辆）。以驾驶舒适性、燃油经济性和国际运输中的长寿命著称。',
  },

  // ========== 摩托车 ==========
  {
    id: 'moto-honda-cb650r', category: 'motorcycle', name: 'Honda CB650R', nameZh: '本田 CB650R',
    year: '2021-2025', taglineEn: 'Popular naked bike · reliable', taglineZh: '热门街车 · 可靠耐用',
    price: 9200, priceLocal: '≈ 820,000 RUB', image: img('cars/motorcycle/moto-01.webp'),
    specs: [['Engine', '649cc inline-4 / 95 hp', '649cc 四缸 / 95 马力'], ['Transmission', '6-speed', '6 速'], ['Type', 'Naked bike', '街车'], ['Brakes', 'Disc ABS', '盘式 ABS'], ['Condition', 'Inspected', '已检测']],
    descEn: 'The Honda CB650R combines a smooth inline-four engine, agile handling and modern styling. A favorite among riders worldwide, with excellent reliability and parts support.',
    descZh: '本田 CB650R 结合了平顺的四缸发动机、灵活操控和现代造型。全球骑手的热门选择，可靠性和配件支持极佳。',
  },
  {
    id: 'moto-yamaha-r3', category: 'motorcycle', name: 'Yamaha YZF-R3', nameZh: '雅马哈 YZF-R3',
    year: '2021-2025', taglineEn: 'Entry-level sportbike · lightweight', taglineZh: '入门跑车 · 轻量灵活',
    price: 5800, priceLocal: '≈ 520,000 RUB', image: img('cars/motorcycle/moto-02.webp'),
    specs: [['Engine', '321cc twin / 42 hp', '321cc 双缸 / 42 马力'], ['Transmission', '6-speed', '6 速'], ['Type', 'Sportbike', '跑车'], ['Brakes', 'Disc ABS', '盘式 ABS'], ['Condition', 'Inspected', '已检测']],
    descEn: 'The Yamaha YZF-R3 is a lightweight, beginner-friendly sportbike with sharp styling and responsive performance — ideal for new riders and city commuting.',
    descZh: '雅马哈 YZF-R3 是一款轻量、适合新手的跑车，造型锐利、响应灵敏，非常适合新骑手和城市通勤。',
  },
  {
    id: 'moto-bmw-gs', category: 'motorcycle', name: 'BMW R 1250 GS', nameZh: '宝马 R 1250 GS',
    year: '2020-2024', taglineEn: 'Premium adventure bike · touring', taglineZh: '豪华探险车 · 长途摩旅',
    price: 18800, priceLocal: '≈ 1,680,000 RUB', image: img('cars/motorcycle/moto-03.webp'),
    specs: [['Engine', '1254cc boxer / 136 hp', '1254cc 水平对置 / 136 马力'], ['Transmission', '6-speed', '6 速'], ['Type', 'Adventure touring', '探险旅行车'], ['Brakes', 'Disc ABS', '盘式 ABS'], ['Condition', 'Inspected, service history', '已检测 · 有保养记录']],
    descEn: 'The BMW R 1250 GS is the flagship adventure-touring motorcycle, famous for its boxer engine, long-distance comfort and off-road capability. A top choice for serious touring riders.',
    descZh: '宝马 R 1250 GS 是旗舰级探险旅行摩托车，以水平对置发动机、长途舒适性和越野能力闻名，是资深摩旅骑手的首选。',
  },
  {
    id: 'moto-kawasaki-ninja', category: 'motorcycle', name: 'Kawasaki Ninja 400', nameZh: '川崎 Ninja 400',
    year: '2021-2025', taglineEn: 'Best-selling sportbike · agile', taglineZh: '畅销跑车 · 灵活轻便',
    price: 6400, priceLocal: '≈ 570,000 RUB', image: img('cars/motorcycle/moto-04.webp'),
    specs: [['Engine', '399cc twin / 45 hp', '399cc 双缸 / 45 马力'], ['Transmission', '6-speed', '6 速'], ['Type', 'Sportbike', '跑车'], ['Brakes', 'Disc ABS', '盘式 ABS'], ['Condition', 'Inspected', '已检测']],
    descEn: 'The Kawasaki Ninja 400 is one of the best-selling sportbikes globally, offering Ninja styling, a punchy twin-cylinder engine and an approachable riding position.',
    descZh: '川崎 Ninja 400 是全球最畅销的跑车之一，兼具 Ninja 家族造型、强劲双缸发动机和友好的骑行姿势。',
  },

  // ========== 常用配件（俄罗斯汽配进口 2025 约 6 亿美元，基础关税 3-5%）==========
  {
    id: 'parts-brake-pads', category: 'parts', name: 'Ceramic Brake Pads Set', nameZh: '陶瓷刹车片套装',
    year: 'Universal', taglineEn: 'High-demand spare part · low noise', taglineZh: '高热销配件 · 低噪音',
    price: 18, priceLocal: '≈ 1,600 RUB / set', image: img('parts/parts-01.webp'),
    specs: [['Type', 'Ceramic brake pads', '陶瓷刹车片'], ['Fitment', 'Multiple models', '适配多车型'], ['Feature', 'Low noise, low dust', '低噪音 · 低粉尘'], ['MOQ', '50 sets', '起订量 50 套'], ['Certification', 'ECE R90 optional', '可选 ECE R90 认证']],
    descEn: 'Brake systems are one of China\'s top exported auto-part categories (US$8.1 billion in 2025). Our ceramic brake pads offer quiet operation, low dust and reliable stopping power, suitable for a wide range of passenger cars.',
    descZh: '制动系统是中国出口额最高的汽配品类之一（2025 年 81 亿美元）。陶瓷刹车片噪音低、粉尘少、制动可靠，适配多种乘用车型。',
  },
  {
    id: 'parts-oil-filter', category: 'parts', name: 'Oil Filter (OEM Quality)', nameZh: '机油滤清器（原厂品质）',
    year: 'Universal', taglineEn: 'Fast-moving consumable · bulk supply', taglineZh: '快消配件 · 批量供应',
    price: 6, priceLocal: '≈ 550 RUB / pc', image: img('parts/parts-02.webp'),
    specs: [['Type', 'Spin-on oil filter', '旋装式机油滤清器'], ['Fitment', 'Toyota / Hyundai / Kia / LADA', '适配丰田/现代/起亚/拉达'], ['Quality', 'OEM-equivalent', '原厂同级'], ['MOQ', '200 pcs', '起订量 200 个'], ['Certification', 'ISO 9001', 'ISO 9001']],
    descEn: 'Oil filters are high-frequency replacement parts with steady demand across Russia. We supply OEM-equivalent filters with consistent quality and flexible MOQ for distributors and repair shops.',
    descZh: '机油滤清器是高频更换件，在俄罗斯需求稳定。我们供应原厂同级滤清器，质量稳定、起订量灵活，适合经销商和维修厂。',
  },
  {
    id: 'parts-car-battery', category: 'parts', name: 'Automotive Battery 60Ah', nameZh: '汽车蓄电池 60Ah',
    year: 'Universal', taglineEn: 'Cold-weather performance · high demand', taglineZh: '耐寒性能 · 需求旺盛',
    price: 58, priceLocal: '≈ 5,200 RUB / pc', image: img('parts/parts-03.webp'),
    specs: [['Capacity', '60Ah / 540A CCA', '60Ah / 540A 冷启动'], ['Type', 'Lead-acid maintenance-free', '免维护铅酸'], ['Feature', 'Cold-weather starting', '低温启动'], ['MOQ', '100 pcs', '起订量 100 个'], ['Certification', 'CE / ISO', 'CE / ISO']],
    descEn: 'Batteries with strong cold-cranking performance are essential in Russia\'s harsh winters. Our maintenance-free batteries deliver reliable starting power and long service life in extreme temperatures.',
    descZh: '强冷启动性能蓄电池在俄罗斯严酷冬季必不可少。免维护设计，在极端温度下提供可靠启动电力和长寿命。',
  },
  {
    id: 'parts-alloy-wheels', category: 'parts', name: 'Alloy Wheels 16-18"', nameZh: '铝合金轮毂 16-18 英寸',
    year: 'Universal', taglineEn: 'High export value · stylish', taglineZh: '高出口价值 · 时尚耐用',
    price: 72, priceLocal: '≈ 6,500 RUB / pc', image: img('parts/parts-04.webp'),
    specs: [['Size', '16–18 inch', '16–18 英寸'], ['Material', 'Aluminum alloy', '铝合金'], ['Fitment', 'Multiple models', '适配多车型'], ['MOQ', '80 pcs', '起订量 80 个'], ['Certification', 'ISO / TUV optional', 'ISO / 可选 TUV']],
    descEn: 'Wheels are among China\'s top three exported auto-part categories (US$7.0 billion in 2025). Our alloy wheels combine lightweight construction, durability and modern design for passenger vehicles.',
    descZh: '车轮是中国出口额前三的汽配品类（2025 年 70 亿美元）。铝合金轮毂兼具轻量化、耐用性和现代设计，适用于乘用车。',
  },
]

export const categoryMeta: Record<Category, { en: string; zh: string; descEn: string; descZh: string }> = {
  used: { en: 'Used Cars', zh: '二手车', descEn: 'Inspected, accident-free vehicles with transparent condition reports', descZh: '严格检测、无事故车辆，提供透明车况报告' },
  new: { en: 'New Cars', zh: '新车', descEn: 'Factory-fresh vehicles with official warranty, top Chinese brands in Russia', descZh: '原厂新车，官方质保，俄罗斯热销中国品牌' },
  commercial: { en: 'Commercial Vehicles', zh: '商用车', descEn: 'Trucks, tractors and dump trucks for heavy-duty operations', descZh: '卡车、牵引车与自卸车，满足重型运输需求' },
  motorcycle: { en: 'Motorcycles', zh: '摩托车', descEn: 'Naked bikes, sportbikes and adventure tourers', descZh: '街车、跑车与探险旅行车' },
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
