import { useState, useEffect } from 'react'
import Guestbook from './Guestbook'
import AboutPanel from './AboutPanel'

let welcomeShown = false

const DOORS = [
  {
    id: 'work',
    label: 'Work & AI',
    desc: 'Fractional ops, AI automation & security consulting. I build the systems your business has been missing.',
    tags: ['n8n', 'Automation', 'Fractional Ops'],
    pos: { left: '13%', top: '18%', width: '13%', height: '62%' },
  },
  {
    id: 'give',
    label: 'Give & Advocate',
    desc: 'Macknificient World Inc. — a 501(c)(3) building social-emotional foundations for young people.',
    tags: ['Youth SEL', 'Nonprofit'],
    pos: { left: '34%', top: '18%', width: '13%', height: '62%' },
  },
  {
    id: 'create',
    label: 'Create & Life',
    desc: 'Content creation, UGC, and building something real. Follow along @jazzygmack.',
    tags: ['TikTok', 'Instagram', 'UGC'],
    pos: { left: '55%', top: '18%', width: '13%', height: '62%' },
  },
  {
    id: 'write',
    label: 'Write & Voice',
    desc: 'Poetry, fiction, and the written life. Writing as Jasmine Gabrielle.',
    tags: ['Poetry', 'Fiction', 'Substack'],
    pos: { left: '74%', top: '18%', width: '13%', height: '62%' },
  },
]

export default function Landing({ goTo, initialPhase = 'zoom' }) {
  const isMobile = window.innerWidth <= 768
  const [phase, setPhase] = useState(initialPhase)
  const [fading, setFading] = useState(false)
  const [showGuestbook, setShowGuestbook] = useState(false)
  const [showAbout, setShowAbout] = useState(false)
  const [hintVisible, setHintVisible] = useState(false)
  const [showWelcome, setShowWelcome] = useState(false)
  const [hoveredDoor, setHoveredDoor] = useState(null)

  // Zoom auto-transition
  useEffect(() => {
    if (phase !== 'zoom') return
    const timer = setTimeout(() => {
      setFading(true)
      setTimeout(() => {
        setPhase('exterior')
        setFading(false)
      }, 450)
    }, 3000)
    return () => clearTimeout(timer)
  }, [phase])

  // Exterior enter-hint
  useEffect(() => {
    if (phase === 'exterior') {
      const timer = setTimeout(() => setHintVisible(true), 1000)
      return () => { clearTimeout(timer); setHintVisible(false) }
    }
    setHintVisible(false)
  }, [phase])

  // Welcome overlay — first interior entry only
  useEffect(() => {
    if (phase !== 'interior' || welcomeShown) return
    welcomeShown = true
    setShowWelcome(true)
    const timer = setTimeout(() => setShowWelcome(false), 3500)
    return () => clearTimeout(timer)
  }, [phase])

  const transitionTo = (newPhase) => {
    setFading(true)
    setTimeout(() => {
      setPhase(newPhase)
      setFading(false)
    }, 450)
  }

  const handleDoorClick = (page) => {
    setFading(true)
    setTimeout(() => goTo(page), 450)
  }

  return (
    <div className="landing-root">
      <div
        className={`landing-phase${fading ? ' landing-fade-out' : ' landing-fade-in'}`}
        key={phase}
      >
        {/* ── ZOOM ── */}
        {phase === 'zoom' && (
          <div className="landing-zoom-wrap">
            <img src="/images/house-wide.png" alt="" className="landing-bg landing-zoom-img" />
          </div>
        )}

        {/* ── EXTERIOR ── */}
        {phase === 'exterior' && (
          <div className="landing-img-wrap">
            <img src="/images/house-closeup.png" alt="" className="landing-bg" />

            <div
              className="hotspot front-door-hotspot"
              style={isMobile
                ? { left: '38%', top: '50%', width: '24%', height: '38%' }
                : { left: '52%', top: '38%', width: '18%', height: '50%' }}
              onClick={() => transitionTo('interior')}
            />

            <div
              className="hotspot"
              style={isMobile
                ? { left: '5%', top: '35%', width: '32%', height: '30%' }
                : { left: '25%', top: '32%', width: '18%', height: '35%' }}
              onClick={() => setShowAbout(true)}
            />

            <div
              className="hotspot mailbox-hotspot"
              style={isMobile
                ? { left: '68%', top: '65%', width: '16%', height: '18%' }
                : { left: '72%', top: '62%', width: '11%', height: '22%' }}
              onClick={() => setShowGuestbook(true)}
            >
              <div className="mail-badge">✉️ You've got mail!</div>
            </div>

            <div className={`enter-hint${hintVisible ? ' enter-hint-visible' : ''}`}>
              click to enter →
            </div>
          </div>
        )}

        {/* ── INTERIOR ── */}
        {phase === 'interior' && (
          <div className="landing-img-wrap">
            <img src="/images/room-interior.png" alt="" className="landing-bg" />

            {showWelcome && (
              <div className="welcome-overlay">
                <p className="welcome-text">
                  Whatever brought you here — you found what you were looking for.
                </p>
                <p className="welcome-sub">Founder · Practitioner · Creator · Author</p>
              </div>
            )}

            <div className="interior-nav">
              <button className="back-outside-btn" onClick={() => transitionTo('exterior')}>🏠</button>
              <button className="back-outside-btn" onClick={() => transitionTo('exterior')}>← outside</button>
            </div>

            {DOORS.map(door => (
              <div
                key={door.id}
                className="hotspot door-hotspot"
                style={door.pos}
                onClick={() => handleDoorClick(door.id)}
                onMouseEnter={() => setHoveredDoor(door.id)}
                onMouseLeave={() => setHoveredDoor(null)}
              >
                <div className="door-inner">
                  <span className="door-label">{door.label}</span>
                  {hoveredDoor === door.id && (
                    <div className="door-tooltip">
                      <p className="door-tooltip-title">{door.label}</p>
                      <p className="door-tooltip-desc">{door.desc}</p>
                      <div className="door-tooltip-tags">
                        {door.tags.map(t => (
                          <span key={t} className="door-tooltip-tag">{t}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            <div
              className="hotspot"
              style={{ left: '87%', top: '5%', width: '10%', height: '45%' }}
              onClick={() => setShowAbout(true)}
            />

            <div className="interior-footer">
              <div className="interior-footer-left">
                <a href="tel:8135451675">813.545.1675</a>
                <a href="mailto:jasminemack.inquiries@gmail.com">jasminemack.inquiries@gmail.com</a>
              </div>
              <div className="interior-footer-divider" />
              <div className="interior-footer-right">
                <a href="https://www.linkedin.com/in/jasmine-mack" target="_blank" rel="noreferrer">LinkedIn</a>
                <a href="https://www.instagram.com/astold.byjasmine/" target="_blank" rel="noreferrer">Creative Portfolio</a>
                <a href="https://jazzygmack.substack.com" target="_blank" rel="noreferrer">Substack</a>
                <a href="https://github.com/dynamackops" target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </div>
          </div>
        )}
      </div>

      {showGuestbook && <Guestbook onClose={() => setShowGuestbook(false)} />}
      {showAbout && <AboutPanel onClose={() => setShowAbout(false)} />}
    </div>
  )
}
