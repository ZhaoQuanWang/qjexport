/** 9 种语言的完整界面文案。中文为基准，其余语言逐项对应。 */

export type Lang = 'zh' | 'en' | 'ru' | 'ar' | 'fr' | 'es' | 'pt' | 'it' | 'de'

export const languages: { code: Lang; label: string; native: string; rtl?: boolean }[] = [
  { code: 'zh', label: '中文', native: '简体中文' },
  { code: 'en', label: 'English', native: 'English' },
  { code: 'ru', label: 'Русский', native: 'Русский' },
  { code: 'ar', label: 'العربية', native: 'العربية', rtl: true },
  { code: 'fr', label: 'Français', native: 'Français' },
  { code: 'es', label: 'Español', native: 'Español' },
  { code: 'pt', label: 'Português', native: 'Português' },
  { code: 'it', label: 'Italiano', native: 'Italiano' },
  { code: 'de', label: 'Deutsch', native: 'Deutsch' },
]

export type Dict = {
  nav: { home: string; about: string; process: string; cars: string; parts: string; tools: string; news: string; contact: string }
  brand: { slogan: string; description: string }
  hero: { badge: string; title1: string; title2: string; subtitle: string; browse: string; quote: string; f1: string; f2: string; f3: string; stat: string; statLabel: string; cert: string }
  about: { eyebrow: string; title: string; p1: string; p2: string; s1: string; s2: string; s3: string; s4: string; exp: string; expLabel: string }
  process: { eyebrow: string; title: string; desc: string; steps: { title: string; desc: string }[] }
  cars: { eyebrow: string; title: string; desc: string; categories: string[]; catDesc: string[]; models: Record<string, string[]>; view: string; price: string }
  parts: { eyebrow: string; title: string; desc: string; items: { name: string; desc: string }[] }
  news: { eyebrow: string; title: string; desc: string; read: string; items: { title: string; summary: string }[] }
  contact: { eyebrow: string; title: string; desc: string; phone: string; email: string; address: string; socialTitle: string; socialDesc: string; socialLabel: string[] }
  qr: { title: string; desc: string; tip: string; back: string; scan: string }
  footer: { ctaTitle: string; ctaDesc: string; ctaBtn: string; quick: string; business: string; contact: string; rights: string }
}

const zh: Dict = {
  nav: { home: '首页', about: '公司简介', process: '购车流程', cars: '车辆展示', parts: '汽车配件', tools: '实用工具', news: '行业新闻', contact: '联系我们' },
  brand: { slogan: '中国好车，驶向世界', description: '专业汽车出口服务商，为全球客户提供新车、二手车、摩托车、商用车及配件的一站式采购与出口解决方案。' },
  hero: { badge: '中国汽车出口一站式服务', title1: '让每一辆车，', title2: '安全抵达世界任何角落', subtitle: '新车 · 二手车 · 摩托车 · 商用车 —— 一站式采购、检测、报关、物流服务', browse: '浏览车型', quote: '获取报价', f1: '专业车况检测', f2: '全球物流配送', f3: '50+ 出口市场', stat: '50+', statLabel: '覆盖国家与地区', cert: '专业检测 · 合规出口' },
  about: { eyebrow: 'About Us', title: '关于我们', p1: '我们深耕汽车出口领域多年，业务覆盖东南亚、中东、非洲、俄罗斯及中亚、南美等市场，为海外经销商、进口商及个人买家提供可靠的车辆与配件供应。', p2: '从车源筛选、专业检测、发票开具、货款支付，到口岸出境、国际物流与全套文件处理，我们打通每一个环节，让跨境购车简单、透明、可信赖。', s1: '覆盖国家与地区', s2: '累计出口车辆', s3: '行业经验', s4: '快速响应咨询', exp: '10年+', expLabel: '深耕汽车出口领域' },
  process: { eyebrow: 'How It Works', title: '购车出口流程', desc: '六步完成从选车到交付的全流程，每个环节公开透明，进度可查。', steps: [
    { title: '车辆检查', desc: '对车况、手续、配置进行专业检测，出具透明检测报告。' },
    { title: '开具发票', desc: '确认订单后开具正规商业发票，明确价格与交易条款。' },
    { title: '支付货款', desc: '支持安全便捷的国际支付方式，资金流程清晰可追溯。' },
    { title: '口岸出境', desc: '专业团队办理报关、商检等手续，高效完成口岸通关。' },
    { title: '物流运输', desc: '根据目的港安排海运或陆运全程跟踪，保障车辆安全抵达。' },
    { title: '文件处理', desc: '交付提单、原产地证等全套出口文件，协助完成清关上牌。' },
  ] },
  cars: { eyebrow: 'Our Vehicles', title: '车辆展示', desc: '覆盖新车、二手车、摩托车与商用车，满足不同市场的多样化需求。', categories: ['新车', '二手车', '摩托车', '商用车'], catDesc: ['原厂正品，品质保障，最新车型一站选购。', '严格车况检测，价格透明，高性价比之选。', '涵盖街车、跑车与越野车型，满足多样需求。', '卡车、客车与工程车辆，助力海外商业运营。'], models: { new: ['SUV 旗舰版', '新能源轿车', '豪华商务车', '紧凑型 SUV'], used: ['精品二手车 A', '精品二手车 B', '精品二手车 C', '精品二手车 D'], motorcycle: ['街车系列', '跑车系列', '越野系列'], commercial: ['轻型卡车', '重型牵引车', '客运巴士'] }, view: '查看详情', price: '配置与价格请联系我们' },
  parts: { eyebrow: 'Auto Parts', title: '汽车配件', desc: '原厂及优质副厂配件，覆盖主流车型，稳定供应、快速发运。', items: [ { name: '动力系统', desc: '发动机、变速箱及传动部件' }, { name: '底盘部件', desc: '悬挂、刹车、转向系统' }, { name: '车身附件', desc: '灯具、保险杠、内外饰' }, { name: '易损件', desc: '滤清器、轮胎、电池等' } ] },
  news: { eyebrow: 'News & Insights', title: '行业新闻', desc: '关注汽车出口政策、市场动态与行业趋势。', read: '阅读更多', items: [
    { title: '中国汽车出口持续升温，新能源车型占比稳步提升', summary: '最新行业数据显示，中国汽车出口规模继续保持增长，新能源与智能化车型在海外市场接受度不断提高。' },
    { title: '跨境购车指南：出口流程中的文件与注意事项', summary: '从商业发票到提单、原产地证，一文梳理汽车出口各环节所需文件，帮助买家提前做好准备。' },
    { title: '二手车出口新规解读：检测与合规要求更新', summary: '解读最新二手车出口政策，重点关注车辆检测标准、手续合规与目的国准入要求。' },
  ] },
  contact: { eyebrow: 'Contact Us', title: '联系我们', desc: '留下你的需求，我们将在 24 小时内回复，为你提供专属报价与方案。', phone: '联系电话 / WhatsApp', email: '电子邮箱', address: '办公地址', socialTitle: '通过社交软件联系我们', socialDesc: '选择你习惯的方式，随时发起咨询。', socialLabel: ['WhatsApp', '微信 WeChat', '邮箱 Email'] },
  qr: { title: '扫码获取专属报价', desc: '选择你习惯的社媒扫码添加，我们会在 24 小时内为你提供专属报价与出口方案。', tip: '点击二维码可放大查看', back: '返回全部', scan: '请用手机扫码添加' },
  footer: { ctaTitle: '准备好开启合作了吗？', ctaDesc: '告诉我们你的需求，24 小时内获取专属报价与出口方案。', ctaBtn: '立即获取报价', quick: '快速导航', business: '业务范围', contact: '联系我们', rights: '保留所有权利.' },
}

