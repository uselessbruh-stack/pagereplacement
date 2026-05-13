import { motion } from 'framer-motion';
import { algorithmDescriptions } from '../algorithms';

const algorithms = ['FIFO', 'LRU', 'OPT', 'LFU'];

const icons = {
  FIFO: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9h16" /><path d="M4 15h16" /><path d="M10 3l-2 6" /><path d="M14 3l-2 6" /><path d="M10 15l-2 6" /><path d="M14 15l-2 6" />
    </svg>
  ),
  LRU: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  OPT: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  LFU: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" />
    </svg>
  ),
};

export default function Sidebar({ selected, onSelect, comparisonMode, onToggleComparison }) {
  return (
    <motion.aside
      initial={{ x: -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="w-full lg:w-72 shrink-0"
    >
      <div className="glass rounded-2xl p-5 glow-purple">
        <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">
          Algorithm
        </h2>
        <div className="space-y-2">
          {algorithms.map((algo) => (
            <motion.button
              key={algo}
              onClick={() => onSelect(algo)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full group relative flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 ${
                selected === algo && !comparisonMode
                  ? 'bg-gradient-to-r from-indigo-600/40 to-purple-600/30 text-white border border-indigo-500/30 shadow-lg shadow-indigo-500/10'
                  : 'hover:bg-white/5 text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              <span className={`${selected === algo && !comparisonMode ? 'text-indigo-300' : 'text-slate-500 group-hover:text-slate-300'} transition-colors`}>
                {icons[algo]}
              </span>
              <div className="flex-1 min-w-0">
                <span className="font-semibold text-sm">{algo}</span>
                <p className="text-[10px] mt-0.5 text-slate-500 leading-tight truncate">
                  {algorithmDescriptions[algo].split(':')[0]}
                </p>
              </div>
              {selected === algo && !comparisonMode && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute right-3 w-2 h-2 rounded-full bg-indigo-400"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
            </motion.button>
          ))}
        </div>

        <div className="mt-6 pt-5 border-t border-white/5">
          <motion.button
            onClick={onToggleComparison}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
              comparisonMode
                ? 'bg-gradient-to-r from-amber-500/30 to-orange-500/20 text-amber-300 border border-amber-500/30 shadow-lg shadow-amber-500/10'
                : 'bg-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/10 border border-white/5'
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M12 3v18" />
            </svg>
            Compare All
          </motion.button>
        </div>

        {!comparisonMode && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4 p-3 rounded-xl bg-indigo-500/5 border border-indigo-500/10"
          >
            <p className="text-[11px] text-slate-400 leading-relaxed">
              {algorithmDescriptions[selected]}
            </p>
          </motion.div>
        )}
      </div>
    </motion.aside>
  );
}
