import { motion } from 'framer-motion';
import { getStats } from '../algorithms';

export default function AlgorithmCard({ name, steps, isBest }) {
  const stats = getStats(steps);
  const hitPct = stats.total > 0 ? (stats.hits / stats.total) * 100 : 0;
  const faultPct = stats.total > 0 ? (stats.faults / stats.total) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className={`glass rounded-2xl p-5 relative overflow-hidden ${
        isBest ? 'border-amber-500/30 glow-yellow' : ''
      }`}
    >
      {isBest && (
        <div className="absolute top-3 right-3">
          <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
            ★ Best
          </span>
        </div>
      )}

      <h3 className={`text-lg font-bold mb-4 ${isBest ? 'gradient-text' : 'text-white'}`}>
        {name}
      </h3>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-white/[0.03] rounded-xl p-3 text-center">
          <span className="text-2xl font-bold font-mono text-red-400">{stats.faults}</span>
          <p className="text-[10px] text-slate-500 mt-0.5 font-medium uppercase">Faults</p>
        </div>
        <div className="bg-white/[0.03] rounded-xl p-3 text-center">
          <span className="text-2xl font-bold font-mono text-emerald-400">{stats.hits}</span>
          <p className="text-[10px] text-slate-500 mt-0.5 font-medium uppercase">Hits</p>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] font-medium text-slate-400">Hit Ratio</span>
            <span className="text-[10px] font-bold font-mono text-emerald-400">{hitPct.toFixed(1)}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${hitPct}%` }}
              transition={{ duration: 1, delay: 0.3 }}
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"
            />
          </div>
        </div>
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] font-medium text-slate-400">Fault Ratio</span>
            <span className="text-[10px] font-bold font-mono text-red-400">{faultPct.toFixed(1)}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${faultPct}%` }}
              transition={{ duration: 1, delay: 0.4 }}
              className="h-full rounded-full bg-gradient-to-r from-red-500 to-red-400"
            />
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-white/5">
        <div className="relative h-10 flex items-end gap-px">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: '100%' }}
              transition={{ delay: i * 0.03, duration: 0.3 }}
              className={`flex-1 rounded-t-sm ${
                step.action === 'hit' ? 'bg-emerald-500/40' : 'bg-red-500/40'
              }`}
              style={{ maxHeight: step.action === 'hit' ? '60%' : '100%' }}
              title={`Step ${step.step}: Page ${step.page} - ${step.action}`}
            />
          ))}
        </div>
        <p className="text-[9px] text-slate-600 mt-1 text-center">Step-by-step breakdown</p>
      </div>
    </motion.div>
  );
}
