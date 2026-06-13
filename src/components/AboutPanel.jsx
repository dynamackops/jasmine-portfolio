export default function AboutPanel({ onClose }) {
  return (
    <div className="about-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="about-panel">
        <button className="about-close" onClick={onClose}>×</button>

        <h2 className="about-header">The View From Here</h2>

        <div className="about-body">
          <p>
            I'm Jasmine Mack — creative technologist, automation builder, and fractional ops consultant.
            I build things that work and feel like something. That's the whole job.
          </p>
          <p>
            My background spans 6 years of K–3 teaching, a psychology degree, nonprofit founding
            (Macknificient World), and finding my way into AI and automation through fractional ops work.
            Now I build pipelines, products, and stories — sometimes all in the same week.
          </p>
          <p>
            Currently open to creative AI and automation roles. Faith-rooted, neurodivergent, night owl.
          </p>

          <div className="about-building">
            <p className="about-building-label">What I'm building</p>
            <ul className="about-building-list">
              <li><span className="about-project-name">Cosmo</span> — AI voice agent</li>
              <li><span className="about-project-name">Signl Cycle</span> — PMDD tracking app</li>
              <li><span className="about-project-name">Berry the Bear</span> — animated awareness series</li>
              <li><span className="about-project-name">creAIte</span> — AI writing platform</li>
            </ul>
          </div>

          <a
            href="https://www.instagram.com/astold.byjasmine/"
            target="_blank"
            rel="noreferrer"
            className="about-portfolio-link"
          >
            Creative Portfolio →
          </a>
        </div>
      </div>
    </div>
  )
}
