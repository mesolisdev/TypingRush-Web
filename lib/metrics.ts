export type Sample = { t: number; rawChars: number };

export function computeStats(totalCorrect: number, totalIncorrect: number, elapsedSec: number, perSecondSamples: Sample[]) {
  const totalTyped = totalCorrect + totalIncorrect;
  const minutes = Math.max(elapsedSec, 1) / 60;
  const rawWpm = (totalTyped / 5) / minutes;
  const wpm = (totalCorrect / 5) / minutes;
  const acc = totalTyped === 0 ? 0 : (totalCorrect / totalTyped) * 100;

  const series = perSecondSamples.map((s, i) => {
    const sec = perSecondSamples[i]?.t ?? 0;
    const prevChars = i === 0 ? 0 : perSecondSamples[i - 1].rawChars;
    const charsThisSec = Math.max(0, s.rawChars - prevChars);
    const rawWpmThisSec = (charsThisSec / 5) * 60; // chars per sec -> wpm
    return rawWpmThisSec;
  });

  const mean = series.length ? series.reduce((a,b)=>a+b,0) / series.length : 0;
  const variance = series.length ? series.reduce((a,b)=>a + Math.pow(b - mean, 2), 0) / series.length : 0;
  const std = Math.sqrt(variance);

  // Consistencia: 100 - (coef. de variación * 100), acotado a [0,100].
  // Evita NaN cuando mean es 0.
  const cv = mean > 0 ? (std / mean) * 100 : 100;
  const consistency = Math.max(0, Math.min(100, 100 - cv));

  return {
    wpm: Number(wpm.toFixed(2)),
    rawWpm: Number(rawWpm.toFixed(2)),
    acc: Number(acc.toFixed(2)),
    char: { correct: totalCorrect, incorrect: totalIncorrect },
    consistency: Number(consistency.toFixed(2))
  };
}