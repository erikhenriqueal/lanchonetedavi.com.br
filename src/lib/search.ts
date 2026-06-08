// Created with Claude Sonnet 4.6 Adaptive

import { normalize } from "./string";

// QWERTY adjacency — each key maps to its physical neighbors
const KEYBOARD_ADJACENCY: Record<string, string[]> = {
  q: ["w", "a", "s"],
  w: ["q", "e", "a", "s", "d"],
  e: ["w", "r", "s", "d", "f"],
  r: ["e", "t", "d", "f", "g"],
  t: ["r", "y", "f", "g", "h"],
  y: ["t", "u", "g", "h", "j"],
  u: ["y", "i", "h", "j", "k"],
  i: ["u", "o", "j", "k", "l"],
  o: ["i", "p", "k", "l"],
  p: ["o", "l"],
  a: ["q", "w", "s", "z", "x"],
  s: ["q", "w", "e", "a", "d", "z", "x", "c"],
  d: ["w", "e", "r", "s", "f", "x", "c", "v"],
  f: ["e", "r", "t", "d", "g", "c", "v", "b"],
  g: ["r", "t", "y", "f", "h", "v", "b", "n"],
  h: ["t", "y", "u", "g", "j", "b", "n", "m"],
  j: ["y", "u", "i", "h", "k", "n", "m"],
  k: ["u", "i", "o", "j", "l", "m"],
  l: ["i", "o", "p", "k"],
  z: ["a", "s", "x"],
  x: ["z", "a", "s", "d", "c"],
  c: ["x", "s", "d", "f", "v"],
  v: ["c", "d", "f", "g", "b"],
  b: ["v", "f", "g", "h", "n"],
  n: ["b", "g", "h", "j", "m"],
  m: ["n", "h", "j", "k"],
};

function isNearKey(typed: string, expected: string): boolean {
  if (typed === expected) return true;
  return KEYBOARD_ADJACENCY[expected]?.includes(typed) ?? false;
}

// Score how closely a query matches a target string.
// Returns null if it's too far off to be considered a match.
function fuzzyScore(target: string, query: string): number | null {
  if (target.includes(query)) return 1; // exact substring — best case

  // Sliding window: try to match query against every position in target
  let bestScore = -Infinity;
  let anyMatch = false;

  for (let start = 0; start <= target.length - query.length; start++) {
    let score = 0;
    let valid = true;

    for (let i = 0; i < query.length; i++) {
      const expected = target[start + i];
      const typed = query[i];

      if (typed === expected) {
        score += 2; // exact char match
      } else if (isNearKey(typed, expected)) {
        score += 1; // keyboard-near match
      } else {
        valid = false;
        break; // too different, skip this window
      }
    }

    if (valid) {
      anyMatch = true;
      bestScore = Math.max(bestScore, score);
    }
  }

  // Require at least half the chars to be strong matches
  const threshold = query.length * 0.5;
  if (!anyMatch || bestScore < threshold) return null;

  return bestScore / (query.length * 2); // normalize to 0–1
}

export type SearchResult<T> = T & { _score: number };

export function searchItems<T extends { label: string; description?: string }>(
  items: T[],
  query: string,
): SearchResult<T>[] {
  const q = normalize(query);
  if (!q) return [];

  const results: SearchResult<T>[] = [];

  for (const item of items) {
    const name = normalize(item.label);
    const desc = normalize(item.description ?? "");

    const nameScore = fuzzyScore(name, q);
    const descScore = fuzzyScore(desc, q);

    if (nameScore !== null) {
      // Bonus if name starts with query
      const startBonus = name.startsWith(q) ? 0.5 : 0;
      results.push({ ...item, _score: nameScore + startBonus + 1 }); // name always beats desc
    } else if (descScore !== null) {
      results.push({ ...item, _score: descScore });
    }
  }

  return results.sort((a, b) => b._score - a._score).map((item) => item);
}
