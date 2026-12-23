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
          <div className="cv-credential-grid">
            {group.items.map(item => (
              <article className="cv-credential" key={item.title.es}>
                <p className="cv-credential-center">{item.center[lang]} {item.extra || ''}</p>
                <h4>{item.title[lang]}</h4>
              </article>
            ))}
          </div>
        </div>
      ))}
    </Section>
  )
}
