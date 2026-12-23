import { useState } from 'react'
import {
  CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_LINK,
  GITHUB_PROFILE_URL, LINKEDIN_URL,
} from '../config'

export function Header({ t, styles, theme, lang, onToggleTheme, onToggleLang, children }) {
  const es = lang === 'es'
  const [avatarError, setAvatarError] = useState(false)
  const print = () => window.print()
  return (
    <>
      <div style={styles.topBar} className="cv-top-bar">
        <a href="#" className="cv-wordmark" aria-label="Francisco Palacios Chaves">fp<span>.</span></a>
        <div className="cv-header-controls">
          <button type="button" onClick={onToggleTheme} aria-label={t.themeLabel} aria-pressed={theme === 'dark'} style={styles.toggleButton}>
            {theme === 'dark' ? '☾ ' + t.themeDark : '☀ ' + t.themeLight}
          </button>
          <button type="button" onClick={onToggleLang} aria-label={t.langLabel} style={styles.toggleButton}>{lang.toUpperCase()}</button>
          <button type="button" onClick={print} style={styles.pdfButton}>{es ? 'CV en PDF ↓' : 'PDF résumé ↓'}</button>
        </div>
      </div>
      {children}
      <header style={styles.header} className="cv-header cv-banner-header">
        <div className="cv-hero-main" style={styles.heroContent}>
          <div className="cv-intro-statement"><p className="cv-hero-promise">{es ? 'Entender. Crear. Enseñar.' : 'Understand. Create. Teach.'}</p>
          <p style={styles.subtitle} className="cv-hero-headline">{t.headline}</p></div>
          <div className="cv-intro-details"><p style={styles.heroSummary} className="cv-hero-summary">{t.heroSummary}</p>
          <div className="cv-hero-actions" style={styles.heroActions}>
            <a href="#docencia" className="cv-primary-action">{es ? 'Ver trayectoria' : 'Explore experience'} <span aria-hidden="true">↗</span></a>
            <a href="#contacto" className="cv-text-action">{es ? 'Hablemos' : 'Let’s talk'} <span aria-hidden="true">→</span></a>
          </div>
          <div className="cv-hero-social"><a className="cv-print-web" href="https://fpalacioschaves.github.io/cv-react/">CV web</a>
            <a href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <button type="button" onClick={print}>{es ? 'CV en PDF ↓' : 'PDF résumé ↓'}</button>
          </div>
          </div>
        </div>
        <aside className="cv-hero-side">
          <div className="cv-portrait-frame">
            {!avatarError ? <img src={import.meta.env.BASE_URL + "banner-0073.jpeg"} onError={() => setAvatarError(true)} alt={es ? 'Retrato con luz de atardecer' : 'Portrait in evening light'} width="6096" height="4064"/> : <div className="cv-avatar-fallback" aria-hidden="true">FP</div>}
          <p className="cv-hero-kicker">{es ? 'Málaga, España · Matemático · Docente FP TIC · Desarrollador web' : 'Málaga, Spain · Mathematician · IT educator · Web developer'}</p>
          <h1 className="cv-hero-name"><span>Francisco Palacios</span><span>Chaves</span></h1>
          </div>
          <div className="cv-hero-contact-card">
            <div className="cv-contact-location">{t.location}</div>
            <a href={CONTACT_PHONE_LINK}>{CONTACT_PHONE_DISPLAY}</a>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
        </aside>
      </header>
      <div className="cv-story-strip" aria-label={es ? "Mi trayectoria" : "My journey"}>
        <a href="#formacion"><small>01 / {es ? "El origen" : "The origin"}</small><strong>{es ? "Matemáticas" : "Mathematics"}</strong><span>↘</span></a>
        <a href="#programacion"><small>02 / {es ? "La práctica" : "The practice"}</small><strong>{es ? "Desarrollo" : "Development"}</strong><span>↘</span></a>
        <a href="#docencia"><small>03 / {es ? "El propósito" : "The purpose"}</small><strong>{es ? "Educación" : "Education"}</strong><span>↘</span></a>
      </div>
    </>
  )
}
