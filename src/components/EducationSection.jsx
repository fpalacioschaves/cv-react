import { Section } from './Section'

export function EducationSection({ t, styles, lang, education }) {
  const es = lang === 'es'
  const groups = [
    { title: es ? 'Formación académica' : 'Academic education', items: education.slice(0,3) },
    { title: es ? 'Formación complementaria' : 'Continuing education', items: education.slice(3) },
  ]
  return (
    <Section id="formacion" title={t.educationTitle} styles={styles}>
      <p style={{ ...styles.paragraph, marginBottom: "1.15rem" }}>{es ? "Mi formación combina una base universitaria en Matemáticas y Estadística, preparación pedagógica y actualización continua en desarrollo de software, gestión e inteligencia artificial." : "My education combines a university background in Mathematics and Statistics, teacher training and ongoing professional development in software, management and artificial intelligence."}</p>
      {groups.map(group => (
        <div className="cv-credential-group" key={group.title}>
          <h3>{group.title}</h3>
          <div className="cv-offers-grid">
            {group.items.map(item => (
              <article className="cv-offer-card" style={styles.quickFact} key={item.title.es}>
                <div style={styles.offersTitle}>{item.title[lang]}</div>
                <p style={styles.paragraph}>{item.center[lang]} {item.extra || ''}</p>
              </article>
            ))}
          </div>
        </div>
      ))}
    </Section>
  )
}
