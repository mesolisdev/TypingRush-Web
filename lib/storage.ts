export type Result = {
  wpm: number;
  rawWpm: number;
  acc: number;
  char: { correct: number; incorrect: number };
  consistency: number;
  mode: string;
  createdAt: string;
};

const KEY = 'typingrush_results_v1';

export function saveLocalResult(r: Result) {
  if (typeof window === 'undefined') return;
  const all = loadLocalResults();
  all.unshift(r);
  localStorage.setItem(KEY, JSON.stringify(all.slice(0, 100)));
}

export function loadLocalResults(): Result[] {
  if (typeof window === 'undefined') return [];
  try {
    const s = localStorage.getItem(KEY);
    return s ? JSON.parse(s) as Result[] : [];
  } catch {
    return [];
  }
}