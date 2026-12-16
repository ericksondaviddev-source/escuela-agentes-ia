const STORAGE_KEY = 'escuela_agentes_n1_v1';

export function defaultProgress() {
  return {
    completedIds: [],
    starsSpent: 0,
    unlockedHints: {}, // { [miniLevelId]: 1 | 2 }
    selectedBets: {},  // { [miniLevelId]: optionId }
    attempts: {},      // { [miniLevelId]: number }
    soundEnabled: true,
    lastMiniIndex: 0, // legado: último reto del Nivel 1
    lastMiniIndexByLevel: {}, // { n1: 0, n2: 2 }
    learnedRules: [], // [{ id, tag, text }]
  };
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    return {
      ...defaultProgress(),
      ...parsed,
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      starsSpent: Number.isFinite(parsed.starsSpent) ? Math.max(0, parsed.starsSpent) : 0,
      unlockedHints: parsed.unlockedHints && typeof parsed.unlockedHints === 'object' ? parsed.unlockedHints : {},
      selectedBets: parsed.selectedBets && typeof parsed.selectedBets === 'object' ? parsed.selectedBets : {},
      attempts: parsed.attempts && typeof parsed.attempts === 'object' ? parsed.attempts : {},
      learnedRules: Array.isArray(parsed.learnedRules) ? parsed.learnedRules : [],
      lastMiniIndexByLevel:
        parsed.lastMiniIndexByLevel && typeof parsed.lastMiniIndexByLevel === 'object'
          ? parsed.lastMiniIndexByLevel
          : {},
    };
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Silencioso en navegación privada estricta
  }
}

export function clearProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // noop
  }
  return defaultProgress();
}
