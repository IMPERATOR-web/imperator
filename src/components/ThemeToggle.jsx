import { useTheme } from '../context/ThemeContext'
import { useLang } from '../context/LanguageContext'
import { Sun, Moon } from './Icons'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLang()
  const label = theme === 'light' ? t.ui.darkMode : t.ui.lightMode

  return (
    <button className="icon-btn" onClick={toggleTheme} aria-label={label} title={label}>
      {theme === 'light' ? <Moon /> : <Sun />}
    </button>
  )
}
