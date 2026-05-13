import { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Controls from './components/Controls';
import Visualizer from './components/Visualizer';
import PlaybackControls from './components/PlaybackControls';
import Timeline from './components/Timeline';
import Stats from './components/Stats';
import ComparisonMode from './components/ComparisonMode';
import { algorithmMap } from './algorithms';

const STORAGE_KEY = 'prv-last-input';
const FRAME_DELAY = 250;

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

function saveInput(frames, pages) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ frames, pages }));
  } catch {}
}

export default function App() {
  const saved = useRef(loadSaved());

  const [algorithm, setAlgorithm] = useState('FIFO');
  const [comparisonMode, setComparisonMode] = useState(false);
  const [frameCount, setFrameCount] = useState(saved.current?.frames || 3);
  const [pages, setPages] = useState(saved.current?.pages || [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2]);
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1000);
  const [hasRun, setHasRun] = useState(false);

  const intervalRef = useRef(null);
  const frameCountRef = useRef(frameCount);
  const stepsRef = useRef(steps);

  useEffect(() => { frameCountRef.current = frameCount; }, [frameCount]);
  useEffect(() => { stepsRef.current = steps; }, [steps]);

  const handleRun = useCallback((f, p) => {
    setFrameCount(f);
    setPages(p);
    if (comparisonMode) {
      setHasRun(true);
      saveInput(f, p);
      return;
    }
    const fn = algorithmMap[algorithm];
    if (!fn) return;
    const result = fn(p, f);
    setSteps(result);
    setCurrentStep(0);
    setActiveFrameIndex(0);
    setIsPlaying(false);
    setHasRun(true);
    saveInput(f, p);
  }, [algorithm, comparisonMode]);

  const handleReset = useCallback(() => {
    setSteps([]);
    setCurrentStep(0);
    setActiveFrameIndex(0);
    setIsPlaying(false);
    setHasRun(false);
  }, []);

  const tickForward = useCallback(() => {
    setActiveFrameIndex((prevFrame) => {
      const fc = frameCountRef.current;
      if (prevFrame < fc - 1) {
        return prevFrame + 1;
      }
      setCurrentStep((prevStep) => {
        const sl = stepsRef.current.length;
        if (prevStep >= sl - 1) {
          setIsPlaying(false);
          return prevStep;
        }
        return prevStep + 1;
      });
      return 0;
    });
  }, []);

  const tickBackward = useCallback(() => {
    setActiveFrameIndex((prevFrame) => {
      if (prevFrame > 0) {
        return prevFrame - 1;
      }
      setCurrentStep((prevStep) => {
        if (prevStep <= 0) return prevStep;
        return prevStep - 1;
      });
      const fc = frameCountRef.current;
      return prevFrame > 0 ? prevFrame - 1 : fc - 1;
    });
  }, []);

  const stepForward = useCallback(() => {
    tickForward();
  }, [tickForward]);

  const stepBackward = useCallback(() => {
    tickBackward();
  }, [tickBackward]);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const resetPlayback = useCallback(() => {
    setCurrentStep(0);
    setActiveFrameIndex(0);
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    if (isPlaying && steps.length > 0) {
      intervalRef.current = setInterval(() => {
        tickForward();
      }, FRAME_DELAY);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, steps.length, tickForward]);

  useEffect(() => {
    if (hasRun && !comparisonMode) {
      const fn = algorithmMap[algorithm];
      if (fn) {
        const result = fn(pages, frameCount);
        setSteps(result);
        setCurrentStep(0);
        setActiveFrameIndex(0);
        setIsPlaying(false);
      }
    }
  }, [algorithm]);

  const isAtEnd = currentStep >= steps.length - 1 && activeFrameIndex >= frameCount - 1;
  const isAtStart = currentStep <= 0 && activeFrameIndex <= 0;

  return (
    <div className="min-h-screen bg-surface-950 relative">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-indigo-600/[0.07] blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 rounded-full bg-purple-600/[0.05] blur-3xl" />
        <div className="absolute -bottom-40 right-1/3 w-96 h-96 rounded-full bg-violet-600/[0.04] blur-3xl" />
      </div>

      <div className="relative z-10">
        <Header />

        <main className="max-w-[1800px] mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col lg:flex-row gap-6">
            <Sidebar
              selected={algorithm}
              onSelect={setAlgorithm}
              comparisonMode={comparisonMode}
              onToggleComparison={() => setComparisonMode((prev) => !prev)}
            />

            <div className="flex-1 min-w-0 space-y-5">
              <Controls
                frames={frameCount}
                pages={pages}
                onFramesChange={setFrameCount}
                onPagesChange={setPages}
                onRun={handleRun}
                onReset={handleReset}
                isRunning={isPlaying}
              />

              <AnimatePresence mode="wait">
                {comparisonMode ? (
                  <motion.div
                    key="comparison"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    {hasRun && (
                      <ComparisonMode pages={pages} frameCount={frameCount} />
                    )}
                    {!hasRun && (
                      <div className="glass rounded-2xl p-8 text-center">
                        <p className="text-slate-400 text-sm">Run a simulation to compare all 4 algorithms side by side</p>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="single"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-5"
                  >
                    <Visualizer
                      steps={steps}
                      currentStep={currentStep}
                      activeFrameIndex={activeFrameIndex}
                      frameCount={frameCount}
                    />

                    <PlaybackControls
                      isPlaying={isPlaying}
                      onPlayPause={togglePlay}
                      onStepForward={stepForward}
                      onStepBackward={stepBackward}
                      onReset={resetPlayback}
                      speed={speed}
                      onSpeedChange={setSpeed}
                      canStepForward={!isAtEnd}
                      canStepBackward={!isAtStart}
                      hasSteps={steps.length > 0}
                    />

                    <Timeline
                      steps={steps}
                      currentStep={currentStep}
                      onStepClick={(idx) => {
                        setCurrentStep(idx);
                        setActiveFrameIndex(frameCount - 1);
                      }}
                    />

                    <Stats steps={steps} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
