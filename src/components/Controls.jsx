import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Controls({ frames, pages, onFramesChange, onPagesChange, onRun, onReset, isRunning }) {
  const [frameInput, setFrameInput] = useState(frames.toString());
  const [pageInput, setPageInput] = useState(pages.join(', '));
  const [errors, setErrors] = useState({ frames: '', pages: '' });

  useEffect(() => {
    setFrameInput(frames.toString());
  }, [frames]);

  useEffect(() => {
    setPageInput(pages.join(', '));
  }, [pages]);

  const validate = () => {
    const newErrors = { frames: '', pages: '' };
    let valid = true;

    const f = parseInt(frameInput);
    if (!frameInput.trim() || isNaN(f) || f < 1 || f > 10) {
      newErrors.frames = 'Enter 1–10';
      valid = false;
    }

    const parsed = pageInput
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    if (parsed.length === 0) {
      newErrors.pages = 'Enter page numbers';
      valid = false;
    } else if (parsed.some(p => isNaN(Number(p)) || !Number.isInteger(Number(p)) || Number(p) < 0)) {
      newErrors.pages = 'Numbers only (≥0)';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleRun = () => {
    if (!validate()) return;
    const f = parseInt(frameInput);
    const p = pageInput.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
    onFramesChange(f);
    onPagesChange(p);
    onRun(f, p);
  };

  const generateRandom = () => {
    const len = Math.floor(Math.random() * 12) + 8;
    const maxPage = Math.floor(Math.random() * 6) + 4;
    const randomPages = Array.from({ length: len }, () => Math.floor(Math.random() * maxPage));
    const randomFrames = Math.floor(Math.random() * 3) + 3;
    setFrameInput(randomFrames.toString());
    setPageInput(randomPages.join(', '));
    setErrors({ frames: '', pages: '' });
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="glass rounded-2xl p-5"
    >
      <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">
        Input Controls
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">
            Memory Frames
          </label>
          <input
            type="text"
            value={frameInput}
            onChange={(e) => { setFrameInput(e.target.value); setErrors(prev => ({ ...prev, frames: '' })); }}
            placeholder="e.g. 3"
            className={`w-full px-4 py-2.5 rounded-xl bg-white/5 border text-sm font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 transition-all ${
              errors.frames ? 'border-red-500/50 focus:ring-red-500/30' : 'border-white/10 focus:ring-indigo-500/30 focus:border-indigo-500/30'
            }`}
          />
          {errors.frames && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[11px] text-red-400 mt-1">
              {errors.frames}
            </motion.p>
          )}
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">
            Page Reference String
          </label>
          <input
            type="text"
            value={pageInput}
            onChange={(e) => { setPageInput(e.target.value); setErrors(prev => ({ ...prev, pages: '' })); }}
            placeholder="e.g. 7, 0, 1, 2, 0, 3, 0, 4"
            className={`w-full px-4 py-2.5 rounded-xl bg-white/5 border text-sm font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 transition-all ${
              errors.pages ? 'border-red-500/50 focus:ring-red-500/30' : 'border-white/10 focus:ring-indigo-500/30 focus:border-indigo-500/30'
            }`}
          />
          {errors.pages && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[11px] text-red-400 mt-1">
              {errors.pages}
            </motion.p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleRun}
          disabled={isRunning}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Run Simulation
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={generateRandom}
          className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm font-medium hover:bg-white/10 hover:text-white transition-all"
        >
          🎲 Random
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onReset}
          className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 text-sm font-medium hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20 transition-all"
        >
          ↺ Reset
        </motion.button>
      </div>
    </motion.div>
  );
}
