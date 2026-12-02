import { useLang, LANGUAGES } from '../context/LanguageContext'

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLang()

  return (
    <div className="lang-switch" role="group" aria-label={t.ui.language}>
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          className={lang === l.code ? 'active' : ''}
          aria-pressed={lang === l.code}
          onClick={() => setLang(l.code)}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}
