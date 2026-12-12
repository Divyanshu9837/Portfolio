import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const [fine] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(pointer: fine)').matches)
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    if (!fine) return
    document.documentElement.classList.add('no-cursor')
    let x = 0, y = 0, rx = 0, ry = 0, big = false, raf
    const move = (e) => { x = e.clientX; y = e.clientY; big = !!e.target.closest?.('a,button,input,textarea') }
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px)`
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px) scale(${big ? 1.8 : 1})`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move)
    loop()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.documentElement.classList.remove('no-cursor')
    }
  }, [fine])

  if (!fine) return null
  return (
    <>
      <div ref={ring} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[150] -ml-4 -mt-4 h-8 w-8 rounded-full border border-violet-400/70" />
      <div ref={dot} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[150] -ml-1 -mt-1 h-2 w-2 rounded-full bg-cyan-300" />
    </>
  )
}
