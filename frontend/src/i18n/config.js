import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import es from './es.json'
import en from './en.json'
import pt from './pt.json'

i18n.use(initReactI18next).init({
  resources: { es: { t: es }, en: { t: en }, pt: { t: pt } },
  lng: localStorage.getItem('scm_idioma') || 'es',
  fallbackLng: 'es',
  defaultNS: 't',
  interpolation: { escapeValue: false },
})

export const cambiarIdioma = (lng) => {
  localStorage.setItem('scm_idioma', lng)
  i18n.changeLanguage(lng)
}

export default i18n