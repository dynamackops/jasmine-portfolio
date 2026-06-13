import { useState } from 'react'

const QUESTIONS = [
  {
    q: 'What brought you through the door today?',
    options: ['✨ You inspired me', '💼 I\'m hiring or sourcing', '🤝 Let\'s collaborate', '🧠 Just curious'],
  },
  {
    q: 'What are you working on right now?',
    options: ['🚀 A startup or product', '🎨 Something creative', '🤖 AI or automation', '🌱 Still figuring it out'],
  },
  {
    q: 'Which of these is also you?',
    options: ['🌙 Night owl', '🏋🏾‍♀️ Fitness enthusiast', '🐾 Animal lover', '🎗️ Mental health & women\'s health advocate'],
  },
]

export default function Guestbook({ onClose }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({ q1: '', q2: '', q3: '' })
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [sliding, setSliding] = useState(false)
  const [slideDir, setSlideDir] = useState('left')

  const answerKey = ['q1', 'q2', 'q3']

  const selectAnswer = (option) => {
    const key = answerKey[step]
    setAnswers(prev => ({ ...prev, [key]: option }))
    if (step < 2) {
      setSlideDir('left')
      setSliding(true)
      setTimeout(() => {
        setStep(s => s + 1)
        setSliding(false)
      }, 300)
    }
  }

  const handleSubmit = async () => {
    const payload = {
      name: name || 'Anonymous',
      email,
      q1: answers.q1,
      q2: answers.q2,
      q3: answers.q3,
      timestamp: new Date().toISOString(),
    }
    try {
      const url = import.meta.env.VITE_GUESTBOOK_WEBHOOK_URL
      if (url && url !== 'placeholder') {
        await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
      }
    } catch (_) {}
    setSubmitted(true)
  }

  return (
    <div className="gb-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="gb-panel">
        <button className="gb-close" onClick={onClose}>×</button>

        {!submitted ? (
          <>
            <div className="gb-progress">
              {[0, 1, 2].map(i => (
                <div key={i} className={`gb-dot${step === i ? ' gb-dot-active' : step > i ? ' gb-dot-done' : ''}`} />
              ))}
            </div>

            <h2 className="gb-header">✉️ You've got mail!</h2>
            <p className="gb-sub">I'm genuinely curious who just walked through my door.</p>

            <div className={`gb-question-wrap${sliding ? ' gb-slide-out' : ''}`}>
              <p className="gb-question">{QUESTIONS[step].q}</p>
              <div className="gb-options">
                {QUESTIONS[step].options.map(opt => (
                  <button
                    key={opt}
                    className={`gb-option${answers[answerKey[step]] === opt ? ' gb-option-selected' : ''}`}
                    onClick={() => selectAnswer(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {step === 2 && answers.q3 && (
                <div className="gb-contact-fields">
                  <input
                    className="gb-input"
                    placeholder="Your name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                  />
                  <input
                    className="gb-input"
                    placeholder="Email if you'd like a reply"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                  <button className="gb-submit" onClick={handleSubmit}>
                    Leave my mark ✍️
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="gb-thankyou">
            <p className="gb-thanks-header">🌸 thank you for stopping by</p>
            <div className="gb-answers-recap">
              {[answers.q1, answers.q2, answers.q3].map((a, i) => (
                <p key={i} className="gb-recap-item">{a}</p>
              ))}
            </div>
            <p className="gb-closing">you're part of my story now.</p>
            <button className="gb-close-btn" onClick={onClose}>Close</button>
          </div>
        )}
      </div>
    </div>
  )
}
