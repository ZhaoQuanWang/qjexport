/**
 * 网站全部可替换内容集中在这里。
 * 图片路径统一指向 public/images/ 下的占位图，后期把真实图片放进对应目录、同名覆盖即可。
 */

export const brand = {
  nameZh: '青岛瑔璟国际贸易有限公司',
  nameEn: 'QINGDAO QUANJING INTERNATIONAL TRADE CO., LTD.',
  nameEnShort: 'QUANJING INTERNATIONAL TRADE',
  shortName: '瑔璟国际贸易',
  logo: `${import.meta.env.BASE_URL}images/brand/logo-mark.webp`,
  slogan: '中国好车，驶向世界',
  description: '专业汽车出口服务商，为全球客户提供新车、二手车、摩托车、商用车及配件的一站式采购与出口解决方案。',
}

export const navItems = [
  { label: '首页', href: '#home' },
  { label: '公司简介', href: '#about' },
  { label: '购车流程', href: '#process' },
  { label: '车辆展示', href: '#cars' },
  { label: '汽车配件', href: '#parts' },
  { label: '行业新闻', href: '#news' },
  { label: '联系我们', href: '#contact' },
]

export const hero = {
  images: [`${import.meta.env.BASE_URL}images/hero/hero-01.webp`, `${import.meta.env.BASE_URL}images/hero/hero-02.webp`],
  title: '让每一辆车，安全抵达世界任何角落',
  subtitle: '新车 · 二手车 · 摩托车 · 商用车 —— 一站式采购、检测、报关、物流服务',
}

export const about = {
  images: [`${import.meta.env.BASE_URL}images/company/company-01.webp`, `${import.meta.env.BASE_URL}images/company/company-02.webp`],
  title: '关于我们',
  paragraphs: [
    '我们深耕汽车出口领域多年，业务覆盖东南亚、中东、非洲、俄罗斯及中亚、南美等市场，为海外经销商、进口商及个人买家提供可靠的车辆与配件供应。',
    '从车源筛选、专业检测、发票开具、货款支付，到口岸出境、国际物流与全套文件处理，我们打通每一个环节，让跨境购车简单、透明、可信赖。',
  ],
  stats: [
    { value: '50+', label: '覆盖国家与地区' },
    { value: '3000+', label: '累计出口车辆' },
    { value: '10年+', label: '行业经验' },
    { value: '24h', label: '快速响应咨询' },
  ],
}

/** 购车的 6 个步骤（按用户指定的顺序） */
export const purchaseSteps = [
  {
    title: '车辆检查',
    desc: '对车况、手续、配置进行专业检测，出具透明检测报告。',
    icon: 'check',
  },
  {
    title: '开具发票',
    desc: '确认订单后开具正规商业发票，明确价格与交易条款。',
    icon: 'receipt',
  },
  {
    title: '支付货款',
    desc: '支持安全便捷的国际支付方式，资金流程清晰可追溯。',
    icon: 'wallet',
  },
  {
    title: '口岸出境',
    desc: '专业团队办理报关、商检等手续，高效完成口岸通关。',
    icon: 'port',
  },
  {
    title: '物流运输',
    desc: '根据目的港安排海运或陆运全程跟踪，保障车辆安全抵达。',
    icon: 'ship',
  },
  {
    title: '文件处理',
    desc: '交付提单、原产地证等全套出口文件，协助完成清关上牌。',
    icon: 'file',
  },
]

export type CarCategory = {
  id: string
  name: string
  desc: string
  images: string[]
}

export const carCategories: CarCategory[] = [
  {
    id: 'new',
    name: '新车',
    desc: '原厂正品，品质保障，最新车型一站选购。',
    images: [
      `${import.meta.env.BASE_URL}images/cars/new/new-01.webp`,
      `${import.meta.env.BASE_URL}images/cars/new/new-02.webp`,
      `${import.meta.env.BASE_URL}images/cars/new/new-03.webp`,
      `${import.meta.env.BASE_URL}images/cars/new/new-04.webp`,
    ],
  },
  {
    id: 'used',
    name: '二手车',
    desc: '严格车况检测，价格透明，高性价比之选。',
    images: [
      `${import.meta.env.BASE_URL}images/cars/used/used-01.webp`,
      `${import.meta.env.BASE_URL}images/cars/used/used-02.webp`,
      `${import.meta.env.BASE_URL}images/cars/used/used-03.webp`,
      `${import.meta.env.BASE_URL}images/cars/used/used-04.webp`,
    ],
  },
  {
    id: 'motorcycle',
    name: '摩托车',
    desc: '涵盖街车、跑车与越野车型，满足多样需求。',
    images: [
      `${import.meta.env.BASE_URL}images/cars/motorcycle/moto-01.webp`,
      `${import.meta.env.BASE_URL}images/cars/motorcycle/moto-02.webp`,
      `${import.meta.env.BASE_URL}images/cars/motorcycle/moto-03.webp`,
    ],
  },
  {
    id: 'commercial',
    name: '商用车',
    desc: '卡车、客车与工程车辆，助力海外商业运营。',
    images: [
      `${import.meta.env.BASE_URL}images/cars/commercial/com-01.webp`,
      `${import.meta.env.BASE_URL}images/cars/commercial/com-02.webp`,
      `${import.meta.env.BASE_URL}images/cars/commercial/com-03.webp`,
    ],
  },
]

