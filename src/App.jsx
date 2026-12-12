import { lazy, Suspense, useEffect, useState } from 'react'
import Nav from './components/Nav'
import Cursor from './components/Cursor'
import Loader from './components/Loader'
import Hero from './components/Hero'

const Sections = lazy(() => import('./components/Sections'))

export default function App() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1500)
    return () => clearTimeout(t)
  }, [])
  return (
    <>
      <Loader show={!ready} />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Suspense fallback={null}><Sections /></Suspense>
      </main>
    </>
  )
}