const en: Dict = {
  nav: { home: 'Home', about: 'About Us', process: 'Process', cars: 'Vehicles', parts: 'Auto Parts', tools: 'Tools', news: 'News', contact: 'Contact' },
  brand: { slogan: 'Chinese vehicles, reaching the world', description: 'A professional vehicle export partner providing one-stop sourcing and export solutions for new cars, used cars, motorcycles, commercial vehicles and spare parts worldwide.' },
  hero: { badge: 'One-Stop Vehicle Export Service from China', title1: 'Every vehicle,', title2: 'delivered safely anywhere in the world', subtitle: 'New cars · Used cars · Motorcycles · Commercial vehicles — sourcing, inspection, customs and logistics in one place', browse: 'Explore Vehicles', quote: 'Get a Quote', f1: 'Professional Inspection', f2: 'Global Logistics', f3: '50+ Export Markets', stat: '50+', statLabel: 'Countries & Regions', cert: 'Inspected · Compliant Export' },
  about: { eyebrow: 'About Us', title: 'About Us', p1: 'With years of experience in vehicle export, we serve Southeast Asia, the Middle East, Africa, Russia & Central Asia, South America and beyond, supplying reliable vehicles and parts to overseas dealers, importers and individual buyers.', p2: 'From sourcing and inspection to invoicing, payment, port clearance, international logistics and full documentation, we cover every step to make cross-border vehicle purchase simple, transparent and trustworthy.', s1: 'Countries & Regions', s2: 'Vehicles Exported', s3: 'Years of Experience', s4: 'Quick Response', exp: '10+', expLabel: 'Years in Vehicle Export' },
  process: { eyebrow: 'How It Works', title: 'Export Process', desc: 'Six steps from selection to delivery, with every stage open, transparent and trackable.', steps: [
    { title: 'Vehicle Inspection', desc: 'Professional checks on condition, documents and configuration, with a transparent report.' },
    { title: 'Invoice Issuance', desc: 'Official commercial invoice after order confirmation, with clear pricing and terms.' },
    { title: 'Payment', desc: 'Secure and convenient international payment methods with a clear, traceable process.' },
    { title: 'Port Clearance', desc: 'Our team handles customs declaration and inspection for efficient port clearance.' },
    { title: 'Logistics', desc: 'Sea or land transport arranged by destination port, tracked throughout for safe arrival.' },
    { title: 'Documentation', desc: 'Full export documents including bill of lading and certificate of origin, assisting customs and registration.' },
  ] },
  cars: { eyebrow: 'Our Vehicles', title: 'Vehicle Showcase', desc: 'New cars, used cars, motorcycles and commercial vehicles to meet diverse market needs.', categories: ['New Cars', 'Used Cars', 'Motorcycles', 'Commercial'], catDesc: ['Factory-direct quality with the latest models in one place.', 'Strict condition checks, transparent pricing and great value.', 'Street, sport and off-road models for diverse needs.', 'Trucks, buses and engineering vehicles for business operations.'], models: { new: ['SUV Flagship', 'Electric Sedan', 'Luxury MPV', 'Compact SUV'], used: ['Certified Used A', 'Certified Used B', 'Certified Used C', 'Certified Used D'], motorcycle: ['Street Series', 'Sport Series', 'Off-Road Series'], commercial: ['Light Truck', 'Heavy Tractor', 'Passenger Bus'] }, view: 'View Details', price: 'Contact us for specs and pricing' },
  parts: { eyebrow: 'Auto Parts', title: 'Auto Parts', desc: 'OEM and quality aftermarket parts covering mainstream models, with stable supply and fast shipping.', items: [ { name: 'Powertrain', desc: 'Engines, gearboxes and drivetrain parts' }, { name: 'Chassis', desc: 'Suspension, brakes and steering systems' }, { name: 'Body Parts', desc: 'Lights, bumpers and interior/exterior trim' }, { name: 'Wear Parts', desc: 'Filters, tires, batteries and more' } ] },
  news: { eyebrow: 'News & Insights', title: 'Industry News', desc: 'Updates on export policies, market trends and industry insights.', read: 'Read More', items: [
    { title: 'China Vehicle Export Keeps Growing, NEV Share Rises Steadily', summary: 'Latest industry data shows continued growth in China vehicle exports, with rising global acceptance of new energy and intelligent models.' },
    { title: 'Cross-Border Buying Guide: Documents and Key Considerations', summary: 'From commercial invoices to bills of lading and certificates of origin, a complete guide to export documents for buyers.' },
    { title: 'New Used-Car Export Rules: Inspection and Compliance Updates', summary: 'An overview of the latest used-car export policies, focusing on inspection standards, compliance and destination-market requirements.' },
  ] },
  contact: { eyebrow: 'Contact Us', title: 'Contact Us', desc: 'Leave your requirements and we will reply within 24 hours with a tailored quote and solution.', phone: 'Phone / WhatsApp', email: 'Email', address: 'Office Address', socialTitle: 'Reach Us on Social Apps', socialDesc: 'Choose the way you prefer and start a conversation anytime.', socialLabel: ['WhatsApp', 'WeChat', 'Email'] },
  qr: { title: 'Scan for a Tailored Quote', desc: 'Add us on your preferred app — we will send a tailored quote and export plan within 24 hours.', tip: 'Click any QR code to enlarge', back: 'All codes', scan: 'Scan with your phone to connect' },
  footer: { ctaTitle: 'Ready to Start Working Together?', ctaDesc: 'Tell us your needs and get a tailored quote and export plan within 24 hours.', ctaBtn: 'Get a Quote Now', quick: 'Quick Links', business: 'Business', contact: 'Contact', rights: 'All rights reserved.' },
}

