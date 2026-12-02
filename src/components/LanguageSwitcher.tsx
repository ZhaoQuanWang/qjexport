import { useEffect, useRef, useState } from 'react'
import { Globe, Check } from 'lucide-react'
import { useLanguage } from '@/i18n/LanguageContext'
import { languages } from '@/i18n/translations'

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const current = languages.find((l) => l.code === lang) ?? languages[0]

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Switch language"
        aria-expanded={open}
        className={`inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-700 ${
          compact ? 'px-2.5 py-2 text-[11px] sm:px-3 sm:py-2 sm:text-sm' : 'px-3 py-2 text-sm'
        }`}
      >
        <Globe className={compact ? 'h-3.5 w-3.5 sm:h-4 sm:w-4' : 'h-4 w-4'} />
        <span className="max-w-[72px] truncate font-medium sm:max-w-none">{current.native}</span>
        <svg className="h-3 w-3 opacity-60" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="lang-dropdown absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white py-1.5 shadow-xl shadow-slate-300/50">
          <div className="max-h-72 overflow-y-auto">
            {languages.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => { setLang(l.code); setOpen(false) }}
                className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-sm transition-colors hover:bg-blue-50 ${
                  l.code === lang ? 'font-semibold text-blue-700' : 'text-slate-600'
                }`}
              >
                <span className="flex flex-col">
                  <span>{l.native}</span>
                  <span className="text-[11px] text-slate-400">{l.label}</span>
                </span>
                {l.code === lang && <Check className="h-4 w-4 text-blue-600" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
