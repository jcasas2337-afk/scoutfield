import { useState } from 'react'
import { getAutoApprove, setAutoApprove } from '../settings.js'
import { useLang, LANGS } from '../i18n.jsx'

function Toggle({ checked, onChange }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      role="switch"
      aria-checked={checked}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 ${
        checked ? 'bg-primary-600' : 'bg-gray-300'
      }`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-0.5'
        }`}
      />
    </button>
  )
}

export default function Settings() {
  const { t, lang, setLang } = useLang()
  const [autoApprove, setAuto] = useState(getAutoApprove())

  const toggleAuto = (v) => {
    setAuto(v)
    setAutoApprove(v)
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">{t('set_title')}</h1>
        <p className="text-gray-500 text-sm mb-6">{t('set_subtitle')}</p>

        <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100 mb-4">
          <div className="px-5 py-4">
            <h2 className="font-semibold text-gray-900 text-sm">{t('set_conexiones')}</h2>
          </div>
          <div className="px-5 py-4 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-900">{t('set_autoTitle')}</p>
              <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{t('set_autoDesc')}</p>
            </div>
            <Toggle checked={autoApprove} onChange={toggleAuto} />
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
          <div className="px-5 py-4">
            <h2 className="font-semibold text-gray-900 text-sm">{t('set_idioma')}</h2>
          </div>
          <div className="px-5 py-4">
            <p className="text-xs text-gray-500 mb-3 leading-relaxed">{t('set_idiomaDesc')}</p>
            <div className="flex flex-wrap gap-2">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`flex items-center gap-2 text-sm rounded border px-3 py-1.5 transition-colors ${
                    lang === l.code ? 'border-primary-400 bg-primary-50 text-primary-700 font-medium' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span className="text-base">{l.flag}</span> {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-4">
          {autoApprove ? t('set_autoOn') : t('set_autoOff')}
        </p>
      </div>
    </div>
  )
}