export const parts = {
  title: '汽车配件',
  desc: '原厂及优质副厂配件，覆盖主流车型，稳定供应、快速发运。',
  images: [
    `${import.meta.env.BASE_URL}images/parts/parts-01.webp`,
    `${import.meta.env.BASE_URL}images/parts/parts-02.webp`,
    `${import.meta.env.BASE_URL}images/parts/parts-03.webp`,
    `${import.meta.env.BASE_URL}images/parts/parts-04.webp`,
  ],
  items: [
    { name: '动力系统', desc: '发动机、变速箱及传动部件' },
    { name: '底盘部件', desc: '悬挂、刹车、转向系统' },
    { name: '车身附件', desc: '灯具、保险杠、内外饰' },
    { name: '易损件', desc: '滤清器、轮胎、电池等' },
  ],
}

export const news = [
  {
    date: '2026-11-18',
    title: '中国汽车出口持续升温，新能源车型占比稳步提升',
    summary: '最新行业数据显示，中国汽车出口规模继续保持增长，新能源与智能化车型在海外市场接受度不断提高。',
    image: `${import.meta.env.BASE_URL}images/news/news-01.webp`,
  },
  {
    date: '2026-11-10',
    title: '跨境购车指南：出口流程中的文件与注意事项',
    summary: '从商业发票到提单、原产地证，一文梳理汽车出口各环节所需文件，帮助买家提前做好准备。',
    image: `${import.meta.env.BASE_URL}images/news/news-02.webp`,
  },
  {
    date: '2026-11-02',
    title: '二手车出口新规解读：检测与合规要求更新',
    summary: '解读最新二手车出口政策，重点关注车辆检测标准、手续合规与目的国准入要求。',
    image: `${import.meta.env.BASE_URL}images/news/news-03.webp`,
  },
]

/**
 * 联系方式（真实信息），全站（9 种语言）自动同步。
 * 修改时只需改这里：phone 显示号码、email 业务邮箱、social 各渠道展示值与跳转链接。
 */
export const contact = {
  title: '联系我们',
  desc: '扫码添加我们的社媒账号，24 小时内获取专属报价与出口方案。',
  phone: '+7 965 098 64 63',
  email: 'fengzhanbingning@gmail.com',
  address: '中国 · 青岛',
  social: [
    { label: 'WhatsApp', icon: 'whatsapp', value: '+7 965 098 64 63', href: 'https://wa.me/79650986463' },
    { label: '微信 WeChat', icon: 'wechat', value: 'w9650986463', href: '#' },
    { label: '邮箱 Email', icon: 'email', value: 'fengzhanbingning@gmail.com', href: 'mailto:fengzhanbingning@gmail.com' },
  ],
}

/**
 * 社媒二维码：点击任意二维码均弹出对应大图，方便客户直接扫码，不跳转外部链接。
 * 「获取报价」弹窗与「联系我们」区块共用同一份数据。
 */
export const qrCodes = [
  { id: 'whatsapp', label: 'WhatsApp', image: `${import.meta.env.BASE_URL}images/qr/WhatsApp.webp` },
  { id: 'wechat', label: 'WeChat', image: `${import.meta.env.BASE_URL}images/qr/WeChat.webp` },
  { id: 'youtube', label: 'YouTube', image: `${import.meta.env.BASE_URL}images/qr/YouTube.webp` },
  { id: 'instagram', label: 'Instagram', image: `${import.meta.env.BASE_URL}images/qr/Instagram.webp` },
  { id: 'telegram', label: 'Telegram', image: `${import.meta.env.BASE_URL}images/qr/telegram.webp` },
]

export const footer = {
  copyright: `© 2026 ${brand.nameZh}. 保留所有权利.`,
}