const ru: Dict = {
  nav: { home: 'Главная', about: 'О нас', process: 'Процесс', cars: 'Автомобили', parts: 'Запчасти', tools: 'Инструменты', news: 'Новости', contact: 'Контакты' },
  brand: { slogan: 'Автомобили из Китая — по всему миру', description: 'Профессиональный партнёр по экспорту автомобилей: комплексные решения по закупке и отправке новых и подержанных авто, мотоциклов, коммерческого транспорта и запчастей.' },
  hero: { badge: 'Комплексный экспорт автомобилей из Китая', title1: 'Каждый автомобиль —', title2: 'безопасно в любой точке мира', subtitle: 'Новые и подержанные авто · Мотоциклы · Коммерческий транспорт — закупка, проверка, таможня и логистика в одном месте', browse: 'Смотреть автомобили', quote: 'Получить расчёт', f1: 'Профессиональная проверка', f2: 'Глобальная логистика', f3: '50+ рынков экспорта', stat: '50+', statLabel: 'Стран и регионов', cert: 'Проверка · Легальный экспорт' },
  about: { eyebrow: 'О нас', title: 'О компании', p1: 'Мы много лет работаем в сфере экспорта автомобилей и поставляем продукцию в Юго-Восточную Азию, на Ближний Восток, в Африку, Россию и Центральную Азию, Южную Америку, обеспечивая надёжные автомобили и запчасти дилерам, импортёрам и частным покупателям.', p2: 'От подбора и проверки автомобиля до выставления счёта, оплаты, прохождения таможни, международной логистики и полного пакета документов — мы ведём каждый этап, делая покупку простой, прозрачной и надёжной.', s1: 'Стран и регионов', s2: 'Экспортировано авто', s3: 'Лет опыта', s4: 'Быстрый ответ', exp: '10+', expLabel: 'Лет в экспорте авто' },
  process: { eyebrow: 'Как мы работаем', title: 'Процесс экспорта', desc: 'Шесть шагов от выбора до доставки: каждый этап прозрачен и отслеживаем.', steps: [
    { title: 'Проверка авто', desc: 'Профессиональная проверка состояния, документов и комплектации с прозрачным отчётом.' },
    { title: 'Выставление счёта', desc: 'Официальный коммерческий счёт после подтверждения заказа с чёткими условиями.' },
    { title: 'Оплата', desc: 'Безопасные международные платежи с прозрачной и отслеживаемой схемой.' },
    { title: 'Таможня', desc: 'Наша команда оформляет декларацию и инспекцию для быстрого прохождения порта.' },
    { title: 'Логистика', desc: 'Морская или сухопутная доставка по порту назначения с отслеживанием.' },
    { title: 'Документы', desc: 'Полный пакет: коносамент, сертификат происхождения, помощь в растаможке и регистрации.' },
  ] },
  cars: { eyebrow: 'Наш автопарк', title: 'Автомобили', desc: 'Новые и подержанные авто, мотоциклы и коммерческий транспорт для разных рынков.', categories: ['Новые', 'Подержанные', 'Мотоциклы', 'Коммерческие'], catDesc: ['Заводское качество и новейшие модели в одном месте.', 'Строгая проверка, прозрачные цены и отличная стоимость.', 'Дорожные, спортивные и внедорожные модели.', 'Грузовики, автобусы и спецтехника для бизнеса.'], models: { new: ['SUV Флагман', 'Электроседан', 'Люкс MPV', 'Компакт SUV'], used: ['Б/у A', 'Б/у B', 'Б/у C', 'Б/у D'], motorcycle: ['Дорожные', 'Спортивные', 'Внедорожные'], commercial: ['Лёгкий грузовик', 'Тягач', 'Пассажирский автобус'] }, view: 'Подробнее', price: 'Уточняйте характеристики и цену' },
  parts: { eyebrow: 'Запчасти', title: 'Автозапчасти', desc: 'Оригинальные и качественные запчасти для популярных моделей, стабильные поставки и быстрая отправка.', items: [ { name: 'Силовой агрегат', desc: 'Двигатели, коробки и трансмиссия' }, { name: 'Ходовая часть', desc: 'Подвеска, тормоза, рулевое управление' }, { name: 'Кузовные детали', desc: 'Фары, бамперы, отделка салона и кузова' }, { name: 'Расходники', desc: 'Фильтры, шины, аккумуляторы и др.' } ] },
  news: { eyebrow: 'Новости', title: 'Отраслевые новости', desc: 'Политика экспорта, рыночные тенденции и новости отрасли.', read: 'Читать далее', items: [
    { title: 'Экспорт автомобилей из Китая растёт, доля NEV увеличивается', summary: 'Последние данные показывают продолжение роста экспорта, доля электромобилей и интеллектуальных моделей на зарубежных рынках растёт.' },
    { title: 'Гид по покупке авто за рубежом: документы и нюансы', summary: 'От коммерческого счёта до коносамента и сертификата происхождения — полный обзор документов для покупателей.' },
    { title: 'Новые правила экспорта подержанных авто: проверка и соответствие', summary: 'Обзор последних правил экспорта б/у авто: стандарты проверки, соответствие и требования рынков.' },
  ] },
  contact: { eyebrow: 'Контакты', title: 'Связаться с нами', desc: 'Оставьте запрос — мы ответим в течение 24 часов и предложим персональное решение.', phone: 'Телефон / WhatsApp', email: 'Электронная почта', address: 'Адрес офиса', socialTitle: 'Напишите нам в мессенджере', socialDesc: 'Выберите удобный способ и обращайтесь в любое время.', socialLabel: ['WhatsApp', 'WeChat', 'Email'] },
  qr: { title: 'Сканируйте для расчёта', desc: 'Добавьте нас в удобный мессенджер — пришлём персональный расчёт и план экспорта в течение 24 часов.', tip: 'Нажмите на код, чтобы увеличить', back: 'Все коды', scan: 'Отсканируйте телефоном, чтобы добавить' },
  footer: { ctaTitle: 'Готовы начать сотрудничество?', ctaDesc: 'Расскажите о своих задачах — получите расчёт и план экспорта в течение 24 часов.', ctaBtn: 'Получить расчёт', quick: 'Быстрые ссылки', business: 'Услуги', contact: 'Контакты', rights: 'Все права защищены.' },
}

