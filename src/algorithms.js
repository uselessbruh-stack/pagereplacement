export function runFIFO(pages, frameCount) {
  const steps = [];
  const frames = Array(frameCount).fill(null);
  let pointer = 0;
  let filled = 0;

  for (let i = 0; i < pages.length; i++) {
    const page = pages[i];
    const prev = [...frames];
    const inFrames = frames.includes(page);

    if (inFrames) {
      steps.push({
        step: i + 1,
        page,
        frames: [...frames],
        action: 'hit',
        replacedPage: null,
        changedIndex: -1,
      });
    } else {
      let replacedPage = null;
      let ci;
      if (filled < frameCount) {
        ci = filled;
        frames[filled] = page;
        filled++;
      } else {
        replacedPage = frames[pointer];
        ci = pointer;
        frames[pointer] = page;
        pointer = (pointer + 1) % frameCount;
      }
      steps.push({
        step: i + 1,
        page,
        frames: [...frames],
        action: 'fault',
        replacedPage,
        changedIndex: ci,
      });
    }
  }

  return steps;
}

export function runLRU(pages, frameCount) {
  const steps = [];
  const frames = Array(frameCount).fill(null);
  const recent = [];
  let filled = 0;

  for (let i = 0; i < pages.length; i++) {
    const page = pages[i];

    if (frames.includes(page)) {
      const idx = recent.indexOf(page);
      recent.splice(idx, 1);
      recent.push(page);
      steps.push({
        step: i + 1,
        page,
        frames: [...frames],
        action: 'hit',
        replacedPage: null,
        changedIndex: -1,
      });
    } else {
      let replacedPage = null;
      let ci;
      if (filled < frameCount) {
        ci = filled;
        frames[filled] = page;
        filled++;
      } else {
        replacedPage = recent.shift();
        ci = frames.indexOf(replacedPage);
        frames[ci] = page;
      }
      recent.push(page);
      steps.push({
        step: i + 1,
        page,
        frames: [...frames],
        action: 'fault',
        replacedPage,
        changedIndex: ci,
      });
    }
  }

  return steps;
}

export function runOptimal(pages, frameCount) {
  const steps = [];
  const frames = Array(frameCount).fill(null);
  let filled = 0;

  for (let i = 0; i < pages.length; i++) {
    const page = pages[i];

    if (frames.includes(page)) {
      steps.push({
        step: i + 1,
        page,
        frames: [...frames],
        action: 'hit',
        replacedPage: null,
        changedIndex: -1,
      });
    } else {
      let replacedPage = null;
      let ci;
      if (filled < frameCount) {
        ci = filled;
        frames[filled] = page;
        filled++;
      } else {
        let farthest = -1;
        let replaceIdx = 0;
        for (let j = 0; j < frames.length; j++) {
          if (frames[j] === null) continue;
          const nextUse = pages.slice(i + 1).indexOf(frames[j]);
          if (nextUse === -1) {
            replaceIdx = j;
            break;
          }
          if (nextUse > farthest) {
            farthest = nextUse;
            replaceIdx = j;
          }
        }
        replacedPage = frames[replaceIdx];
        ci = replaceIdx;
        frames[replaceIdx] = page;
      }
      steps.push({
        step: i + 1,
        page,
        frames: [...frames],
        action: 'fault',
        replacedPage,
        changedIndex: ci,
      });
    }
  }

  return steps;
}

export function runLFU(pages, frameCount) {
  const steps = [];
  const frames = Array(frameCount).fill(null);
  const freq = {};
  let filled = 0;

  for (let i = 0; i < pages.length; i++) {
    const page = pages[i];

    if (frames.includes(page)) {
      freq[page] = (freq[page] || 0) + 1;
      steps.push({
        step: i + 1,
        page,
        frames: [...frames],
        action: 'hit',
        replacedPage: null,
        changedIndex: -1,
      });
    } else {
      let replacedPage = null;
      let ci;
      if (filled < frameCount) {
        ci = filled;
        frames[filled] = page;
        filled++;
      } else {
        let minFreq = Infinity;
        let replaceIdx = 0;
        for (let j = 0; j < frames.length; j++) {
          if (frames[j] === null) continue;
          const f = freq[frames[j]] || 0;
          if (f < minFreq) {
            minFreq = f;
            replaceIdx = j;
          }
        }
        replacedPage = frames[replaceIdx];
        ci = replaceIdx;
        delete freq[replacedPage];
        frames[replaceIdx] = page;
      }
      freq[page] = (freq[page] || 0) + 1;
      steps.push({
        step: i + 1,
        page,
        frames: [...frames],
        action: 'fault',
        replacedPage,
        changedIndex: ci,
      });
    }
  }

  return steps;
}

export function getStats(steps) {
  const faults = steps.filter(s => s.action === 'fault').length;
  const hits = steps.filter(s => s.action === 'hit').length;
  const total = steps.length;
  return {
    faults,
    hits,
    total,
    hitRatio: total > 0 ? (hits / total * 100).toFixed(1) : '0.0',
    faultRatio: total > 0 ? (faults / total * 100).toFixed(1) : '0.0',
  };
}

export const algorithmMap = {
  FIFO: runFIFO,
  LRU: runLRU,
  OPT: runOptimal,
  LFU: runLFU,
};

export const algorithmDescriptions = {
  FIFO: 'First-In, First-Out: Replaces the oldest page in memory. Simple but can suffer from Belady\'s anomaly.',
  LRU: 'Least Recently Used: Replaces the page that hasn\'t been accessed for the longest time. Good temporal locality.',
  OPT: 'Optimal: Replaces the page that won\'t be used for the longest time in the future. Theoretical best case.',
  LFU: 'Least Frequently Used: Replaces the page with the lowest access frequency. Good for stable access patterns.',
};
