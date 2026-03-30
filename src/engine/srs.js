// SM-2 Spaced Repetition Algorithm
export function calculateSRS(quality, prev = {}) {
  const { easeFactor = 2.5, interval = 0, repetitions = 0 } = prev;
  let newEF = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (newEF < 1.3) newEF = 1.3;

  let newInterval, newReps;
  if (quality < 3) {
    newReps = 0;
    newInterval = 1;
  } else {
    newReps = repetitions + 1;
    if (newReps === 1) newInterval = 1;
    else if (newReps === 2) newInterval = 6;
    else newInterval = Math.round(interval * newEF);
  }

  const nextReview = new Date();
  nextReview.setDate(nextReview.getDate() + newInterval);

  return {
    easeFactor: Math.round(newEF * 100) / 100,
    interval: newInterval,
    repetitions: newReps,
    nextReview: nextReview.toISOString().split('T')[0],
    lastReview: new Date().toISOString().split('T')[0],
  };
}

export function isDue(nextReview) {
  if (!nextReview) return true;
  return nextReview <= new Date().toISOString().split('T')[0];
}

export function getQualityFromAnswer(isCorrect, difficulty = 'normal') {
  if (!isCorrect) return 1;
  if (difficulty === 'easy') return 5;
  if (difficulty === 'hard') return 3;
  return 4;
}

export function previewIntervals(prev = {}) {
  return {
    again: calculateSRS(0, prev).interval,
    hard: calculateSRS(2, prev).interval,
    good: calculateSRS(4, prev).interval,
    easy: calculateSRS(5, prev).interval,
  };
}