const ar: Dict = {
  nav: { home: 'الرئيسية', about: 'من نحن', process: 'عملية الشراء', cars: 'المركبات', parts: 'قطع الغيار', tools: 'الأدوات', news: 'الأخبار', contact: 'اتصل بنا' },
  brand: { slogan: 'سيارات صينية، إلى كل أنحاء العالم', description: 'شركة متخصصة في تصدير السيارات، نقدم حلولاً متكاملة للتوريد والتصدير للسيارات الجديدة والمستعملة والدراجات النارية والمركبات التجارية وقطع الغيار حول العالم.' },
  hero: { badge: 'خدمة تصدير السيارات من الصين — متكاملة', title1: 'كل سيارة،', title2: 'تصل بأمان إلى أي مكان في العالم', subtitle: 'سيارات جديدة · مستعملة · دراجات نارية · مركبات تجارية — توريد وفحص وتخليص ولوجستيات في مكان واحد', browse: 'تصفح المركبات', quote: 'احصل على عرض سعر', f1: 'فحص احترافي', f2: 'شحن عالمي', f3: 'أكثر من 50 سوقاً', stat: '50+', statLabel: 'دولة ومنطقة', cert: 'فحص احترافي · تصدير نظامي' },
  about: { eyebrow: 'من نحن', title: 'عن الشركة', p1: 'نعمل في مجال تصدير السيارات منذ سنوات، ونغطي جنوب شرق آسيا والشرق الأوسط وأفريقيا وروسيا وآسيا الوسطى وأمريكا الجنوبية، ونوفر مركبات وقطع غيار موثوقة للتجار والمستوردين والمشترين الأفراد.', p2: 'من اختيار المركبة وفحصها إلى إصدار الفاتورة والدفع والتخليص والعمليات اللوجستية ومجموعة المستندات الكاملة، نتولى كل خطوة لنجعل الشراء عبر الحدود بسيطاً وشفافاً وموثوقاً.', s1: 'دولة ومنطقة', s2: 'سيارة مُصدَّرة', s3: 'سنة خبرة', s4: 'استجابة سريعة', exp: '10+', expLabel: 'سنة في تصدير السيارات' },
  process: { eyebrow: 'كيف نعمل', title: 'عملية التصدير', desc: 'ست خطوات من الاختيار إلى التسليم، كل مرحلة واضحة وقابلة للتتبع.', steps: [
    { title: 'فحص المركبة', desc: 'فحص احترافي للحالة والمستندات والمواصفات مع تقرير شفاف.' },
    { title: 'إصدار الفاتورة', desc: 'فاتورة تجارية رسمية بعد تأكيد الطلب بشروط وأسعار واضحة.' },
    { title: 'الدفع', desc: 'طرق دفع دولية آمنة ومريحة مع تدفق مالي واضح وقابل للتتبع.' },
    { title: 'التخليص الجمركي', desc: 'فريقنا يتولى الإقرار الجمركي والفحص لإنهاء التخليص بكفاءة.' },
    { title: 'النقل والشحن', desc: 'شحن بحري أو بري حسب ميناء الوصول مع تتبع كامل لضمان وصول آمن.' },
    { title: 'المستندات', desc: 'مجموعة مستندات كاملة تشمل بوليصة الشحن وشهادة المنشأ والمساعدة في التخليص والتسجيل.' },
  ] },
  cars: { eyebrow: 'مركباتنا', title: 'معرض المركبات', desc: 'سيارات جديدة ومستعملة ودراجات نارية ومركبات تجارية لتلبية احتياجات الأسواق المختلفة.', categories: ['جديدة', 'مستعملة', 'دراجات نارية', 'تجارية'], catDesc: ['جودة المصنع وأحدث الطرازات في مكان واحد.', 'فحص دقيق وأسعار شفافة وقيمة ممتازة.', 'طرازات شارع ورياضة وطرق وعرة لتلبية الطلب.', 'شاحنات وحافلات ومركبات هندسية للأعمال.'], models: { new: ['SUV الفلاجشيب', 'سيدان كهربائية', 'MPV فاخرة', 'SUV مدمجة'], used: ['مستعملة A', 'مستعملة B', 'مستعملة C', 'مستعملة D'], motorcycle: ['شارع', 'رياضة', 'طرق وعرة'], commercial: ['شاحنة خفيفة', 'شاحنة ثقيلة', 'حافلة ركاب'] }, view: 'عرض التفاصيل', price: 'تواصل معنا للمواصفات والأسعار' },
  parts: { eyebrow: 'قطع الغيار', title: 'قطع الغيار', desc: 'قطع أصلية وعالية الجودة تغطي الطرازات الرئيسية، بتوريد مستقر وشحن سريع.', items: [ { name: 'نظام الحركة', desc: 'المحركات ونواقل الحركة وأجزاء النقل' }, { name: 'الهيكل السفلي', desc: 'التعليق والفرامل ونظام التوجيه' }, { name: 'ملحقات الهيكل', desc: 'الإضاءة والصدامات والديكور الداخلي والخارجي' }, { name: 'قطع الاستهلاك', desc: 'الفلاتر والإطارات والبطاريات وغيرها' } ] },
  news: { eyebrow: 'الأخبار', title: 'أخبار الصناعة', desc: 'سياسات التصدير وديناميكيات السوق واتجاهات الصناعة.', read: 'اقرأ المزيد', items: [
    { title: 'صادرات السيارات الصينية تواصل النمو وحصة السيارات الكهربائية ترتفع', summary: 'تُظهر أحدث البيانات استمرار نمو صادرات السيارات الصينية، مع تزايد قبول السيارات الكهربائية والذكية في الأسواق الخارجية.' },
    { title: 'دليل الشراء عبر الحدود: المستندات والنقاط المهمة', summary: 'من الفاتورة التجارية إلى بوليصة الشحن وشهادة المنشأ — دليل كامل لمستندات التصدير يساعد المشترين على الاستعداد.' },
    { title: 'قواعد جديدة لتصدير السيارات المستعملة: تحديثات الفحص والامتثال', summary: 'مراجعة لأحدث سياسات تصدير السيارات المستعملة مع التركيز على معايير الفحص والامتثال ومتطلبات الأسواق.' },
  ] },
  contact: { eyebrow: 'اتصل بنا', title: 'تواصل معنا', desc: 'اترك طلبك وسنرد خلال 24 ساعة بعرض سعر وحل مخصص لك.', phone: 'الهاتف / واتساب', email: 'البريد الإلكتروني', address: 'عنوان المكتب', socialTitle: 'تواصل معنا عبر تطبيقات المراسلة', socialDesc: 'اختر الطريقة التي تفضلها وتواصل معنا في أي وقت.', socialLabel: ['واتساب', 'وي تشات', 'البريد'] },
  qr: { title: 'امسح للحصول على عرض سعر', desc: 'أضفنا على التطبيق المفضل لديك وسنرسل عرضًا مخصصًا وخطة تصدير خلال 24 ساعة.', tip: 'انقر على رمز الاستجابة السريعة للتكبير', back: 'كل الرموز', scan: 'امسح بهاتفك للإضافة' },
  footer: { ctaTitle: 'جاهزون للبدء في التعاون؟', ctaDesc: 'أخبرنا باحتياجاتك واحصل على عرض سعر وخطة تصدير خلال 24 ساعة.', ctaBtn: 'احصل على عرض الآن', quick: 'روابط سريعة', business: 'مجال العمل', contact: 'اتصل بنا', rights: 'جميع الحقوق محفوظة.' },
}

