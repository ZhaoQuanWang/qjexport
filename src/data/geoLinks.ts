import type { Lang } from '@/i18n/translations'

/** 首页/页脚的 FAQ 与进口指南入口文案（9 语言）。 */
export const geoLinks: Record<Lang, {
  eyebrow: string
  faqTitle: string
  faqDesc: string
  guideTitle: string
  guideDesc: string
  open: string
}> = {
  zh: {
    eyebrow: 'Buyer Guides',
    faqTitle: '常见问题解答',
    faqDesc: '费用、文件、运输、付款、车况——直接回答海外买家最关心的 10 个问题。',
    guideTitle: '从中国进口汽车完整指南',
    guideDesc: '六步流程、所需文件、时效与关键数据，一页讲清跨境购车。',
    open: '查看指南',
  },
  en: {
    eyebrow: 'Buyer Guides',
    faqTitle: 'Frequently Asked Questions',
    faqDesc: 'Costs, documents, shipping, payment and vehicle condition — 10 questions answered directly.',
    guideTitle: 'How to Import a Car from China',
    guideDesc: 'A complete six-step guide with documents, timelines and key numbers for cross-border buyers.',
    open: 'Read guide',
  },
  ru: {
    eyebrow: 'Руководства покупателя',
    faqTitle: 'Частые вопросы',
    faqDesc: 'Расходы, документы, доставка, оплата и состояние авто — прямые ответы на 10 вопросов.',
    guideTitle: 'Как импортировать авто из Китая',
    guideDesc: 'Полное руководство из 6 шагов: документы, сроки и ключевые цифры для покупателя.',
    open: 'Читать',
  },
  ar: {
    eyebrow: 'أدلة المشتري',
    faqTitle: 'الأسئلة الشائعة',
    faqDesc: 'التكاليف والمستندات والشحن والدفع وحالة السيارة — إجابات مباشرة على 10 أسئلة.',
    guideTitle: 'دليل استيراد السيارات من الصين',
    guideDesc: 'دليل كامل من 6 خطوات مع المستندات والمدد والأرقام الأساسية للمشترين.',
    open: 'اقرأ الدليل',
  },
  fr: {
    eyebrow: 'Guides acheteurs',
    faqTitle: 'Questions fréquentes',
    faqDesc: 'Coûts, documents, transport, paiement et état du véhicule — 10 questions, des réponses directes.',
    guideTitle: 'Comment importer une voiture de Chine',
    guideDesc: 'Un guide complet en 6 étapes avec documents, délais et chiffres clés pour les acheteurs.',
    open: 'Lire le guide',
  },
  es: {
    eyebrow: 'Guías del comprador',
    faqTitle: 'Preguntas frecuentes',
    faqDesc: 'Costes, documentos, envío, pago y estado del vehículo: 10 preguntas con respuestas directas.',
    guideTitle: 'Cómo importar un coche de China',
    guideDesc: 'Una guía completa en 6 pasos con documentos, plazos y cifras clave para compradores.',
    open: 'Leer guía',
  },
  pt: {
    eyebrow: 'Guias do comprador',
    faqTitle: 'Perguntas frequentes',
    faqDesc: 'Custos, documentos, envio, pagamento e estado do veículo: 10 perguntas com respostas diretas.',
    guideTitle: 'Como importar um carro da China',
    guideDesc: 'Um guia completo em 6 passos com documentos, prazos e números-chave para compradores.',
    open: 'Ler guia',
  },
  it: {
    eyebrow: 'Guide dell’acquirente',
    faqTitle: 'Domande frequenti',
    faqDesc: 'Costi, documenti, spedizione, pagamento e stato del veicolo: 10 domande con risposte dirette.',
    guideTitle: 'Come importare un’auto dalla Cina',
    guideDesc: 'Una guida completa in 6 passi con documenti, tempi e cifre chiave per gli acquirenti.',
    open: 'Leggi la guida',
  },
  de: {
    eyebrow: 'Käufer-Leitfäden',
    faqTitle: 'Häufig gestellte Fragen',
    faqDesc: 'Kosten, Dokumente, Versand, Zahlung und Fahrzeugzustand — 10 Fragen, direkte Antworten.',
    guideTitle: 'Auto aus China importieren',
    guideDesc: 'Ein kompletter 6-Schritte-Leitfaden mit Dokumenten, Fristen und wichtigen Zahlen.',
    open: 'Leitfaden lesen',
  },
}
