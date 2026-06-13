import { useState } from 'react'
import Nav from './components/Nav'
import Landing from './components/Landing'
import Work from './pages/Work'
import Give from './pages/Give'
import Create from './pages/Create'
import Write from './pages/Write'
import './styles/global.css'

export default function App() {
  const [showLanding, setShowLanding] = useState(true)
  const [landingEntry, setLandingEntry] = useState('zoom')
  const [page, setPage] = useState('work')

  const goTo = (p) => {
    if (p === 'hub') {
      setLandingEntry('interior')
      setShowLanding(true)
      window.scrollTo(0, 0)
    } else {
      setPage(p)
      setShowLanding(false)
      window.scrollTo(0, 0)
    }
  }

  if (showLanding) {
    return <Landing goTo={goTo} initialPhase={landingEntry} />
  }

  return (
    <>
      <Nav page={page} goTo={goTo} />
      {page === 'work'   && <Work   goTo={goTo} />}
      {page === 'give'   && <Give   goTo={goTo} />}
      {page === 'create' && <Create goTo={goTo} />}
      {page === 'write'  && <Write  goTo={goTo} />}
    </>
  )
}
