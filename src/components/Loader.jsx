import { AnimatePresence, motion } from 'framer-motion'

export default function Loader({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div key="loader" exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="fixed inset-0 z-[200] grid place-items-center bg-[#05060f]">
          <div className="text-center">
            <div className="grad-text font-display text-4xl font-bold">{'<DS />'}</div>
            <div className="mx-auto mt-5 h-0.5 w-40 overflow-hidden rounded bg-white/10">
              <motion.div className="h-full bg-gradient-to-r from-cyan-400 to-violet-500" initial={{ x: '-100%' }} animate={{ x: '0%' }} transition={{ duration: 1.3, ease: 'easeInOut' }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