const fr: Dict = {
  nav: { home: 'Accueil', about: 'À propos', process: 'Processus', cars: 'Véhicules', parts: 'Pièces', tools: 'Outils', news: 'Actualités', contact: 'Contact' },
  brand: { slogan: 'Les véhicules chinois, partout dans le monde', description: 'Spécialiste de l’export automobile, nous proposons une solution complète d’approvisionnement et d’export de voitures neuves et d’occasion, motos, véhicules commerciaux et pièces détachées.' },
  hero: { badge: 'Service d’export automobile complet depuis la Chine', title1: 'Chaque véhicule,', title2: 'livré en toute sécurité partout dans le monde', subtitle: 'Voitures neuves · Occasions · Motos · Véhicules commerciaux — achat, contrôle, douane et logistique réunis', browse: 'Voir les véhicules', quote: 'Obtenir un devis', f1: 'Contrôle professionnel', f2: 'Logistique mondiale', f3: '50+ marchés d’export', stat: '50+', statLabel: 'Pays et régions', cert: 'Contrôlé · Export conforme' },
  about: { eyebrow: 'À propos', title: 'À propos de nous', p1: 'Nous opérons depuis de nombreuses années dans l’export automobile et desservons l’Asie du Sud-Est, le Moyen-Orient, l’Afrique, la Russie et l’Asie centrale, l’Amérique du Sud, fournissant véhicules et pièces fiables à distributeurs, importateurs et acheteurs particuliers.', p2: 'De la sélection et du contrôle à la facturation, au paiement, au dédouanement, au transport international et à tous les documents, nous maîtrisons chaque étape pour un achat transfrontalier simple, transparent et fiable.', s1: 'Pays et régions', s2: 'Véhicules exportés', s3: 'Ans d’expérience', s4: 'Réponse rapide', exp: '10+', expLabel: 'Ans dans l’export auto' },
  process: { eyebrow: 'Comment ça marche', title: 'Processus d’export', desc: 'Six étapes de la sélection à la livraison, chaque étape transparent et suivi.', steps: [
    { title: 'Contrôle du véhicule', desc: 'Contrôle professionnel de l’état, des documents et des équipements, avec rapport transparent.' },
    { title: 'Facturation', desc: 'Facture commerciale officielle après confirmation, avec prix et conditions clairs.' },
    { title: 'Paiement', desc: 'Moyens de paiement internationaux sûrs et pratiques, processus clair et traçable.' },
    { title: 'Dédouanement', desc: 'Notre équipe gère la déclaration et l’inspection pour un dédouanement efficace.' },
    { title: 'Transport', desc: 'Transport maritime ou terrestre selon le port de destination, suivi pour une arrivée sûre.' },
    { title: 'Documents', desc: 'Documents d’export complets : connaissement, certificat d’origine, aide au dédouanement et à l’immatriculation.' },
  ] },
  cars: { eyebrow: 'Nos véhicules', title: 'Vitrine des véhicules', desc: 'Voitures neuves et d’occasion, motos et véhicules commerciaux pour répondre aux marchés variés.', categories: ['Neuf', 'Occasion', 'Motos', 'Utilitaires'], catDesc: ['Qualité constructeur et derniers modèles réunis.', 'Contrôle strict, prix transparent et excellent rapport qualité-prix.', 'Modèles route, sport et tout-terrain pour tous les besoins.', 'Camions, bus et engins pour vos opérations commerciales.'], models: { new: ['SUV Premium', 'Berline électrique', 'MPV de luxe', 'SUV compact'], used: ['Occasion A', 'Occasion B', 'Occasion C', 'Occasion D'], motorcycle: ['Gamme route', 'Gamme sport', 'Gamme tout-terrain'], commercial: ['Camion léger', 'Tracteur lourd', 'Bus de passagers'] }, view: 'Voir détails', price: 'Contactez-nous pour les specs et prix' },
  parts: { eyebrow: 'Pièces auto', title: 'Pièces automobiles', desc: 'Pièces d’origine et de qualité pour les modèles courants, approvisionnement stable et expédition rapide.', items: [ { name: 'Motorisation', desc: 'Moteurs, boîtes et transmission' }, { name: 'Châssis', desc: 'Suspension, freins et direction' }, { name: 'Carrosserie', desc: 'Phares, pare-chocs et garnitures' }, { name: 'Pièces d’usure', desc: 'Filtres, pneus, batteries, etc.' } ] },
  news: { eyebrow: 'Actualités', title: 'Actualités du secteur', desc: 'Politiques d’export, tendances de marché et actualités du secteur.', read: 'Lire la suite', items: [
    { title: 'Les exportations automobiles chinoises progressent, la part des NEV augmente', summary: 'Les dernières données montrent une croissance continue des exportations, avec une acceptation croissante des modèles électriques et intelligents à l’étranger.' },
    { title: 'Guide d’achat transfrontalier : documents et points d’attention', summary: 'De la facture commerciale au connaissement et au certificat d’origine, un guide complet des documents d’export.' },
    { title: 'Nouvelles règles d’export des véhicules d’occasion : contrôle et conformité', summary: 'Aperçu des dernières politiques d’export de véhicules d’occasion, axé sur les normes de contrôle et la conformité.' },
  ] },
  contact: { eyebrow: 'Contact', title: 'Nous contacter', desc: 'Laissez votre demande, nous répondons sous 24 heures avec un devis et une solution personnalisés.', phone: 'Téléphone / WhatsApp', email: 'E-mail', address: 'Adresse du bureau', socialTitle: 'Contactez-nous via les réseaux', socialDesc: 'Choisissez votre moyen préféré et échangez à tout moment.', socialLabel: ['WhatsApp', 'WeChat', 'E-mail'] },
  qr: { title: 'Scannez pour un devis personnalisé', desc: 'Ajoutez-nous sur votre réseau préféré — devis et plan d’export sous 24 heures.', tip: 'Cliquez sur le QR code pour l’agrandir', back: 'Tous les codes', scan: 'Scannez avec votre téléphone pour nous ajouter' },
  footer: { ctaTitle: 'Prêt à collaborer ?', ctaDesc: 'Parlez-nous de vos besoins et obtenez un devis et un plan d’export sous 24 heures.', ctaBtn: 'Obtenir un devis', quick: 'Liens rapides', business: 'Activités', contact: 'Contact', rights: 'Tous droits réservés.' },
}

const es: Dict = {
  nav: { home: 'Inicio', about: 'Nosotros', process: 'Proceso', cars: 'Vehículos', parts: 'Repuestos', tools: 'Herramientas', news: 'Noticias', contact: 'Contacto' },
  brand: { slogan: 'Vehículos chinos, llegando a todo el mundo', description: 'Socio profesional de exportación de vehículos: soluciones integrales de compra y exportación de coches nuevos y usados, motocicletas, vehículos comerciales y repuestos en todo el mundo.' },
  hero: { badge: 'Servicio integral de exportación desde China', title1: 'Cada vehículo,', title2: 'entregado con seguridad en cualquier rincón del mundo', subtitle: 'Coches nuevos · Usados · Motocicletas · Vehículos comerciales — compra, inspección, aduana y logística en un solo lugar', browse: 'Ver vehículos', quote: 'Obtener presupuesto', f1: 'Inspección profesional', f2: 'Logística global', f3: 'Más de 50 mercados', stat: '50+', statLabel: 'Países y regiones', cert: 'Inspeccionado · Exportación legal' },
  about: { eyebrow: 'Nosotros', title: 'Sobre nosotros', p1: 'Llevamos años en la exportación de vehículos y atendemos el sudeste asiático, Oriente Medio, África, Rusia y Asia Central, América del Sur, suministrando vehículos y repuestos fiables a distribuidores, importadores y compradores particulares.', p2: 'Desde la selección y revisión hasta la factura, el pago, el despacho, la logística internacional y toda la documentación, cubrimos cada paso para que la compra transfronteriza sea sencilla, transparente y fiable.', s1: 'Países y regiones', s2: 'Vehículos exportados', s3: 'Años de experiencia', s4: 'Respuesta rápida', exp: '10+', expLabel: 'Años en exportación' },
  process: { eyebrow: 'Cómo trabajamos', title: 'Proceso de exportación', desc: 'Seis pasos desde la elección hasta la entrega, cada etapa transparente y rastreable.', steps: [
    { title: 'Revisión del vehículo', desc: 'Revisión profesional de estado, documentos y equipamiento con informe transparente.' },
    { title: 'Emisión de factura', desc: 'Factura comercial oficial tras confirmar el pedido, con precios y condiciones claros.' },
    { title: 'Pago', desc: 'Métodos de pago internacionales seguros y cómodos, con proceso claro y rastreable.' },
    { title: 'Despacho aduanero', desc: 'Nuestro equipo gestiona la declaración y la inspección para un despacho eficiente.' },
    { title: 'Transporte', desc: 'Transporte marítimo o terrestre según el puerto de destino, con seguimiento constante.' },
    { title: 'Documentación', desc: 'Documentos completos: conocimiento de embarque, certificado de origen y ayuda en aduanas y matriculación.' },
  ] },
  cars: { eyebrow: 'Nuestros vehículos', title: 'Vehículos', desc: 'Coches nuevos y usados, motocicletas y vehículos comerciales para distintos mercados.', categories: ['Nuevos', 'Usados', 'Motos', 'Comerciales'], catDesc: ['Calidad de fábrica y últimos modelos en un solo lugar.', 'Revisión estricta, precios transparentes y gran valor.', 'Modelos de calle, deportivos y todoterreno para cada necesidad.', 'Camiones, autobuses y maquinaria para operaciones comerciales.'], models: { new: ['SUV Insignia', 'Berlina eléctrica', 'MPV de lujo', 'SUV compacto'], used: ['Usado A', 'Usado B', 'Usado C', 'Usado D'], motorcycle: ['Serie calle', 'Serie deportiva', 'Serie todoterreno'], commercial: ['Camión ligero', 'Tractocamión', 'Autobús'] }, view: 'Ver detalles', price: 'Consulte specs y precios' },
  parts: { eyebrow: 'Repuestos', title: 'Repuestos de automóvil', desc: 'Repuestos originales y de calidad para modelos principales, suministro estable y envío rápido.', items: [ { name: 'Motorización', desc: 'Motores, cajas y transmisión' }, { name: 'Chasis', desc: 'Suspensión, frenos y dirección' }, { name: 'Carrocería', desc: 'Faros, parachoques e interiores' }, { name: 'Desgaste', desc: 'Filtros, neumáticos, baterías, etc.' } ] },
  news: { eyebrow: 'Noticias', title: 'Noticias del sector', desc: 'Políticas de exportación, tendencias de mercado y novedades del sector.', read: 'Leer más', items: [
    { title: 'Las exportaciones de coches de China crecen y sube la cuota de vehículos eléctricos', summary: 'Los últimos datos muestran un crecimiento continuo de las exportaciones, con una aceptación creciente de modelos eléctricos e inteligentes en el exterior.' },
    { title: 'Guía de compra transfronteriza: documentos y consideraciones', summary: 'De la factura comercial al conocimiento de embarque y certificado de origen: guía completa de documentos de exportación.' },
    { title: 'Nuevas normas de exportación de coches usados: inspección y cumplimiento', summary: 'Resumen de las últimas políticas de exportación de vehículos usados, centradas en inspección y cumplimiento.' },
  ] },
  contact: { eyebrow: 'Contacto', title: 'Contáctanos', desc: 'Deja tu consulta y responderemos en 24 horas con un presupuesto y solución personalizados.', phone: 'Teléfono / WhatsApp', email: 'Correo electrónico', address: 'Dirección de oficina', socialTitle: 'Escríbenos por redes sociales', socialDesc: 'Elige tu medio preferido y escríbenos cuando quieras.', socialLabel: ['WhatsApp', 'WeChat', 'Email'] },
  qr: { title: 'Escanea para obtener un presupuesto', desc: 'Añádenos en tu red social preferida — presupuesto y plan de exportación en 24 horas.', tip: 'Haz clic en el código QR para ampliarlo', back: 'Todos los códigos', scan: 'Escanea con tu móvil para añadirnos' },
  footer: { ctaTitle: '¿Listo para empezar a colaborar?', ctaDesc: 'Cuéntanos tus necesidades y recibe un presupuesto y plan de exportación en 24 horas.', ctaBtn: 'Obtener presupuesto', quick: 'Enlaces rápidos', business: 'Negocio', contact: 'Contacto', rights: 'Todos los derechos reservados.' },
}

