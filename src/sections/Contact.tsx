import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { contact, qrCodes } from '@/data/site'
import { useLanguage } from '@/i18n/LanguageContext'
import { useQrModal } from '@/components/QrModal'

const iconMap: Record<string, typeof Phone> = {
  whatsapp: MessageCircle,
  wechat: MessageCircle,
  email: Mail,
  phone: Phone,
  facebook: MessageCircle,
  instagram: Send,
}

export function Contact() {
  const { t } = useLanguage()
  const { openQr, openQrImage } = useQrModal()

  return (
    <section id="contact" className="border-t border-slate-200 bg-white/60 py-28 sm:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} desc={t.contact.desc} />

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {/* 联系方式卡片 */}
          <div className="space-y-4">
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-600/40 bg-blue-500/10 text-blue-600">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">{t.contact.phone}</div>
                  <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="mt-1 block text-base font-medium text-slate-900 hover:text-blue-600" dir="ltr">
                    {contact.phone}
                  </a>
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-600/40 bg-blue-500/10 text-blue-600">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">{t.contact.email}</div>
                  <a href={`mailto:${contact.email}`} className="mt-1 block text-base font-medium text-slate-900 hover:text-blue-600" dir="ltr">
                    {contact.email}
                  </a>
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-600/40 bg-blue-500/10 text-blue-600">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">{t.contact.address}</div>
                  <div className="mt-1 text-base font-medium text-slate-900">{contact.address}</div>
                </div>
              </div>
            </div>

            {/* 快速联系渠道 */}
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="mb-4 text-sm font-semibold text-slate-900">{t.contact.socialTitle}</div>
              <div className="space-y-3">
                {contact.social.map((s) => {
                  const Icon = iconMap[s.icon] ?? Send
                  return (
                    <a
                      key={s.label}
                      href={s.href === '#' ? undefined : s.href}
                      target={s.href.startsWith('http') ? '_blank' : undefined}
                      rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                      onClick={s.href === '#' ? openQr : undefined}
                      className="group flex items-center gap-3 rounded-md text-sm transition-colors hover:text-blue-600"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="shrink-0 font-medium text-slate-800">{s.label}</span>
                      <span className="ml-auto min-w-0 break-all text-right text-[11px] leading-tight text-slate-500" dir="ltr">{s.value}</span>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          {/* 二维码展示区 */}
          <div className="rounded-lg border border-slate-200 bg-white/80 p-7 lg:col-span-2">
            <h3 className="text-lg font-bold text-slate-900">{t.qr.title}</h3>
            <p className="mt-2 text-sm text-slate-500">{t.qr.desc}</p>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
              {qrCodes.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => openQrImage(q.id)}
                  className="group flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50/70 p-3 transition-all hover:-translate-y-1 hover:border-blue-500/50 sm:p-4"
                >
                  <img
                    src={q.image}
                    alt={q.label}
                    className="aspect-square w-full max-w-[190px] rounded-lg bg-white object-contain p-1 shadow-sm transition-transform duration-200 group-hover:scale-[1.04]"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="mt-3 text-sm font-bold text-slate-900">{q.label}</span>
                </button>
              ))}
            </div>
            <p className="mt-6 text-center text-xs text-slate-400">{t.qr.tip}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
