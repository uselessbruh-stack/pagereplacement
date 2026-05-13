import { motion } from 'framer-motion';
import { algorithmMap, getStats } from '../algorithms';
import AlgorithmCard from './AlgorithmCard';

const algos = ['FIFO', 'LRU', 'OPT', 'LFU'];

const algoColors = {
  FIFO: { bar: 'from-rose-500 to-red-400', bg: 'bg-rose-500' },
  LRU: { bar: 'from-sky-500 to-cyan-400', bg: 'bg-sky-500' },
  OPT: { bar: 'from-amber-500 to-yellow-400', bg: 'bg-amber-500' },
  LFU: { bar: 'from-violet-500 to-purple-400', bg: 'bg-violet-500' },
};

const BAR_MAX_PX = 160;

function VerticalBarChart({ results, title, valueKey }) {
  const barMax = Math.max(...results.map((r) => r.stats[valueKey]), 1);

  return (
    <div>
      <h4 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-6">
        {title}
      </h4>
      <div className="flex items-end justify-around gap-4 px-4" style={{ height: BAR_MAX_PX + 40 }}>
        {results.map((r, i) => {
          const val = r.stats[valueKey];
          const h = barMax > 0 ? (val / barMax) * BAR_MAX_PX : 4;
          const c = algoColors[r.name];
          return (
            <div key={r.name} className="flex flex-col items-center gap-1 flex-1">
              <motion.span
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="text-sm font-bold font-mono text-white mb-1"
              >
                {val}
              </motion.span>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: Math.max(h, 6) }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: 'easeOut' }}
                className={`w-full max-w-[52px] rounded-t-xl bg-gradient-to-t ${c.bar}`}
              />
              <span className="text-[10px] font-semibold text-slate-400 mt-2">{r.name}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-3 border-t border-white/5" />
    </div>
  );
}

function GroupedBarChart({ results }) {
  const maxVal = Math.max(
    ...results.map((r) => Math.max(r.stats.faults, r.stats.hits)),
    1
  );

  return (
    <div>
      <h4 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-6">
        Hits vs Faults
      </h4>
      <div className="flex items-end justify-around gap-5 px-2" style={{ height: BAR_MAX_PX + 40 }}>
        {results.map((r, i) => {
          const hitH = maxVal > 0 ? (r.stats.hits / maxVal) * BAR_MAX_PX : 4;
          const faultH = maxVal > 0 ? (r.stats.faults / maxVal) * BAR_MAX_PX : 4;
          return (
            <div key={r.name} className="flex flex-col items-center flex-1">
              <div className="flex items-end gap-1.5 justify-center w-full">
                <div className="flex flex-col items-center">
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="text-[9px] font-bold font-mono text-emerald-400 mb-1"
                  >
                    {r.stats.hits}
                  </motion.span>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: Math.max(hitH, 6) }}
                    transition={{ duration: 0.7, delay: i * 0.12 }}
                    className="w-7 rounded-t-lg bg-gradient-to-t from-emerald-600 to-emerald-400"
                  />
                </div>
                <div className="flex flex-col items-center">
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="text-[9px] font-bold font-mono text-red-400 mb-1"
                  >
                    {r.stats.faults}
                  </motion.span>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: Math.max(faultH, 6) }}
                    transition={{ duration: 0.7, delay: 0.06 + i * 0.12 }}
                    className="w-7 rounded-t-lg bg-gradient-to-t from-red-600 to-red-400"
                  />
                </div>
              </div>
              <span className="text-[10px] font-semibold text-slate-400 mt-2">{r.name}</span>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-center gap-5 mt-3 pt-3 border-t border-white/5">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
          <span className="text-[10px] text-slate-500 font-medium">Hits</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-red-500" />
          <span className="text-[10px] text-slate-500 font-medium">Faults</span>
        </div>
      </div>
    </div>
  );
}

function HitRatioGauge({ results, minFaults }) {
  return (
    <div>
      <h4 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-4">
        Hit Ratio Comparison
      </h4>
      <div className="space-y-3">
        {results.map((r, i) => {
          const hitPct = parseFloat(r.stats.hitRatio);
          const c = algoColors[r.name];
          const isBest = r.stats.faults === minFaults;
          return (
            <div key={r.name}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${c.bg}`} />
                  <span className="text-xs font-semibold text-slate-300">{r.name}</span>
                  {isBest && (
                    <span className="text-[8px] font-bold uppercase px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                      Best
                    </span>
                  )}
                </div>
                <span className="text-xs font-bold font-mono text-slate-300">{hitPct}%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${hitPct}%` }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.1 }}
                  className={`h-full rounded-full bg-gradient-to-r ${c.bar} ${isBest ? 'shadow-lg shadow-amber-500/10' : ''}`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function ComparisonMode({ pages, frameCount }) {
  if (!pages || pages.length === 0 || frameCount < 1) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass rounded-2xl p-8 text-center"
      >
        <p className="text-slate-400 text-sm">Run a simulation first to compare algorithms</p>
      </motion.div>
    );
  }

  const results = algos.map((name) => {
    const steps = algorithmMap[name](pages, frameCount);
    const stats = getStats(steps);
    return { name, steps, stats };
  });

  const minFaults = Math.min(...results.map((r) => r.stats.faults));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
          Algorithm Comparison
        </h2>
        <span className="text-xs font-mono text-slate-500">
          {pages.length} pages · {frameCount} frames
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {results.map((r) => (
          <AlgorithmCard
            key={r.name}
            name={r.name}
            steps={r.steps}
            isBest={r.stats.faults === minFaults}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-5"
      >
        <div className="glass rounded-2xl p-5">
          <GroupedBarChart results={results} />
        </div>
        <div className="glass rounded-2xl p-5">
          <VerticalBarChart
            results={results}
            title="Page Faults"
            valueKey="faults"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="glass rounded-2xl p-5"
      >
        <HitRatioGauge results={results} minFaults={minFaults} />
      </motion.div>
    </motion.div>
  );
}
