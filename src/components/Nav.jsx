import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = ['about', 'skills', 'projects', 'education', 'achievements', 'contact']

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${solid || open ? 'glass' : ''}`}>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4" aria-label="Main">
        <a href="#home" className="grad-text font-display text-xl font-bold">{'<DS />'}</a>
        <ul className="hidden gap-8 md:flex">
          {links.map((l) => (
            <li key={l}><a href={`#${l}`} className="text-sm capitalize text-slate-300 transition hover:text-white">{l}</a></li>
          ))}
        </ul>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul className="grid gap-3 px-5 pb-5 md:hidden">
          {links.map((l) => (
            <li key={l}><a href={`#${l}`} onClick={() => setOpen(false)} className="block py-1 capitalize text-slate-200">{l}</a></li>
          ))}
        </ul>
      )}
    </header>
  )
}
