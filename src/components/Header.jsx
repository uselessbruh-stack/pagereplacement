import { motion } from 'framer-motion';

export default function Header() {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="sticky top-0 z-50 glass-strong"
    >
      <div className="max-w-[1800px] mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <path d="M8 21h8" />
              <path d="M12 17v4" />
              <path d="M7 8h2" />
              <path d="M7 12h4" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold gradient-text tracking-tight">
              Page Replacement Visualizer
            </h1>
            <p className="text-xs text-slate-400 font-medium">
              Interactive OS Algorithm Simulation
            </p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <span className="px-3 py-1 text-xs font-mono font-medium rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            v1.0
          </span>
        </div>
      </div>
    </motion.header>
  );
}
