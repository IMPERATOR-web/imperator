import { createContext, useContext, useEffect, useState } from 'react'
import tj from '../i18n/tj'
import ru from '../i18n/ru'
import en from '../i18n/en'

export const LANGUAGES = [
  { code: 'tj', label: 'TJ', htmlLang: 'tg' },
  { code: 'ru', label: 'RU', htmlLang: 'ru' },
  { code: 'en', label: 'EN', htmlLang: 'en' },
]

const dictionaries = { tj, ru, en }
const LanguageContext = createContext(null)

function getInitialLang() {
  const saved = localStorage.getItem('lang')
  return dictionaries[saved] ? saved : 'tj'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang)

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = LANGUAGES.find((l) => l.code === lang).htmlLang
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLang = () => useContext(LanguageContext)
