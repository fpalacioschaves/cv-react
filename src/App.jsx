import { useEffect, useState } from 'react'
import emailjs from '@emailjs/browser'

import {
  GITHUB_USERNAME,
  VITE_EMAILJS_SERVICE_ID,
  VITE_EMAILJS_TEMPLATE_ID,
  VITE_EMAILJS_PUBLIC_KEY,
} from './config'
import { NAV_LINKS } from './data/navLinks'
import { teachingExperience, devExperience } from './data/experience'
import { education } from './data/education'
import { skills } from './data/skills'
import { offers } from './data/offers'
import { featuredProjects } from './data/projects'
import { TEXT } from './data/text'
import { createStyles } from './styles/createStyles'
import { Header } from './components/Header'
import { Navbar } from './components/Navbar'
import { ProfileSection } from './components/ProfileSection'
import { OffersSection } from './components/OffersSection'
import { ExperienceSection } from './components/ExperienceSection'
import { ProjectsSection } from './components/ProjectsSection'
import { EducationSection } from './components/EducationSection'
import { SkillsSection } from './components/SkillsSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

const FEATURED_REPO_NAMES = new Set(featuredProjects.map((project) => project.id))

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light'
    return window.localStorage.getItem('cv-theme-v2') === 'dark' ? 'dark' : 'light'
  })

  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'es'
    return window.localStorage.getItem('lang') === 'en' ? 'en' : 'es'
  })

  const [latestProjects, setLatestProjects] = useState([])
  const [showToTop, setShowToTop] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('perfil')
  const [navOpen, setNavOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.innerWidth < 1000
  })

  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [contactStatus, setContactStatus] = useState(null)

  const styles = createStyles(theme)
  const t = TEXT[lang]
  const offersText = offers[lang]
  const navLinks = [...NAV_LINKS[lang].slice(0,-1), { id: "cognalia", label: "Cognalia" }, ...NAV_LINKS[lang].slice(-1)]

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('cv-theme-v2', theme)
  }, [theme])

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    const controller = new AbortController()

    async function fetchRepos() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=8`,
          { signal: controller.signal },
        )

        if (!res.ok) return
        const data = await res.json()

        const mapped = data
          .filter((repo) => !FEATURED_REPO_NAMES.has(repo.name) && !/^(bancalia|safa[-_ ]?twin)([-_].*)?$/i.test(repo.name) && !repo.fork && !repo.archived && repo.name !== GITHUB_USERNAME)
          .slice(0, 4)
          .map((repo) => ({
            id: repo.id,
            name: repo.name,
            description: repo.description,
            url: repo.html_url,
            language: repo.language,
          }))

        setLatestProjects(mapped)
      } catch {
        // Si la API de GitHub falla, se mantiene la sección de destacados.
      }
    }

    fetchRepos()
    return () => controller.abort()
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return

    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 80)
      setShowToTop(y > 420)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return

    const handleResize = () => {
      const mobile = window.innerWidth < 1000
      setIsMobile(mobile)
      if (!mobile) setNavOpen(false)
    }

    window.addEventListener('resize', handleResize)
    handleResize()

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visibleEntries[0]) {
          setActiveSection(visibleEntries[0].target.id)
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    )

    navLinks.forEach((link) => {
      const el = document.getElementById(link.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [navLinks])

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return
    }

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    if (reducedMotion) return

    document.documentElement.classList.add('reveal-enabled')

    const revealElements = Array.from(document.querySelectorAll('.cv-reveal, .cv-reveal-card'))
    if (revealElements.length === 0) return

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObserver.unobserve(entry.target)
          }
        })
      },
      {
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.12,
      },
    )

    revealElements.forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${(index % 6) * 55}ms`)

      const rect = element.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.92) {
        element.classList.add('is-visible')
      } else {
        revealObserver.observe(element)
      }
    })

    return () => revealObserver.disconnect()
  }, [lang, latestProjects.length])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  const toggleLang = () => setLang((prev) => (prev === 'es' ? 'en' : 'es'))

  const handleNavClick = (sectionId) => {
    const el = document.getElementById(sectionId)
    if (!el) return

    const navOffset = (document.querySelector('.cv-navigation')?.offsetHeight || 64) + 18
    const rect = el.getBoundingClientRect()
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop
    const targetY = rect.top + scrollTop - navOffset

    window.scrollTo({ top: targetY, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    setActiveSection(sectionId)
    if (isMobile) setNavOpen(false)
  }

  const handleContactChange = (event) => {
    const { name, value } = event.target
    setContactData((prev) => ({ ...prev, [name]: value }))

    if (contactStatus && contactStatus !== 'sending') {
      setContactStatus(null)
    }
  }

  const handleContactSubmit = async (event) => {
    event.preventDefault()

    const name = contactData.name.trim()
    const email = contactData.email.trim()
    const message = contactData.message.trim()

    if (!name || !email || !message) {
      setContactStatus('missing')
      return
    }

    if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) {
      setContactStatus('config')
      return
    }

    setContactStatus('sending')

    try {
      await emailjs.send(
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          reply_to: email,
          message,
        },
        VITE_EMAILJS_PUBLIC_KEY,
      )

      setContactData({ name: '', email: '', message: '' })
      setContactStatus('sent')
    } catch (err) {
      console.error(err)
      setContactStatus('error')
    }
  }

  return (
    <div style={styles.app} className="cv-app" data-theme={theme}>
      <a className="skip-link" href="#contenido-principal">
        {lang === 'es' ? 'Saltar al contenido' : 'Skip to content'}
      </a>

      <div style={styles.layout} className="cv-layout">
        <Header
          t={t}
          styles={styles}
          theme={theme}
          lang={lang}
          onToggleTheme={toggleTheme}
          onToggleLang={toggleLang}
        >
          <Navbar
            styles={styles}
            links={navLinks}
            activeSection={activeSection}
            isMobile={isMobile}
            navOpen={navOpen}
            onToggleNav={() => setNavOpen((open) => !open)}
            onNavClick={handleNavClick}
            lang={lang}
            scrolled={scrolled}
          />
        </Header>

        <main id="contenido-principal" tabIndex="-1">
          <ProfileSection t={t} styles={styles} />
          <OffersSection offersText={offersText} styles={styles} />
          <ExperienceSection
            id="docencia"
            title={t.teachingTitle}
            items={teachingExperience}
            styles={styles}
            lang={lang}
          />
          <ExperienceSection
            id="programacion"
            title={t.devTitle}
            items={devExperience}
            styles={styles}
            lang={lang}
          />
          <ProjectsSection
            t={t}
            styles={styles}
            lang={lang}
            featuredProjects={featuredProjects}
            latestProjects={latestProjects}
          />
          <section id="cognalia" className="cv-cognalia">
            <h2>Cognalia.</h2>
            <p style={styles.paragraph}>{lang === 'es' ? 'Proyecto educativo que impulso junto a Alberto para acercar la inteligencia artificial y la tecnología a profesionales, docentes, empresas y centros educativos mediante formación práctica y responsable.' : 'An educational initiative I develop alongside Alberto to make AI and technology accessible to professionals, teachers, businesses and schools through practical, responsible training.'}</p>
            <div className="cv-offers-grid cv-cognalia-grid">
              {(lang === 'es' ? [
                ['01', 'Cursos de inteligencia artificial', 'Autor de formación sobre ChatGPT, Copilot en Excel, asistentes y agentes con Gemini y Botpress, automatización, seguridad y privacidad e IA aplicada a la docencia.'],
                ['02', 'Cognalia Pills', 'Microaprendizaje gratuito mediante contenidos breves sobre prompting, aprendizaje con IA y sesgos, con aplicaciones prácticas.'],
                ['03', 'Recursos y herramientas', 'Guías, plantillas de prompts, materiales prácticos, Prompt Builder y artículos para aplicar la tecnología con criterio.'],
                ['04', 'Formación para organizaciones', 'Propuestas online y presenciales adaptadas a las necesidades de empresas, instituciones y centros educativos.']
              ] : [
                ['01', 'Artificial intelligence courses', 'Author of courses on ChatGPT, Copilot in Excel, Gemini and Botpress agents, automation, security and privacy, and AI for educators.'],
                ['02', 'Cognalia Pills', 'Free microlearning on prompting, learning with AI and bias, with practical applications.'],
                ['03', 'Resources and tools', 'Guides, prompt templates, practical materials, Prompt Builder and articles.'],
                ['04', 'Training for organisations', 'Online and in-person training tailored to businesses, institutions and schools.']
              ]).map(([number,title,description]) => <article className="cv-offer-card" key={number}><span className="cv-offer-index">{number}</span><div>{title}</div><p>{description}</p></article>)}
            </div>
            <a href="https://cognalia.es/" target="_blank" rel="noreferrer">{lang === 'es' ? 'Visitar Cognalia' : 'Explore Cognalia'} ↗</a>
            <a href="https://cognalia.es/cursos/" target="_blank" rel="noreferrer">{lang === 'es' ? 'Consultar cursos' : 'Browse courses'} ↗</a>
          </section>
          <EducationSection t={t} styles={styles} lang={lang} education={education} />
          <SkillsSection t={t} styles={styles} lang={lang} skills={skills} />
          <ContactSection
            t={t}
            styles={styles}
            lang={lang}
            contactData={contactData}
            contactStatus={contactStatus}
            onContactChange={handleContactChange}
            onContactSubmit={handleContactSubmit}
          />
        </main>

        <Footer t={t} styles={styles} />

        {showToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
            style={styles.toTopButton}
            aria-label={lang === 'es' ? 'Volver arriba' : 'Back to top'}
          >
            ↑ {lang === 'es' ? 'Arriba' : 'Top'}
          </button>
        )}
      </div>
    </div>
  )
}