const pt: Dict = {
  nav: { home: 'Início', about: 'Sobre', process: 'Processo', cars: 'Veículos', parts: 'Peças', tools: 'Ferramentas', news: 'Notícias', contact: 'Contato' },
  brand: { slogan: 'Veículos chineses, chegando ao mundo todo', description: 'Parceiro profissional de exportação de veículos: soluções completas de compra e exportação de carros novos e usados, motocicletas, veículos comerciais e peças em todo o mundo.' },
  hero: { badge: 'Serviço completo de exportação de veículos da China', title1: 'Cada veículo,', title2: 'entregue com segurança em qualquer lugar do mundo', subtitle: 'Carros novos · Usados · Motocicletas · Veículos comerciais — compra, inspeção, alfândega e logística em um só lugar', browse: 'Ver veículos', quote: 'Obter orçamento', f1: 'Inspeção profissional', f2: 'Logística global', f3: '50+ mercados de exportação', stat: '50+', statLabel: 'Países e regiões', cert: 'Inspecionado · Exportação legal' },
  about: { eyebrow: 'Sobre nós', title: 'Sobre a empresa', p1: 'Atuamos há anos na exportação de veículos e atendemos o sudeste da Ásia, Oriente Médio, África, Rússia e Ásia Central, América do Sul, fornecendo veículos e peças confiáveis a distribuidores, importadores e compradores individuais.', p2: 'Da seleção e inspeção à fatura, pagamento, desembaraço, logística internacional e documentação completa, cobrimos cada etapa para tornar a compra transfronteiriça simples, transparente e confiável.', s1: 'Países e regiões', s2: 'Veículos exportados', s3: 'Anos de experiência', s4: 'Resposta rápida', exp: '10+', expLabel: 'Anos em exportação' },
  process: { eyebrow: 'Como trabalhamos', title: 'Processo de exportação', desc: 'Seis etapas da escolha à entrega, cada uma transparente e rastreável.', steps: [
    { title: 'Inspeção do veículo', desc: 'Inspeção profissional de estado, documentos e configuração com relatório transparente.' },
    { title: 'Emissão da fatura', desc: 'Fatura comercial oficial após confirmação do pedido, com preços e termos claros.' },
    { title: 'Pagamento', desc: 'Métodos de pagamento internacionais seguros e práticos, com fluxo claro e rastreável.' },
    { title: 'Desembaraço', desc: 'Nossa equipe cuida da declaração e inspeção aduaneira para um desembaraço eficiente.' },
    { title: 'Transporte', desc: 'Transporte marítimo ou terrestre conforme o porto de destino, com acompanhamento total.' },
    { title: 'Documentação', desc: 'Documentos completos: conhecimento de embarque, certificado de origem e apoio na alfândega e registro.' },
  ] },
  cars: { eyebrow: 'Nossos veículos', title: 'Vitrine de veículos', desc: 'Carros novos e usados, motocicletas e veículos comerciais para diferentes mercados.', categories: ['Novos', 'Usados', 'Motos', 'Comerciais'], catDesc: ['Qualidade de fábrica e modelos mais recentes em um lugar.', 'Inspeção rigorosa, preços transparentes e ótimo custo-benefício.', 'Modelos de rua, esportivos e off-road para todas as necessidades.', 'Caminhões, ônibus e veículos de engenharia para negócios.'], models: { new: ['SUV Premium', 'Sedã elétrico', 'MPV luxuoso', 'SUV compacto'], used: ['Usado A', 'Usado B', 'Usado C', 'Usado D'], motorcycle: ['Linha street', 'Linha esportiva', 'Linha off-road'], commercial: ['Caminhão leve', 'Cavalo mecânico', 'Ônibus de passageiros'] }, view: 'Ver detalhes', price: 'Consulte especificações e preços' },
  parts: { eyebrow: 'Peças', title: 'Peças automotivas', desc: 'Peças originais e de qualidade para modelos populares, fornecimento estável e envio rápido.', items: [ { name: 'Motorização', desc: 'Motores, câmbios e transmissão' }, { name: 'Chassi', desc: 'Suspensão, freios e direção' }, { name: 'Carroceria', desc: 'Faróis, para-choques e acabamentos' }, { name: 'Desgaste', desc: 'Filtros, pneus, baterias, etc.' } ] },
  news: { eyebrow: 'Notícias', title: 'Notícias do setor', desc: 'Políticas de exportação, tendências de mercado e novidades do setor.', read: 'Ler mais', items: [
    { title: 'Exportações de carros da China crescem e participação de elétricos aumenta', summary: 'Dados recentes mostram crescimento contínuo das exportações, com aceitação crescente de modelos elétricos e inteligentes no exterior.' },
    { title: 'Guia de compra transfronteiriça: documentos e pontos de atenção', summary: 'Da fatura comercial ao conhecimento de embarque e certificado de origem: guia completo dos documentos de exportação.' },
    { title: 'Novas regras de exportação de carros usados: inspeção e conformidade', summary: 'Visão das últimas políticas de exportação de usados, com foco em padrões de inspeção e conformidade.' },
  ] },
  contact: { eyebrow: 'Contato', title: 'Fale conosco', desc: 'Deixe sua consulta e responderemos em 24 horas com um orçamento e solução personalizados.', phone: 'Telefone / WhatsApp', email: 'E-mail', address: 'Endereço do escritório', socialTitle: 'Fale conosco pelas redes', socialDesc: 'Escolha o meio que preferir e fale conosco quando quiser.', socialLabel: ['WhatsApp', 'WeChat', 'E-mail'] },
  qr: { title: 'Escaneie para obter um orçamento', desc: 'Adicione-nos na sua rede preferida — orçamento e plano de exportação em 24 horas.', tip: 'Clique no QR code para ampliar', back: 'Todos os códigos', scan: 'Escaneie com seu celular para nos adicionar' },
  footer: { ctaTitle: 'Pronto para começar a colaborar?', ctaDesc: 'Conte-nos suas necessidades e receba um orçamento e plano de exportação em 24 horas.', ctaBtn: 'Obter orçamento', quick: 'Links rápidos', business: 'Negócios', contact: 'Contato', rights: 'Todos os direitos reservados.' },
}

