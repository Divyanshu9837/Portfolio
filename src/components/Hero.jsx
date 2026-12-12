import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download, Mail } from 'lucide-react'
import { profile } from '../data'

const Scene = lazy(() => import('./Scene'))

const hasWebGL = () => {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch { return false }
}

export default function Hero() {
  const gl = useMemo(hasWebGL, [])
  const ref = useRef(null)
  const [active, setActive] = useState(true)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setActive(e.isIntersecting))
    o.observe(ref.current)
    return () => o.disconnect()
  }, [])
  const btn = 'pointer-events-auto inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5'
  return (
    <section id="home" ref={ref} className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        {gl ? (
          <Suspense fallback={null}><Scene active={active} /></Suspense>
        ) : (
          <div className="h-full bg-[radial-gradient(circle_at_70%_40%,#4c1d95_0%,#0b1030_45%,#05060f_80%)]" />
        )}
      </div>
      <div className="pointer-events-none relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-start px-5 pt-28 md:justify-center md:pt-0">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.2 }} className="max-w-xl">
          <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">
            Hi, I'm <span className="grad-text">Divyanshu Sharma</span>
          </h1>
          <h2 className="mt-3 font-display text-lg text-slate-300 md:text-2xl">Software Developer | Full Stack Developer</h2>
          <p className="mt-5 max-w-md text-slate-400">
            Computer Science graduate (B.Tech, 2026) building reliable backends with Java and Spring Boot, and full-stack web apps with the MERN stack.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={`${btn} bg-gradient-to-r from-violet-600 to-cyan-500 text-white`}>View My Work <ArrowDown size={16} /></a>
            <a href={profile.resume} download className={`${btn} glass`}><Download size={16} /> Download Resume</a>
            <a href="#contact" className={`${btn} glass`}><Mail size={16} /> Contact Me</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
