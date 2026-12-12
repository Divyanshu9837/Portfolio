import { useRef } from 'react'
import { motion } from 'framer-motion'

export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.55, delay }}>
    {children}
  </motion.div>
)

export const Section = ({ id, title, children }) => (
  <section id={id} className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
    <Reveal><h2 className="font-display text-3xl font-bold md:text-5xl">{title}</h2></Reveal>
    <div className="mt-12">{children}</div>
  </section>
)

export function TiltCard({ children, className = '' }) {
  const ref = useRef(null)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`
  }
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={() => (ref.current.style.transform = '')}
      className={`glass rounded-2xl transition-transform duration-200 ease-out will-change-transform hover:border-violet-400/40 ${className}`}>
      {children}
    </div>
  )
}
