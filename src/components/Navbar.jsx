export function Navbar({
  styles,
  links,
  activeSection,
  isMobile,
  navOpen,
  onToggleNav,
  onNavClick,
  lang,
  scrolled,
}) {
  const navButtons = links.map((link, index) => (
    <button
      key={link.id}
      type="button"
      aria-current={activeSection === link.id ? 'location' : undefined}
      onClick={() => onNavClick(link.id)}
      style={{
        ...styles.navLink,
        ...(index > 0 ? styles.navLinkSecondary : null),
        ...(activeSection === link.id ? styles.navLinkActive : null),
      }}
    >
      {link.label}
    </button>
  ))

  return (
    <div
      className="cv-navigation"
      style={{
        ...styles.navBar,
        ...(scrolled ? styles.navBarScrolled : null),
      }}
    >
      <div
        style={{
          ...styles.navBarInner,
          justifyContent: isMobile ? 'flex-end' : 'center',
        }}
      >
        {isMobile ? (
          <button
            type="button"
            onClick={onToggleNav}
            aria-expanded={navOpen}
            style={styles.navToggleButton}
            aria-label={
              navOpen
                ? lang === 'es'
                  ? 'Cerrar menú'
                  : 'Close menu'
                : lang === 'es'
                  ? 'Abrir menú'
                  : 'Open menu'
            }
          >
            {navOpen ? '✕' : '☰'}
          </button>
        ) : (
          <nav aria-label={lang === 'es' ? 'Secciones' : 'Sections'} style={styles.nav}>{navButtons}</nav>
        )}
      </div>

      {isMobile && navOpen && <nav aria-label={lang === 'es' ? 'Secciones' : 'Sections'} style={styles.navMobile}>{navButtons}</nav>}
    </div>
  )
}
