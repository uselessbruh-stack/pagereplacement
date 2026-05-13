import { motion } from 'framer-motion';
import { getStats } from '../algorithms';

function StatCard({ label, value, color, icon, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass rounded-2xl p-4 relative overflow-hidden"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
          {label}
        </span>
        <span className={`text-slate-500`}>{icon}</span>
      </div>
      <motion.span
        key={value}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        className={`text-3xl font-bold font-mono ${color}`}
      >
        {value}
      </motion.span>
    </motion.div>
  );
}

function ProgressBar({ label, value, max, color, bgColor }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-xs font-medium text-slate-400">{label}</span>
        <span className={`text-xs font-bold font-mono ${color}`}>{pct.toFixed(1)}%</span>
      </div>
      <div className="w-full h-2.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={`h-full rounded-full ${bgColor}`}
        />
      </div>
    </div>
  );
}

export default function Stats({ steps }) {
  if (!steps || steps.length === 0) return null;

  const stats = getStats(steps);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="space-y-4"
    >
      <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
        Statistics
      </h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          label="Page Faults"
          value={stats.faults}
          color="text-red-400"
          delay={0.4}
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" /><path d="M15 9l-6 6" /><path d="M9 9l6 6" />
            </svg>
          }
        />
        <StatCard
          label="Page Hits"
          value={stats.hits}
          color="text-emerald-400"
          delay={0.45}
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" /><polyline points="9 12 12 15 16 10" />
            </svg>
          }
        />
        <StatCard
          label="Hit Ratio"
          value={`${stats.hitRatio}%`}
          color="text-indigo-400"
          delay={0.5}
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          }
        />
        <StatCard
          label="Total Steps"
          value={stats.total}
          color="text-purple-400"
          delay={0.55}
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 3v18h18" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" />
            </svg>
          }
        />
      </div>

      <div className="glass rounded-2xl p-4 space-y-4">
        <ProgressBar
          label="Hit Rate"
          value={stats.hits}
          max={stats.total}
          color="text-emerald-400"
          bgColor="bg-gradient-to-r from-emerald-500 to-emerald-400"
        />
        <ProgressBar
          label="Fault Rate"
          value={stats.faults}
          max={stats.total}
          color="text-red-400"
          bgColor="bg-gradient-to-r from-red-500 to-red-400"
        />
      </div>
    </motion.div>
  );
}
