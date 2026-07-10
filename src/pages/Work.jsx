import { useFadeUp } from '../hooks/useFadeUp'

export default function Work({ goTo }) {
  useFadeUp()

  return (
    <div id="page-work" className="page">

      <section className="hero">
        <div className="hero-orb hero-orb-1"></div>
        <p className="hero-eyebrow fade-up">Work & AI · Dynamack Operations LLC</p>
        <h1 className="hero-headline fade-up" style={{ transitionDelay: '.1s' }}>Solutions<br /><em>before the</em><br />problem.</h1>
        <p className="hero-sub fade-up" style={{ transitionDelay: '.22s' }}>"Most businesses don't know what's broken until it costs them. I find it first — then build the systems to make sure it never does."</p>
        <div className="hero-actions fade-up" style={{ transitionDelay: '.34s' }}>
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSftRngfQ-IXqGqEDQP0GEWVemzxM9OpMB05Q-qyzlXGX_dWkg/viewform?usp=header" target="_blank" rel="noreferrer" className="btn-primary">Book a strategy session →</a>
          <a href="https://dynamackops.tiiny.site" target="_blank" rel="noreferrer" className="btn-ghost">View Dynamack Operations</a>
        </div>
      </section>

      <div className="divider fade-up">
        <div className="divider-line"></div>
        <div className="divider-dot green"></div>
        <div className="divider-line"></div>
      </div>

      <section className="services fade-up">
        <p className="section-label">What I do</p>
        <h2 className="section-title">Services</h2>
        <div className="services-grid">

          <div className="service-card active fade-up">
            <span className="service-badge badge-live"><span className="badge-dot"></span>Available now</span>
            <h3 className="service-name">AI Creative Production</h3>
            <p className="service-desc">Illustrated content, visual storytelling, book covers, brand imagery — built with a consistent aesthetic language across every piece. This is what intentional AI prompting looks like at a professional level. Not random generations. A cohesive visual world.</p>
            <div className="service-tags">
              <span className="service-tag">Midjourney</span>
              <span className="service-tag">ChatGPT</span>
              <span className="service-tag">Visual Identity</span>
              <span className="service-tag">Book Illustration</span>
              <span className="service-tag">Replicate</span>
              <span className="service-tag">AI Direction</span>
            </div>
          </div>

          <div className="service-card active fade-up" style={{ transitionDelay: '.1s' }}>
            <span className="service-badge badge-live"><span className="badge-dot"></span>Available now</span>
            <h3 className="service-name">Animated Brand Universes</h3>
            <p className="service-desc">Original characters, animated content series, brand mascots brought to life. I built a 9-character universe from scratch — each one representing a phase of the hormonal cycle — using a full mobile AI animation pipeline. I can build yours.</p>
            <div className="service-tags">
              <span className="service-tag">Higgsfield AI</span>
              <span className="service-tag">Kling AI</span>
              <span className="service-tag">CapCut</span>
              <span className="service-tag">Character Design</span>
              <span className="service-tag">Brand Animation</span>
              <span className="service-tag">Wan AI</span>
            </div>
          </div>

          <div className="service-card active fade-up" style={{ transitionDelay: '.2s' }}>
            <span className="service-badge badge-live"><span className="badge-dot"></span>Available now</span>
            <h3 className="service-name">AI-Powered App Builds</h3>
            <p className="service-desc">Web apps with AI baked in — smart interfaces, real functionality, shipped fast. I built Signl Cycle from scratch: full-stack, user auth, Supabase database, AI pattern detection, clinical PDF export. That's the benchmark. Your idea gets the same treatment.</p>
            <div className="service-tags">
              <span className="service-tag">React</span>
              <span className="service-tag">Vite</span>
              <span className="service-tag">Supabase</span>
              <span className="service-tag">Anthropic API</span>
              <span className="service-tag">Netlify</span>
              <span className="service-tag">ElevenLabs</span>
              <span className="service-tag">Web Speech API</span>
            </div>
          </div>

          <div className="service-card active fade-up" style={{ transitionDelay: '.3s' }}>
            <span className="service-badge badge-live"><span className="badge-dot"></span>Available now</span>
            <h3 className="service-name">Automation & Ops</h3>
            <p className="service-desc">Workflows, systems, and automations for businesses that need their backend to actually work. This is the quiet superpower behind everything else I do — and it's available as a standalone service too.</p>
            <div className="service-tags">
              <span className="service-tag">n8n</span>
              <span className="service-tag">Make.com</span>
              <span className="service-tag">Zoho CRM</span>
              <span className="service-tag">Google Sheets</span>
              <span className="service-tag">ClickUp</span>
              <span className="service-tag">Zapier</span>
              <span className="service-tag">Gmail API</span>
            </div>
          </div>

        </div>
      </section>

      <section className="services fade-up" style={{ borderTop: '1px solid var(--border)' }}>
        <p className="section-label">What I've built</p>
        <h2 className="section-title">Builds & Projects</h2>
        <div className="services-grid">

          <div className="service-card active fade-up">
            <span className="service-badge badge-live"><span className="badge-dot"></span>Live</span>
            <h3 className="service-name">Interactive Portfolio</h3>
            <p className="service-desc">Cinematic galaxy-house landing experience with an interactive guestbook — the portfolio you're exploring right now.</p>
            <div className="service-tags">
              <span className="service-tag">React</span>
              <span className="service-tag">Vite</span>
              <span className="service-tag">Netlify Functions</span>
              <span className="service-tag">n8n</span>
              <span className="service-tag">ChatGPT</span>
            </div>
            <a href="https://jasminemack.netlify.app" target="_blank" rel="noreferrer" className="project-link">View Portfolio →</a>
          </div>

          <div className="service-card active fade-up" style={{ transitionDelay: '.1s' }}>
            <span className="service-badge badge-live"><span className="badge-dot"></span>Live</span>
            <h3 className="service-name">My Little Bot</h3>
            <p className="service-desc">No-code AI companion bot builder with a community marketplace — design, customize, and share your own bots.</p>
            <div className="service-tags">
              <span className="service-tag">React</span>
              <span className="service-tag">TypeScript</span>
              <span className="service-tag">Supabase</span>
              <span className="service-tag">ElevenLabs</span>
              <span className="service-tag">Stripe</span>
              <span className="service-tag">Claude API</span>
            </div>
            <a href="https://mylittlebot.netlify.app" target="_blank" rel="noreferrer" className="project-link">Build a Bot →</a>
          </div>

          <div className="service-card active fade-up" style={{ transitionDelay: '.2s' }}>
            <span className="service-badge badge-live"><span className="badge-dot"></span>Active</span>
            <h3 className="service-name">Signl Cycle</h3>
            <p className="service-desc">AI-powered women's health app with custom symptom tracking, pattern analysis, and clinical report generation. Full-stack independent build from concept to deployment.</p>
            <div className="service-tags">
              <span className="service-tag">React</span>
              <span className="service-tag">Vite</span>
              <span className="service-tag">Supabase</span>
              <span className="service-tag">Claude API</span>
            </div>
            <a href="https://signlcycle.netlify.app" target="_blank" rel="noreferrer" className="project-link">Track Your Cycle →</a>
          </div>

          <div className="service-card active fade-up" style={{ transitionDelay: '.1s' }}>
            <span className="service-badge badge-live"><span className="badge-dot"></span>Live</span>
            <h3 className="service-name">CrEAIte</h3>
            <p className="service-desc">Full AI-powered web application — front-end development, AI API integration, user experience design, and payment processing in a production-grade interactive tool.</p>
            <div className="service-tags">
              <span className="service-tag">React</span>
              <span className="service-tag">Vite</span>
              <span className="service-tag">Claude API</span>
              <span className="service-tag">Stripe</span>
              <span className="service-tag">Netlify</span>
            </div>
            <a href="https://letscreaite.netlify.app" target="_blank" rel="noreferrer" className="project-link">Start Writing →</a>
          </div>

          <div className="service-card active fade-up" style={{ transitionDelay: '.2s' }}>
            <span className="service-badge badge-live"><span className="badge-dot"></span>Live</span>
            <h3 className="service-name">Astronaut Adventure</h3>
            <p className="service-desc">Web-based Mario-style platformer featuring a custom astronaut character — built and documented publicly on TikTok and YouTube as applied AI-assisted game prototyping content.</p>
            <div className="service-tags">
              <span className="service-tag">Base44</span>
              <span className="service-tag">Built in Public</span>
            </div>
            <a href="https://orbit-cloud-leap.base44.app" target="_blank" rel="noreferrer" className="project-link">View project →</a>
          </div>

          <div className="service-card active fade-up" style={{ transitionDelay: '.3s' }}>
            <span className="service-badge badge-live"><span className="badge-dot"></span>Active</span>
            <h3 className="service-name">Berry the Bear</h3>
            <p className="service-desc">An original AI-animated awareness series built to make PMDD visible, accessible, and felt. Each character represents a different phase — educational by design, emotional by nature.</p>
            <div className="service-tags">
              <span className="service-tag">Kling AI</span>
              <span className="service-tag">Wan AI</span>
              <span className="service-tag">Higgsfield AI</span>
              <span className="service-tag">CapCut</span>
              <span className="service-tag">PMDD Awareness</span>
            </div>
            <a href="https://www.instagram.com/reel/DZCwGKkRM-8" target="_blank" rel="noreferrer" className="project-link">Watch Episode →</a>
          </div>

          <div className="service-card active fade-up" style={{ transitionDelay: '.4s' }}>
            <span className="service-badge badge-live"><span className="badge-dot"></span>Live</span>
            <h3 className="service-name">The Alien & The Monster</h3>
            <p className="service-desc">A woman who has felt like an alien her whole life. A man so cold he forgot he was human. Together they exist in a universe entirely their own. Original poetry woven into cinematic AI animation — scene continuity and visual identity maintained across every episode.</p>
            <div className="service-tags">
              <span className="service-tag">Kling AI</span>
              <span className="service-tag">Wan AI</span>
              <span className="service-tag">Replicate</span>
              <span className="service-tag">AI Direction</span>
              <span className="service-tag">Original Poetry</span>
            </div>
            <a href="https://www.instagram.com/astold.byjasmine/" target="_blank" rel="noreferrer" className="project-link">Watch the series →</a>
          </div>

          <div className="service-card active fade-up" style={{ transitionDelay: '.5s' }}>
            <span className="service-badge badge-live"><span className="badge-dot"></span>Active</span>
            <h3 className="service-name">Client Intake & Lead Response</h3>
            <p className="service-desc">Automated lead form response and initial booking flow — new inquiries trigger instant follow-up, ClickUp task creation, and pipeline entry with zero manual input.</p>
            <div className="service-tags">
              <span className="service-tag">n8n</span>
              <span className="service-tag">ClickUp</span>
              <span className="service-tag">Gmail API</span>
            </div>
          </div>

          <div className="service-card active fade-up" style={{ transitionDelay: '.6s' }}>
            <span className="service-badge badge-live"><span className="badge-dot"></span>Active</span>
            <h3 className="service-name">Cosmo — AI Voice Agent</h3>
            <p className="service-desc">Built in 3 days from pure problem-solving. Cosmo is a multimodal AI voice agent with a retro console UI — it listens, thinks, speaks, and remembers. Powered by n8n routing, Groq/Llama for inference, ElevenLabs for voice, and Supabase for persistent memory. Proof of concept. Proof of taste.</p>
            <div className="service-tags">
              <span className="service-tag">n8n</span>
              <span className="service-tag">Groq / Llama</span>
              <span className="service-tag">ElevenLabs</span>
              <span className="service-tag">Supabase</span>
              <span className="service-tag">Web Speech API</span>
              <span className="service-tag">Netlify</span>
            </div>
            <a href="https://www.instagram.com/reel/DZfHudqx1jf" target="_blank" rel="noreferrer" className="project-link">Watch Demo →</a>
          </div>

          <div className="service-card active fade-up" style={{ transitionDelay: '.7s' }}>
            <span className="service-badge badge-live"><span className="badge-dot"></span>Active</span>
            <h3 className="service-name">Job Scout — Daily Job Digest</h3>
            <p className="service-desc">Automated job search pipeline that runs every morning at 9am. Pulls from multiple remote job boards, scores each listing with Groq AI against a custom profile, filters by match score, and delivers a clean HTML digest to the inbox. Zero manual effort after setup.</p>
            <div className="service-tags">
              <span className="service-tag">n8n</span>
              <span className="service-tag">Groq / Llama</span>
              <span className="service-tag">Gmail API</span>
              <span className="service-tag">RemoteOK</span>
              <span className="service-tag">Jobicy</span>
            </div>
          </div>

          <div className="service-card active fade-up" style={{ transitionDelay: '.8s' }}>
            <span className="service-badge badge-live"><span className="badge-dot"></span>Active</span>
            <h3 className="service-name">AI Outbound Lead Pipeline</h3>
            <p className="service-desc">Paste in a business URL and this pipeline does the rest. Jina AI reads the page, Groq generates a tailored outreach angle, the result lands in ClickUp and triggers a Gmail notification. Hours of manual research replaced by one input.</p>
            <div className="service-tags">
              <span className="service-tag">n8n</span>
              <span className="service-tag">Groq</span>
              <span className="service-tag">Jina AI</span>
              <span className="service-tag">ClickUp</span>
              <span className="service-tag">Gmail API</span>
            </div>
          </div>

          <div className="service-card active fade-up" style={{ transitionDelay: '.9s' }}>
            <span className="service-badge badge-live"><span className="badge-dot"></span>Active</span>
            <h3 className="service-name">L2 Order Tracking Automation</h3>
            <p className="service-desc">Shipment invoices get buried in inboxes. This workflow catches every forwarded carrier email, extracts data from the PDF, creates a tracking task in ClickUp, and attaches the original document. Nothing slips. Follow-up happens on time, every time.</p>
            <div className="service-tags">
              <span className="service-tag">n8n</span>
              <span className="service-tag">Gmail API</span>
              <span className="service-tag">ClickUp</span>
              <span className="service-tag">PDF Parsing</span>
            </div>
          </div>

          <div className="service-card active fade-up" style={{ transitionDelay: '1s' }}>
            <span className="service-badge badge-live"><span className="badge-dot"></span>Live</span>
            <h3 className="service-name">Dynamack Services</h3>
            <p className="service-desc">Services overview and booking page — an at-a-glance look at how to work with me and what I offer.</p>
            <a href="https://dynamackops.tiiny.site" target="_blank" rel="noreferrer" className="project-link">View Services →</a>
          </div>

        </div>
      </section>

      <section className="process fade-up">
        <p className="section-label">The process</p>
        <h2 className="section-title">How I work</h2>
        <div className="steps-grid">
          <div className="step fade-up">
            <div className="step-num">01</div>
            <h3 className="step-name">Discover</h3>
            <p className="step-desc">We get honest about what's actually happening in your business — not just the surface problems, but the systems underneath causing them.</p>
          </div>
          <div className="step fade-up" style={{ transitionDelay: '.08s' }}>
            <div className="step-num">02</div>
            <h3 className="step-name">Design</h3>
            <p className="step-desc">Before a single workflow is built, I map the full solution so we both know exactly what we're building and why it will work.</p>
          </div>
          <div className="step fade-up" style={{ transitionDelay: '.16s' }}>
            <div className="step-num">03</div>
            <h3 className="step-name">Build</h3>
            <p className="step-desc">Clean, documented systems your team can actually maintain — not black boxes that only work while I'm around.</p>
          </div>
          <div className="step fade-up" style={{ transitionDelay: '.24s' }}>
            <div className="step-num">04</div>
            <h3 className="step-name">Support</h3>
            <p className="step-desc">I don't disappear after delivery. I stay long enough to make sure it's working and your team is confident running it.</p>
          </div>
        </div>
      </section>

      <section className="fit-section fade-up">
        <div>
          <p className="section-label">Who this is for</p>
          <p className="fit-intro">I do my best work with mission-driven leaders who are building something real and know their operations need to catch up.</p>
        </div>
        <div className="fit-lists">
          <div>
            <p className="fit-group-label yes">Great fit</p>
            <ul className="fit-list">
              <li><span className="fit-icon yes">✓</span>Service businesses with 1–15 people growing faster than their systems</li>
              <li><span className="fit-icon yes">✓</span>Founders who want a real partner, not just a vendor</li>
              <li><span className="fit-icon yes">✓</span>Teams ready to hand off the operational chaos</li>
              <li><span className="fit-icon yes">✓</span>Leaders who value autonomy and clear communication</li>
            </ul>
          </div>
          <div>
            <p className="fit-group-label no">Not a fit</p>
            <ul className="fit-list">
              <li><span className="fit-icon no">✕</span>Clients who need to approve every micro-decision</li>
              <li><span className="fit-icon no">✕</span>Projects with no defined scope or outcome</li>
              <li><span className="fit-icon no">✕</span>Businesses not ready to actually implement what we build</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="tools fade-up">
        <p className="tools-label">Current tool stack</p>
        <div className="tools-strip">
          <span className="tool-pill">n8n</span>
          <span className="tool-pill">Zoho CRM</span>
          <span className="tool-pill">Zoho Flow</span>
          <span className="tool-pill">QuickBooks</span>
          <span className="tool-pill">InvoiceASAP</span>
          <span className="tool-pill">Supabase</span>
          <span className="tool-pill">Google Sheets</span>
          <span className="tool-pill">Zapier</span>
          <span className="tool-pill">ClickUp</span>
          <span className="tool-pill">React</span>
          <span className="tool-pill">Vite</span>
          <span className="tool-pill">Tailwind</span>
          <span className="tool-pill">Netlify</span>
          <span className="tool-pill">GitHub</span>
          <span className="tool-pill">Stripe</span>
          <span className="tool-pill">Groq / Llama</span>
          <span className="tool-pill">Claude API</span>
          <span className="tool-pill">Replicate</span>
          <span className="tool-pill">VS Code</span>
        </div>
      </section>

      <section className="cta-section fade-up">
        <div>
          <h2 className="cta-headline">Ready to solve it<br /><em>before it breaks?</em></h2>
          <p className="cta-sub">A strategy session is 20 minutes of honest conversation about where your business is leaking time and money — and a clear picture of what fixing it actually looks like. No pitch. Just clarity.</p>
        </div>
        <div className="cta-actions">
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSftRngfQ-IXqGqEDQP0GEWVemzxM9OpMB05Q-qyzlXGX_dWkg/viewform?usp=header" target="_blank" rel="noreferrer" className="btn-terra">Book a strategy session →</a>
          <a href="https://dynamackops.tiiny.site" target="_blank" rel="noreferrer" className="btn-outline">View Dynamack Operations ↗</a>
        </div>
      </section>

      <footer>
        <button className="footer-mark" onClick={() => goTo('hub')}>← Back to Jasmine Mack</button>
        <div className="footer-links">
          <a href="https://www.linkedin.com/in/jasmine-mack" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://instagram.com/jazzygmack" target="_blank" rel="noreferrer">Instagram</a>
          <a href="mailto:dynamackops@gmail.com">Contact</a>
        </div>
      </footer>

    </div>
  )
}
