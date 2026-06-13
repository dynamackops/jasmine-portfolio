import { useEffect, useRef } from 'react'

const NAV_CONFIGS = {
  work:   { color: 'green', text: 'Book a strategy session →', mobileText: 'Book →', href: 'https://docs.google.com/forms/d/e/1FAIpQLSftRngfQ-IXqGqEDQP0GEWVemzxM9OpMB05Q-qyzlXGX_dWkg/viewform?usp=header' },
  give:   { color: 'amber', text: 'Visit Macknificient →', mobileText: 'Visit →', href: 'https://mackworldinc.org' },
  create: { color: 'terra', text: 'Work with me →', mobileText: 'Work with me →', scrollTo: 'create-ugc' },
  write:  { color: 'mauve', text: 'Read on Substack →', mobileText: 'Substack →', href: 'https://jazzygmack.substack.com' },
}

const navBtnStyle = {
  background: 'none', border: 'none', cursor: 'pointer',
  fontSize: '0.75rem', fontWeight: 400,
  letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)',
}

export default function Nav({ page, goTo }) {
  const navRef = useRef(null)

  useEffect(() => {
    if (navRef.current) navRef.current.classList.remove('scrolled')
    const handler = () => {
      navRef.current?.classList.toggle('scrolled', window.scrollY > 50)
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [page])

  const cfg = NAV_CONFIGS[page]

  return (
    <nav ref={navRef} id="main-nav">
      <button className="nav-logo" onClick={() => goTo('hub')}>Jasmine Mack</button>
      <div id="nav-right">
        <button className="nav-back-btn" onClick={() => goTo('hub')}>
          <span className="nav-text-full">← Back to the entrance</span>
          <span className="nav-text-short">← Back</span>
        </button>
        <a href="https://github.com/dynamackops" target="_blank" rel="noreferrer" className="nav-follow">GitHub</a>
        {cfg?.href ? (
          <a href={cfg.href} target="_blank" rel="noreferrer" className={`nav-cta-btn ${cfg.color}`}>
            <span className="nav-text-full">{cfg.text}</span>
            <span className="nav-text-short">{cfg.mobileText || cfg.text}</span>
          </a>
        ) : cfg?.scrollTo ? (
          <button onClick={() => document.getElementById(cfg.scrollTo)?.scrollIntoView({ behavior: 'smooth' })} className={`nav-cta-btn ${cfg.color}`}>
            <span className="nav-text-full">{cfg.text}</span>
            <span className="nav-text-short">{cfg.mobileText || cfg.text}</span>
          </button>
        ) : null}
      </div>
    </nav>
  )
}