const it: Dict = {
  nav: { home: 'Home', about: 'Chi siamo', process: 'Processo', cars: 'Veicoli', parts: 'Ricambi', tools: 'Strumenti', news: 'Notizie', contact: 'Contatti' },
  brand: { slogan: 'Veicoli cinesi, in tutto il mondo', description: 'Partner professionale per l’export di veicoli: soluzioni complete di approvvigionamento ed esportazione di auto nuove e usate, motociclette, veicoli commerciali e ricambi in tutto il mondo.' },
  hero: { badge: 'Servizio completo di export veicoli dalla Cina', title1: 'Ogni veicolo,', title2: 'consegnato in sicurezza in qualsiasi angolo del mondo', subtitle: 'Auto nuove · Usate · Motociclette · Veicoli commerciali — acquisto, controllo, dogana e logistica in un unico luogo', browse: 'Esplora i veicoli', quote: 'Richiedi un preventivo', f1: 'Controllo professionale', f2: 'Logistica globale', f3: 'Oltre 50 mercati', stat: '50+', statLabel: 'Paesi e regioni', cert: 'Controllato · Export conforme' },
  about: { eyebrow: 'Chi siamo', title: 'La nostra azienda', p1: 'Operiamo da anni nell’export di veicoli e serviamo il sud-est asiatico, il Medio Oriente, l’Africa, la Russia e l’Asia centrale, il Sud America, fornendo veicoli e ricambi affidabili a rivenditori, importatori e acquirenti privati.', p2: 'Dalla selezione e dal controllo alla fattura, al pagamento, allo sdoganamento, alla logistica internazionale e a tutta la documentazione, gestiamo ogni fase per rendere l’acquisto transfrontaliero semplice, trasparente e affidabile.', s1: 'Paesi e regioni', s2: 'Veicoli esportati', s3: 'Anni di esperienza', s4: 'Risposta rapida', exp: '10+', expLabel: 'Anni nell’export auto' },
  process: { eyebrow: 'Come lavoriamo', title: 'Processo di esportazione', desc: 'Sei passi dalla scelta alla consegna, ogni fase trasparente e tracciabile.', steps: [
    { title: 'Controllo veicolo', desc: 'Controllo professionale di stato, documenti e dotazioni con report trasparente.' },
    { title: 'Emissione fattura', desc: 'Fattura commerciale ufficiale dopo la conferma dell’ordine, con prezzi e condizioni chiari.' },
    { title: 'Pagamento', desc: 'Metodi di pagamento internazionali sicuri e comodi, con flusso chiaro e tracciabile.' },
    { title: 'Sdoganamento', desc: 'Il nostro team gestisce dichiarazione e ispezione per uno sdoganamento efficiente.' },
    { title: 'Trasporto', desc: 'Trasporto marittimo o terrestre secondo il porto di destinazione, monitorato fino all’arrivo.' },
    { title: 'Documentazione', desc: 'Documenti completi: polizza di carico, certificato di origine e assistenza per sdoganamento e immatricolazione.' },
  ] },
  cars: { eyebrow: 'I nostri veicoli', title: 'Vetrina veicoli', desc: 'Auto nuove e usate, motociclette e veicoli commerciali per diversi mercati.', categories: ['Nuove', 'Usate', 'Moto', 'Commerciali'], catDesc: ['Qualità di fabbrica e modelli più recenti in un unico posto.', 'Controllo rigoroso, prezzi trasparenti e ottimo rapporto qualità-prezzo.', 'Modelli stradali, sportivi e fuoristrada per ogni esigenza.', 'Camion, autobus e mezzi da lavoro per operazioni commerciali.'], models: { new: ['SUV Premium', 'Berlina elettrica', 'MPV di lusso', 'SUV compatto'], used: ['Usata A', 'Usata B', 'Usata C', 'Usata D'], motorcycle: ['Serie stradale', 'Serie sportiva', 'Serie fuoristrada'], commercial: ['Camion leggero', 'Trattore stradale', 'Autobus passeggeri'] }, view: 'Vedi dettagli', price: 'Contattaci per specifiche e prezzi' },
  parts: { eyebrow: 'Ricambi', title: 'Ricambi auto', desc: 'Ricambi originali e di qualità per i modelli principali, fornitura stabile e spedizione rapida.', items: [ { name: 'Motore', desc: 'Motori, cambi e trasmissione' }, { name: 'Telaio', desc: 'Sospensioni, freni e sterzo' }, { name: 'Carrozzeria', desc: 'Fanali, paraurti e rivestimenti' }, { name: 'Usura', desc: 'Filtri, pneumatici, batterie, ecc.' } ] },
  news: { eyebrow: 'Notizie', title: 'Notizie del settore', desc: 'Politiche di export, tendenze di mercato e novità del settore.', read: 'Leggi di più', items: [
    { title: 'Le esportazioni di auto cinesi crescono, sale la quota di veicoli elettrici', summary: 'Gli ultimi dati mostrano una crescita continua delle esportazioni, con accettazione crescente dei modelli elettrici e intelligenti all’estero.' },
    { title: 'Guida all’acquisto transfrontaliero: documenti e aspetti chiave', summary: 'Dalla fattura commerciale alla polizza di carico e al certificato di origine: guida completa ai documenti di esportazione.' },
    { title: 'Nuove regole per l’export di auto usate: controllo e conformità', summary: 'Panoramica delle ultime politiche di export di auto usate, con focus su standard di controllo e conformità.' },
  ] },
  contact: { eyebrow: 'Contatti', title: 'Contattaci', desc: 'Lascia la tua richiesta, rispondiamo entro 24 ore con un preventivo e una soluzione personalizzati.', phone: 'Telefono / WhatsApp', email: 'E-mail', address: 'Indirizzo ufficio', socialTitle: 'Scrivici sui social', socialDesc: 'Scegli il mezzo che preferisci e scrivici quando vuoi.', socialLabel: ['WhatsApp', 'WeChat', 'Email'] },
  qr: { title: 'Scansiona per un preventivo', desc: 'Aggiungici sul tuo social preferito — preventivo e piano di export entro 24 ore.', tip: 'Clicca sul codice QR per ingrandirlo', back: 'Tutti i codici', scan: 'Scansiona con il telefono per aggiungerci' },
  footer: { ctaTitle: 'Pronto a iniziare a collaborare?', ctaDesc: 'Parlaci delle tue esigenze e ricevi un preventivo e un piano di export entro 24 ore.', ctaBtn: 'Ottieni un preventivo', quick: 'Link rapidi', business: 'Attività', contact: 'Contatti', rights: 'Tutti i diritti riservati.' },
}

