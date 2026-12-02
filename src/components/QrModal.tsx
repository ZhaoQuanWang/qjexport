import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { ArrowLeft, X } from 'lucide-react'
import { qrCodes } from '@/data/site'
import { useLanguage } from '@/i18n/LanguageContext'

type QrCtx = {
  openQr: () => void
  openQrImage: (id: string) => void
}
const QrContext = createContext<QrCtx | null>(null)

/** 全局二维码弹窗：报价按钮唤起全部；点击任意二维码切换到该码大图，方便直接扫码 */
export function QrModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)

  const openQr = useCallback(() => {
    setActiveId(null)
    setOpen(true)
  }, [])
  const openQrImage = useCallback((id: string) => {
    setActiveId(id)
    setOpen(true)
  }, [])
  const showAll = useCallback(() => setActiveId(null), [])
  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, close])

  return (
    <QrContext.Provider value={{ openQr, openQrImage }}>
      {children}
      {open && <QrModal activeId={activeId} onSelect={setActiveId} onShowAll={showAll} onClose={close} />}
    </QrContext.Provider>
  )
}

export function useQrModal() {
  const ctx = useContext(QrContext)
  if (!ctx) throw new Error('useQrModal must be used within QrModalProvider')
  return ctx
}

type ModalProps = {
  activeId: string | null
  onSelect: (id: string) => void
  onShowAll: () => void
  onClose: () => void
}

function QrModal({ activeId, onSelect, onShowAll, onClose }: ModalProps) {
  const { t, rtl } = useLanguage()
  const current = qrCodes.find((q) => q.id === activeId)

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/70 p-3 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      dir={rtl ? 'rtl' : undefined}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/70 bg-white p-6 shadow-2xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.qr.title}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>

        {current ? (
          /* 单张二维码大图：占满可用宽度，方便手机直接扫码 */
          <div className="flex flex-col items-center text-center">
            {activeId && (
              <button
                type="button"
                onClick={onShowAll}
                className="mb-5 inline-flex items-center gap-1.5 self-start text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
                {t.qr.back}
              </button>
            )}
            <h2 id="qr-modal-title" className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              {current.label}
            </h2>
            <p className="mt-2 text-sm text-slate-500">{t.qr.scan}</p>
            <img
              src={current.image}
              alt={current.label}
              className="mx-auto mt-6 w-full max-w-[520px] rounded-xl bg-white object-contain p-2 shadow-lg"
            />
          </div>
        ) : (
          /* 全部二维码：点击任意一张切换到大图 */
          <>
            <div className="text-center">
              <h2 id="qr-modal-title" className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
                {t.qr.title}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">{t.qr.desc}</p>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
              {qrCodes.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onSelect(q.id)}
                  className="group flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50/70 p-3 transition-all hover:-translate-y-1 hover:border-blue-500/50 sm:p-4"
                >
                  <img
                    src={q.image}
                    alt={q.label}
                    className="aspect-square w-full max-w-[190px] rounded-lg bg-white object-contain p-1 shadow-sm transition-transform group-hover:scale-[1.03]"
                  />
                  <span className="mt-3 text-sm font-bold text-slate-900">{q.label}</span>
                </button>
              ))}
            </div>

            <p className="mt-6 text-center text-xs text-slate-400">{t.qr.tip}</p>
          </>
        )}
      </div>
    </div>
  )
}

/** 供非弹窗组件复用：任意二维码缩略图的点击处理 */
export function useQrImageOpener() {
  const { openQrImage } = useQrModal()
  return openQrImage
}
