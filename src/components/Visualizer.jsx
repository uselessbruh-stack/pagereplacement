import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Visualizer({ steps, currentStep, activeFrameIndex, frameCount }) {
  const scrollRef = useRef(null);
  const activeColRef = useRef(null);

  useEffect(() => {
    if (activeColRef.current && scrollRef.current) {
      const container = scrollRef.current;
      const col = activeColRef.current;
      const colLeft = col.offsetLeft;
      const colWidth = col.offsetWidth;
      const containerWidth = container.clientWidth;
      const scrollTarget = colLeft - containerWidth / 2 + colWidth / 2;
      container.scrollTo({ left: scrollTarget, behavior: 'smooth' });
    }
  }, [currentStep]);

  if (!steps || steps.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass rounded-2xl p-8 flex flex-col items-center justify-center min-h-[280px]"
      >
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mb-4 border border-indigo-500/10">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-indigo-400">
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <path d="M8 21h8" /><path d="M12 17v4" />
          </svg>
        </div>
        <p className="text-slate-400 text-sm font-medium">Configure inputs and run a simulation</p>
        <p className="text-slate-600 text-xs mt-1">Memory frames will appear here</p>
      </motion.div>
    );
  }

  const visibleSteps = steps.slice(0, currentStep + 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
          Memory State Table
        </h2>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-mono px-2.5 py-1 rounded-lg ${
            steps[currentStep]?.action === 'hit'
              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
              : 'bg-red-500/15 text-red-400 border border-red-500/20'
          }`}>
            Step {currentStep + 1}/{steps.length}
          </span>
          <span className="text-[10px] font-mono text-slate-500">
            Frame {Math.min(activeFrameIndex + 1, frameCount)}/{frameCount}
          </span>
        </div>
      </div>

      <div ref={scrollRef} className="overflow-x-auto pb-3">
        <table className="border-separate border-spacing-1 min-w-min mx-auto">
          <thead>
            <tr>
              <th className="sticky left-0 z-10 bg-surface-950/90 backdrop-blur-sm px-3 py-2 text-[10px] font-semibold text-slate-500 uppercase tracking-wider text-right rounded-lg">
                Ref
              </th>
              {visibleSteps.map((step, colIdx) => {
                const isCurrent = colIdx === currentStep;
                return (
                  <th
                    key={colIdx}
                    ref={isCurrent ? activeColRef : null}
                    className={`px-1 py-1.5 min-w-[52px] transition-all duration-200 ${
                      isCurrent ? '' : 'opacity-70'
                    }`}
                  >
                    <motion.div
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: colIdx === currentStep ? 0 : colIdx * 0.02, duration: 0.2 }}
                      className={`px-2 py-1.5 rounded-lg font-mono text-sm font-bold ${
                        isCurrent
                          ? step.action === 'hit'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-lg shadow-emerald-500/10'
                            : 'bg-red-500/20 text-red-300 border border-red-500/30 shadow-lg shadow-red-500/10'
                          : 'bg-white/5 text-slate-400 border border-white/5'
                      }`}
                    >
                      {step.page}
                    </motion.div>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody>
            {Array.from({ length: frameCount }).map((_, rowIdx) => (
              <tr key={rowIdx}>
                <td className="sticky left-0 z-10 bg-surface-950/90 backdrop-blur-sm px-3 py-2 text-[10px] font-semibold text-slate-500 uppercase tracking-wider text-right rounded-lg whitespace-nowrap">
                  F{rowIdx}
                </td>
                {visibleSteps.map((step, colIdx) => {
                  const isCurrent = colIdx === currentStep;
                  const isPast = colIdx < currentStep;
                  const cellValue = step.frames[rowIdx];
                  const isRevealed = isPast || (isCurrent && rowIdx <= activeFrameIndex);
                  const isJustRevealed = isCurrent && rowIdx === activeFrameIndex;
                  const isChanged = step.action === 'fault' && step.changedIndex === rowIdx;
                  const isHitCell = step.action === 'hit' && cellValue === step.page;
                  const wasReplaced = isChanged && step.replacedPage !== null;
                  const isEmpty = cellValue === null;

                  if (!isRevealed) {
                    return (
                      <td key={colIdx} className="px-1 py-1">
                        <div className="w-[50px] h-[42px] rounded-lg border border-dashed border-white/[0.04] flex items-center justify-center">
                          <span className="text-slate-800 text-[10px]">•</span>
                        </div>
                      </td>
                    );
                  }

                  let cellClass = 'bg-white/[0.03] border border-white/[0.06] text-slate-500';

                  if (isCurrent) {
                    if (isHitCell) {
                      cellClass = 'bg-emerald-500/15 border-2 border-emerald-500/40 text-emerald-300';
                    } else if (wasReplaced) {
                      cellClass = 'bg-amber-500/15 border-2 border-amber-500/40 text-amber-300';
                    } else if (isChanged) {
                      cellClass = 'bg-red-500/15 border-2 border-red-500/40 text-red-300';
                    } else if (!isEmpty) {
                      cellClass = 'bg-indigo-500/10 border border-indigo-500/20 text-slate-300';
                    }
                  } else if (!isEmpty) {
                    cellClass = 'bg-white/[0.03] border border-white/[0.06] text-slate-500';
                  }

                  return (
                    <td key={colIdx} className="px-1 py-1">
                      <motion.div
                        key={`${colIdx}-${rowIdx}-${isRevealed}`}
                        initial={isJustRevealed ? { opacity: 0, scale: 0.5, y: -8 } : false}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.25, type: 'spring', stiffness: 400, damping: 25 }}
                        className={`relative w-[50px] h-[42px] rounded-lg flex items-center justify-center font-mono text-sm font-bold transition-colors duration-200 ${cellClass} ${
                          isCurrent ? '' : 'opacity-60'
                        }`}
                      >
                        {isEmpty ? (
                          <span className="text-slate-700 text-xs">—</span>
                        ) : (
                          cellValue
                        )}
                        {isCurrent && wasReplaced && isRevealed && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.1 }}
                            className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-amber-500 flex items-center justify-center z-20"
                          >
                            <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                              <path d="M12 5v14" /><path d="M5 12h14" />
                            </svg>
                          </motion.div>
                        )}
                        {isCurrent && isHitCell && isRevealed && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.1 }}
                            className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center z-20"
                          >
                            <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </motion.div>
                        )}
                      </motion.div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>

          <tfoot>
            <tr>
              <td className="sticky left-0 z-10 bg-surface-950/90 backdrop-blur-sm px-3 py-2 text-[10px] font-semibold text-slate-500 uppercase tracking-wider text-right rounded-lg">
                Status
              </td>
              {visibleSteps.map((step, colIdx) => {
                const isCurrent = colIdx === currentStep;
                const isFullyRevealed = colIdx < currentStep || (isCurrent && activeFrameIndex >= frameCount - 1);
                return (
                  <td key={colIdx} className="px-1 py-1">
                    {isFullyRevealed ? (
                      <motion.div
                        initial={isCurrent ? { scale: 0.8, opacity: 0 } : false}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.2 }}
                        className={`w-[50px] h-[28px] rounded-lg flex items-center justify-center text-[10px] font-bold uppercase tracking-wider transition-all ${
                          isCurrent
                            ? step.action === 'hit'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : 'bg-red-500/20 text-red-400 border border-red-500/30'
                            : step.action === 'hit'
                            ? 'bg-emerald-500/5 text-emerald-600/60 border border-emerald-500/10'
                            : 'bg-red-500/5 text-red-600/60 border border-red-500/10'
                        } ${isCurrent ? '' : 'opacity-60'}`}
                      >
                        {step.action === 'hit' ? 'H' : 'F'}
                      </motion.div>
                    ) : (
                      <div className="w-[50px] h-[28px] rounded-lg border border-dashed border-white/[0.04] flex items-center justify-center">
                        <span className="text-slate-800 text-[8px]">•••</span>
                      </div>
                    )}
                  </td>
                );
              })}
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="flex items-center gap-5 mt-3 pt-3 border-t border-white/5 justify-center flex-wrap">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-emerald-500/30 border border-emerald-500/50" />
          <span className="text-[10px] text-slate-500">Hit</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-red-500/30 border border-red-500/50" />
          <span className="text-[10px] text-slate-500">Fault (New)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-amber-500/30 border border-amber-500/50" />
          <span className="text-[10px] text-slate-500">Replaced</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-indigo-500/20 border border-indigo-500/30" />
          <span className="text-[10px] text-slate-500">Unchanged</span>
        </div>
      </div>
    </motion.div>
  );
}