const de: Dict = {
  nav: { home: 'Startseite', about: 'Über uns', process: 'Ablauf', cars: 'Fahrzeuge', parts: 'Ersatzteile', tools: 'Tools', news: 'News', contact: 'Kontakt' },
  brand: { slogan: 'Fahrzeuge aus China — weltweit unterwegs', description: 'Professioneller Partner für Fahrzeugexport: Komplettlösungen für Beschaffung und Export von Neu- und Gebrauchtwagen, Motorrädern, Nutzfahrzeugen und Ersatzteilen weltweit.' },
  hero: { badge: 'Kompletter Fahrzeugexport aus China', title1: 'Jedes Fahrzeug,', title2: 'sicher überall auf der Welt angeliefert', subtitle: 'Neuwagen · Gebrauchtwagen · Motorräder · Nutzfahrzeuge — Beschaffung, Prüfung, Zoll und Logistik an einem Ort', browse: 'Fahrzeuge ansehen', quote: 'Angebot erhalten', f1: 'Professionelle Prüfung', f2: 'Globale Logistik', f3: '50+ Exportmärkte', stat: '50+', statLabel: 'Länder & Regionen', cert: 'Geprüft · Legal exportiert' },
  about: { eyebrow: 'Über uns', title: 'Über unsere Firma', p1: 'Wir sind seit Jahren im Fahrzeugexport tätig und beliefern Südostasien, den Nahen Osten, Afrika, Russland und Zentralasien sowie Südamerika mit zuverlässigen Fahrzeugen und Teilen für Händler, Importeure und Privatkäufer.', p2: 'Von Auswahl und Prüfung über Rechnung, Zahlung, Zollabwicklung, internationale Logistik und vollständige Dokumente — wir begleiten jeden Schritt für einen einfachen, transparenten und vertrauenswürdigen Grenzhandel.', s1: 'Länder & Regionen', s2: 'Exportierte Fahrzeuge', s3: 'Jahre Erfahrung', s4: 'Schnelle Antwort', exp: '10+', expLabel: 'Jahre im Fahrzeugexport' },
  process: { eyebrow: 'So arbeiten wir', title: 'Exportablauf', desc: 'Sechs Schritte von der Auswahl bis zur Übergabe, jede Phase transparent und nachvollziehbar.', steps: [
    { title: 'Fahrzeugprüfung', desc: 'Professionelle Prüfung von Zustand, Papieren und Ausstattung mit transparentem Bericht.' },
    { title: 'Rechnungsstellung', desc: 'Offizielle Handelsrechnung nach Auftragsbestätigung mit klaren Preisen und Bedingungen.' },
    { title: 'Zahlung', desc: 'Sichere und bequeme internationale Zahlungsmethoden mit klar nachvollziehbarem Ablauf.' },
    { title: 'Zollabfertigung', desc: 'Unser Team erledigt Zollanmeldung und Inspektion für eine effiziente Abfertigung.' },
    { title: 'Transport', desc: 'See- oder Landtransport je nach Zielhafen mit durchgehender Sendungsverfolgung.' },
    { title: 'Dokumente', desc: 'Vollständige Exportdokumente inkl. Konnossement und Ursprungszeugnis, Hilfe bei Zoll und Zulassung.' },
  ] },
  cars: { eyebrow: 'Unsere Fahrzeuge', title: 'Fahrzeugshowroom', desc: 'Neu- und Gebrauchtwagen, Motorräder und Nutzfahrzeuge für unterschiedliche Märkte.', categories: ['Neuwagen', 'Gebrauchte', 'Motorräder', 'Nutzfahrzeuge'], catDesc: ['Werksqualität und neueste Modelle an einem Ort.', 'Strenge Prüfung, transparente Preise und gutes Preis-Leistungs-Verhältnis.', 'Straßen-, Sport- und Geländemodelle für jeden Bedarf.', 'Lkw, Busse und Baufahrzeuge für gewerbliche Einsätze.'], models: { new: ['SUV Flaggschiff', 'Elektrolimousine', 'Luxus-Van', 'Kompakt-SUV'], used: ['Gebraucht A', 'Gebraucht B', 'Gebraucht C', 'Gebraucht D'], motorcycle: ['Straßenserie', 'Sportserie', 'Geländeserie'], commercial: ['Leichter Lkw', 'Sattelzug', 'Reisebus'] }, view: 'Details ansehen', price: 'Spezifikationen & Preise erfragen' },
  parts: { eyebrow: 'Ersatzteile', title: 'Autoteile', desc: 'Originale und hochwertige Teile für gängige Modelle, stabile Lieferung und schneller Versand.', items: [ { name: 'Antriebsstrang', desc: 'Motoren, Getriebe und Antrieb' }, { name: 'Fahrgestell', desc: 'Aufhängung, Bremsen und Lenkung' }, { name: 'Karosserie', desc: 'Leuchten, Stoßfänger und Innenausstattung' }, { name: 'Verschleißteile', desc: 'Filter, Reifen, Batterien usw.' } ] },
  news: { eyebrow: 'News', title: 'Branchennews', desc: 'Exportpolitik, Markttrends und Branchenentwicklungen.', read: 'Weiterlesen', items: [
    { title: 'Chinas Autоexport wächst weiter, Anteil Elektroautos steigt', summary: 'Aktuelle Daten zeigen anhaltendes Wachstum der Exporte, mit steigender Akzeptanz Elektro- und intelligenter Modelle im Ausland.' },
    { title: 'Leitfaden für grenzüberschreitenden Kauf: Dokumente und Hinweise', summary: 'Von der Handelsrechnung über das Konnossement bis zum Ursprungszeugnis: vollständiger Leitfaden zu Exportdokumenten.' },
    { title: 'Neue Regeln für Gebrauchtwagenexport: Prüfung und Compliance', summary: 'Überblick über die aktuellen Exportbestimmungen für Gebrauchtwagen mit Fokus auf Prüfstandards und Compliance.' },
  ] },
  contact: { eyebrow: 'Kontakt', title: 'Kontaktieren Sie uns', desc: 'Hinterlassen Sie Ihre Anfrage, wir antworten innerhalb von 24 Stunden mit einem individuellen Angebot.', phone: 'Telefon / WhatsApp', email: 'E-Mail', address: 'Büroanschrift', socialTitle: 'Schreiben Sie uns über soziale Medien', socialDesc: 'Wählen Sie Ihren bevorzugten Kanal und schreiben Sie uns jederzeit.', socialLabel: ['WhatsApp', 'WeChat', 'E-Mail'] },
  qr: { title: 'Scannen Sie für ein individuelles Angebot', desc: 'Fügen Sie uns in Ihrem bevorzugten Netzwerk hinzu — Angebot und Exportplan innerhalb von 24 Stunden.', tip: 'Klicken Sie auf den QR-Code zum Vergrößern', back: 'Alle Codes', scan: 'Mit dem Handy scannen, um uns hinzuzufügen' },
  footer: { ctaTitle: 'Bereit für eine Zusammenarbeit?', ctaDesc: 'Nennen Sie uns Ihre Anforderungen und erhalten Sie innerhalb von 24 Stunden ein Angebot und Exportkonzept.', ctaBtn: 'Jetzt Angebot erhalten', quick: 'Schnellzugriff', business: 'Geschäftsbereiche', contact: 'Kontakt', rights: 'Alle Rechte vorbehalten.' },
}

export const translations: Record<Lang, Dict> = { zh, en, ru, ar, fr, es, pt, it, de }
