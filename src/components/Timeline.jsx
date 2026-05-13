import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Timeline({ steps, currentStep, onStepClick }) {
  const containerRef = useRef(null);
  const activeRef = useRef(null);

  useEffect(() => {
    if (activeRef.current && containerRef.current) {
      activeRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [currentStep]);

  if (!steps || steps.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
      className="glass rounded-2xl p-5"
    >
      <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">
        Execution Timeline
      </h2>

      <div
        ref={containerRef}
        className="overflow-x-auto pb-2"
      >
        <div className="flex gap-2 min-w-min">
          {steps.map((step, idx) => (
            <motion.button
              key={idx}
              ref={idx === currentStep ? activeRef : null}
              onClick={() => onStepClick(idx)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`shrink-0 w-[72px] rounded-xl p-2 text-center transition-all border ${
                idx === currentStep
                  ? step.action === 'hit'
                    ? 'bg-emerald-500/15 border-emerald-500/30 shadow-lg shadow-emerald-500/10'
                    : 'bg-red-500/15 border-red-500/30 shadow-lg shadow-red-500/10'
                  : idx < currentStep
                  ? 'bg-white/[0.03] border-white/5 opacity-70'
                  : 'bg-white/[0.02] border-white/5 opacity-40'
              }`}
            >
              <span className="text-[9px] font-medium text-slate-500 block">
                #{step.step}
              </span>
              <span className={`text-lg font-bold font-mono block ${
                idx === currentStep
                  ? step.action === 'hit' ? 'text-emerald-400' : 'text-red-400'
                  : 'text-slate-400'
              }`}>
                {step.page}
              </span>
              <span className={`text-[9px] font-semibold uppercase ${
                step.action === 'hit' ? 'text-emerald-500/70' : 'text-red-500/70'
              }`}>
                {step.action}
              </span>
              <div className="text-[8px] font-mono text-slate-600 mt-0.5 truncate">
                [{step.frames.join(',')}]
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
