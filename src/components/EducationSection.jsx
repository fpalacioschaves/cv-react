import { Section } from './Section'

export function EducationSection({ t, styles, lang, education }) {
  const es = lang === 'es'
  const groups = [
    { title: es ? 'Formación académica' : 'Academic education', items: education.slice(0,3) },
    { title: es ? 'Formación complementaria' : 'Continuing education', items: education.slice(3) },
  ]
  return (
    <Section id="formacion" title={t.educationTitle} styles={styles}>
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
