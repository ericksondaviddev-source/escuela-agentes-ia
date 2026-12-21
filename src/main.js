import './styles/main.css';
import './styles/mi-mapa.css';
import Alpine from 'alpinejs';
import gsap from 'gsap';
import Lenis from 'lenis';
import {
  createIcons,
  ArrowLeft,
  ArrowRight,
  Archive,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  Code2,
  Compass,
  CornerDownLeft,
  Cpu,
  Flame,
  Hash,
  Lightbulb,
  Lock,
  Moon,
  Package,
  Play,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Terminal,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide';
import { audioEngine } from './lib/audio.js';
import { buildCodeLines } from './lib/highlight.js';
import {
  runPythonVerification,
  subscribePyodideStatus,
  warmupPyodide,
} from './lib/pyodideRunner.js';
import { clearProgress, loadProgress, saveProgress } from './lib/storage.js';
import { LEVEL_1_CHALLENGES, MAP_LEVELS } from './data/level1Data.js';
import { LEVEL_2_CHALLENGES } from './data/level2Data.js';
import { LEVEL_3_CHALLENGES } from './data/level3Data.js';
import { LEVEL_4_CHALLENGES } from './data/level4Data.js';
import { LEVEL_5_CHALLENGES } from './data/level5Data.js';
import { LEVEL_6_CHALLENGES } from './data/bossData.js';
// N6 · Explícalo como senior (el Boss usa LEVEL_6_CHALLENGES: aquí se importa con alias).
import { LEVEL_6_CHALLENGES as LEVEL_N6_CHALLENGES } from './data/level6Data.js';
import { LEVEL_7_CHALLENGES } from './data/level7Data.js';
import { LEVEL_8_CHALLENGES } from './data/level8Data.js';
import { LEVEL_9_CHALLENGES } from './data/level9Data.js';
import { LEVEL_10_CHALLENGES } from './data/level10Data.js';
import { LEVEL_11_CHALLENGES } from './data/level11Data.js';
import { LEVEL_12_CHALLENGES } from './data/level12Data.js';
import { AGENTE_2027 } from './data/diccionario2027.js';
import { VIDEOS_EXTERNOS, YOUTUBE_CURSO } from './data/videosExternos.js';
import { MI_MAPA } from './data/miMapaData.js';

// Niveles jugables: id de nivel → lista de retos.
const LEVELS = {
  n1: LEVEL_1_CHALLENGES,
  n2: LEVEL_2_CHALLENGES,
  n3: LEVEL_3_CHALLENGES,
  n4: LEVEL_4_CHALLENGES,
  n5: LEVEL_5_CHALLENGES,
  n6: LEVEL_N6_CHALLENGES,
  n7: LEVEL_7_CHALLENGES,
  n8: LEVEL_8_CHALLENGES,
  n9: LEVEL_9_CHALLENGES,
  n10: LEVEL_10_CHALLENGES,
  n11: LEVEL_11_CHALLENGES,
  n12: LEVEL_12_CHALLENGES,
  boss: LEVEL_6_CHALLENGES,
};

// Audios disponibles por reto y bloque (Edge TTS de prueba).
// Más adelante estos archivos se reemplazan por audios de Speecma con el mismo nombre.
const AUDIO_READY = ['n1-1-idea', 'n1-1-check', 'n1-2-idea', 'n1-2-check', 'n1-3-idea', 'n1-3-check', 'n1-4-idea', 'n1-4-check', 'n2-1-idea', 'n2-1-check', 'n2-2-idea', 'n2-2-check', 'n2-3-idea', 'n2-3-check', 'n2-4-idea', 'n2-4-check', 'n3-1-idea', 'n3-1-check', 'n3-2-idea', 'n3-2-check', 'n3-3-idea', 'n3-3-check', 'n3-4-idea', 'n3-4-check', 'n4-1-idea', 'n4-1-check', 'n4-2-idea', 'n4-2-check', 'n4-3-idea', 'n4-3-check', 'n4-4-idea', 'n4-4-check', 'n5-1-idea', 'n5-1-check', 'n5-2-idea', 'n5-2-check', 'n5-3-idea', 'n5-3-check', 'n5-4-idea', 'n5-4-check', 'boss-1-idea', 'boss-1-check', 'boss-2-idea', 'boss-2-check', 'boss-3-idea', 'boss-3-check', 'boss-4-idea', 'boss-4-check'];

const ICON_SET = {
  ArrowLeft,
  ArrowRight,
  Archive,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  Code2,
  Compass,
  CornerDownLeft,
  Cpu,
  Flame,
  Hash,
  Lightbulb,
  Lock,
  Moon,
  Package,
  Play,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Terminal,
  Volume2,
  VolumeX,
  XCircle,
};

function renderIcons() {
  createIcons({ icons: ICON_SET });
}

Alpine.data('escuelaAgentesApp', () => ({
  view: 'map', // 'map' | 'level'
  levelScreen: 'play', // 'play' | 'victory'
  mapLevels: MAP_LEVELS,
  miMapa: MI_MAPA, // Mi mapa: estados reales en JSON editable
  agente2027: AGENTE_2027, // Diccionario 2027: grupos por nivel (dato editable)
  diccOpen: false, // el diccionario arranca cerrado
  diccTerm: null, // término abierto en la hoja de detalle
  videosExternos: VIDEOS_EXTERNOS, // recomendados (Soy Dalto)
  youtubeCurso: YOUTUBE_CURSO, // vacío hasta subir el curso
  videosLocales: import.meta.env.DEV, // en producción los MP4 no se despliegan: se mostrarán desde YouTube
  videoAbierto: null, // playlist externa desplegada (carga el iframe solo al tocar)
  // Nivel activo: el id decide qué retos se cargan (ver enterLevel).
  currentLevelId: 'n1', // 'n1' | 'n2'
  challenges: LEVELS.n1,
  currentIndex: 0,
  progress: loadProgress(),
  soundEnabled: true,
  theme: 'light', // 'light' | 'dark' — se aplica en init() y se guarda en localStorage
  ambienceOn: true, // río de fondo (Freesound CC0): toggle en cabecera, memoria en localStorage
  showIdea: true, // secciones colapsables del reto
  showBet: true,
  refuerzoIndex: 0, // variante activa de refuerzo (lesson.practice)
  refuerzoOption: null,
  refuerzoChecked: false,

  // Estado de Pyodide (lazy en segundo plano)
  pyodideStatus: 'idle', // 'idle' | 'loading' | 'ready' | 'error'
  pyodideError: '',
  isRunning: false,

  // Estado del reto actual
  selectedOptionId: '',
  lastRun: null, // { matched: bool, stdout: string, error: string, outcome: string, betCode: string }
  lessonStep: 0,
  lessonPhase: 'see', // 'see' | 'check' | 'practice' | 'done'
  lessonCollapsed: false,
  checkAnswerId: '',
  checkFeedback: '',
  practiceIndex: 0,
  practiceAnswerId: '',
  practiceFeedback: '',
  notebookOpen: false,
  reviewActive: false,
  reviewIndex: 0,
  reviewAnswerId: '',
  reviewFeedback: '',
  reviewDone: false,  hintNotice: '',
  lockedToast: '',
  _toastTimer: null,
  _hintTimer: null,
  _lenis: null,
  _lessonTl: null,
  _lessonObserver: null,
  _unsubPyodide: null,

  init() {
    // Tema: elección guardada manda; si no hay, sigue el ajuste del sistema.
    let storedTheme = null;
    try {
      storedTheme = localStorage.getItem('ed_theme');
    } catch {}
    const systemDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    this.applyTheme(
      storedTheme === 'light' || storedTheme === 'dark'
        ? storedTheme
        : systemDark
          ? 'dark'
          : 'light',
    );

    // Ambiente: suena al entrar (salvo que el usuario lo apagara antes).
    // Si el navegador bloquea la reproducción sin gesto, suena al primer toque/tecla.
    let ambPref = null;
    try { ambPref = localStorage.getItem('ed_ambience'); } catch {}
    this.ambienceOn = ambPref !== '0';
    const ambEl = document.getElementById('ed-ambience');
    if (ambEl && this.ambienceOn) {
      ambEl.volume = 0.35;
      ambEl.play().catch(() => {
        const resume = () => {
          if (this.ambienceOn) ambEl.play().catch(() => {});
          window.removeEventListener('pointerdown', resume);
          window.removeEventListener('keydown', resume);
        };
        window.addEventListener('pointerdown', resume);
        window.addEventListener('keydown', resume);
      });
    }
    this.soundEnabled = this.progress.soundEnabled !== false;
    audioEngine.setEnabled(this.soundEnabled);

    const savedIdx = this.lastMiniIndexFor(this.currentLevelId);
    if (savedIdx >= 0 && savedIdx < this.challenges.length) {
      this.currentIndex = savedIdx;
    }
    this.syncSelectionForCurrent();

    this._unsubPyodide = subscribePyodideStatus((status, err) => {
      this.pyodideStatus = status;
      this.pyodideError = err;
      this.$nextTick(() => renderIcons());
    });

    this.initSmoothScroll();

    this.$nextTick(() => {
      renderIcons();
      this.animateMapEntrance();
    });
  },

  initSmoothScroll() {
    if (this._lenis) return;
    this._lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    const raf = (time) => {
      this._lenis?.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  },

  scrollTop() {
    if (this._lenis) {
      this._lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0 });
    }
  },

  prefersReducedMotion() {
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  },

  animateMapEntrance() {
    if (this.prefersReducedMotion()) return;
    gsap.fromTo(
      '.map-reveal',
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.42,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      },
    );
  },

  animateLevelEntrance() {
    if (this.prefersReducedMotion()) return;
    gsap.fromTo(
      '.challenge-panel',
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out', clearProps: 'transform,opacity' },
    );
  },

  animateStarBurst() {
    if (this.prefersReducedMotion()) return;
    gsap.fromTo(
      '.star-burst',
      { scale: 0.55, rotate: -14, opacity: 0 },
      { scale: 1, rotate: 0, opacity: 1, duration: 0.52, ease: 'back.out(1.7)', clearProps: 'transform,opacity' },
    );
  },

  persist() {
    saveProgress(this.progress);
  },

  // ---- Tema claro/oscuro (con respaldo del sistema la primera vez) ----
  applyTheme(theme) {
    this.theme = theme;
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0B1F23' : '#FFF8EC');
  },

  toggleTheme() {
    audioEngine.playTap();
    const next = this.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('ed_theme', next);
    } catch {}
    this.applyTheme(next);
    this.$nextTick(() => renderIcons());
  },

  diccTotal() {
    return this.agente2027.reduce((n, c) => n + c.terminos.length, 0);
  },

  variantPractice() {
    const list = this.currentChallenge()?.lesson?.practice;
    if (!list || !list.length) return null;
    return list[this.refuerzoIndex % list.length];
  },

  newVariant() {
    const list = this.currentChallenge()?.lesson?.practice;
    if (!list || !list.length) return;
    this.refuerzoIndex = (this.refuerzoIndex + 1) % list.length;
    this.refuerzoOption = null;
    this.refuerzoChecked = false;
  },

  answerVariant(optionId) {
    this.refuerzoOption = optionId;
    this.refuerzoChecked = true;
  },

  toggleAmbience() {
    const el = document.getElementById('ed-ambience');
    if (!el) return;
    this.ambienceOn = !this.ambienceOn;
    try { localStorage.setItem('ed_ambience', this.ambienceOn ? '1' : '0'); } catch {}
    el.volume = 0.35;
    if (this.ambienceOn) { el.play().catch(() => { this.ambienceOn = false; }); }
    else { el.pause(); }
    this.$nextTick(() => renderIcons());
  },

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    this.progress.soundEnabled = this.soundEnabled;
    audioEngine.setEnabled(this.soundEnabled);
    this.persist();
    if (this.soundEnabled) {
      audioEngine.playDropPlip();
    }
  },

  currentChallenge() {
    return this.challenges[this.currentIndex] || this.challenges[0];
  },

  // ---- Niveles ----
  currentLevel() {
    return this.mapLevels.find((l) => l.id === this.currentLevelId) || this.mapLevels[0];
  },

  currentLevelCode() {
    return this.currentLevel().code || 'N1';
  },

  challengesFor(levelId) {
    return LEVELS[levelId] || [];
  },

  // Todos los retos de todos los niveles (para el cuaderno y los chips del mapa).
  allChallenges() {
    return Object.values(LEVELS).flat();
  },

  totalRules() {
    return this.allChallenges().length;
  },

  victoryText() {
    if (this.currentLevelId === 'n3') {
      return 'Cazaste `NameError`, `KeyError`, `IndexError` y `ZeroDivisionError` antes de que rompieran producción.';
    }
    if (this.currentLevelId === 'n4') {
      return 'Escribiste la spec primero: el contrato decidió si el código servía.';
    }
    if (this.currentLevelId === 'n5') {
      return 'Convertiste tareas repetidas en scripts que corren solos y no se equivocan.';
    }
    if (this.currentLevelId === 'n12') {
      return 'Mediste la calidad con números: la suite publica fallos:0 y el refactor no cambió la salida. Eso es ingeniería, no intuición.';
    }
    if (this.currentLevelId === 'n11') {
      return 'Cerraste el ciclo con un agente: spec completa, código revisado, pruebas de borde y evidencia. Así se aprueba trabajo de IA.';
    }
    if (this.currentLevelId === 'n10') {
      return 'Empaquetaste tus scripts: rangos, informes, salidas de otras herramientas y opciones. Tienes herramientas, no solo ejercicios.';
    }
    if (this.currentLevelId === 'n9') {
      return 'Tus scripts aguantaron datos reales: archivos, texto sucio, grupos y registros incompletos. Eso es trabajo profesional.';
    }
    if (this.currentLevelId === 'n8') {
      return 'Reconociste los patrones que sostienen un proyecto: estrategia, adaptador, repositorio y observador. Ahora puedes nombrar el diseño, no solo el código.';
    }
    if (this.currentLevelId === 'n7') {
      return 'Leíste un proyecto como un senior: entrada, dato, impacto y decisión. Eso es revisar código, no solo escribirlo.';
    }
    if (this.currentLevelId === 'n6') {
      return 'Explicaste el código antes de correrlo: módulo, dato, patrón y cambio seguro. Así se revisa el trabajo de un agente.';
    }
    if (this.currentLevelId === 'boss') {
      return 'Tu skill quedó verificada: spec, código limpio y evidencia en verde. Eso se publica.';
    }
    if (this.currentLevelId === 'n2') {
      return 'Recorriste los bucles, contaste los fallos y cazaste el `IndexError` en Python real.';
    }
    return 'Leíste el código, apostaste antes de ejecutar y cazaste el bug `average([])` en Python real.';
  },

  isLevelComplete(levelId) {
    const list = LEVELS[levelId] || [];
    return list.length > 0 && list.every((c) => this.progress.completedIds.includes(c.id));
  },

  openLevelsDone() {
    const open = this.mapLevels.filter((l) => l.status !== 'soon');
    return open.length > 0 && open.every((l) => this.isLevelComplete(l.id));
  },

  mapSummary() {
    const open = this.mapLevels.filter((l) => l.status !== 'soon');
    const pending = open.filter((l) => !this.isLevelComplete(l.id)).length;
    const soon = this.mapLevels.length - open.length;
    if (pending === 0) return open.length + ' niveles superados ★';
    return pending + ' nivel' + (pending > 1 ? 'es' : '') + ' abierto' + (pending > 1 ? 's' : '') + ' · ' + soon + ' próximos';
  },

  mapProgressPct() {
    const open = this.mapLevels.filter((l) => l.status !== 'soon');
    const done = open.filter((l) => this.isLevelComplete(l.id)).length;
    return Math.max(6, Math.round((done / this.mapLevels.length) * 100));
  },


  codeLines() {
    return buildCodeLines(this.currentChallenge().code);
  },

  bossFixLines() {
    const fix = this.currentChallenge().bossFixCode;
    return fix ? buildCodeLines(fix) : [];
  },

  earnedStarsCount() {
    return this.progress.completedIds.length;
  },

  availableStarsCount() {
    return Math.max(0, this.earnedStarsCount() - this.progress.starsSpent);
  },

  isChallengeDone(id) {
    return this.progress.completedIds.includes(id);
  },

  // Índice del último reto visitado, por nivel (con respaldo al guardado antiguo de n1).
  lastMiniIndexFor(levelId) {
    const byLevel = this.progress.lastMiniIndexByLevel || {};
    const raw = byLevel[levelId] !== undefined
      ? byLevel[levelId]
      : (levelId === 'n1' ? this.progress.lastMiniIndex : 0);
    const n = Number(raw);
    return Number.isInteger(n) && n >= 0 ? n : 0;
  },

  isLevel1Complete() {
    return this.isLevelComplete('n1');
  },

  isBossDone() {
    const list = this.challenges;
    const boss = list.find((c) => c.isBoss) || list[list.length - 1];
    return boss ? this.isChallengeDone(boss.id) : false;
  },

  syncSelectionForCurrent() {
    const ch = this.currentChallenge();
    this.selectedOptionId = this.progress.selectedBets[ch.id] || '';
    this.lastRun = null;
    this.hintNotice = '';
    this.lessonPhase = 'see';
    this.lessonCollapsed = false;
    this.checkAnswerId = '';
    this.checkFeedback = '';
    this.practiceIndex = 0;
    this.practiceAnswerId = '';
    this.practiceFeedback = '';
  },

  enterLevel(levelId = 'n1', showVictoryIfDone = false) {
    if (!LEVELS[levelId]) levelId = 'n1';
    audioEngine.playTap();
    this.currentLevelId = levelId;
    this.challenges = LEVELS[levelId];
    this.view = 'level';

    // Carga perezosa en segundo plano mientras el alumno lee el código
    warmupPyodide();

    if (showVictoryIfDone && this.isLevelComplete(levelId)) {
      this.levelScreen = 'victory';
    } else {
      this.levelScreen = 'play';
      const firstPending = this.challenges.findIndex((c) => !this.isChallengeDone(c.id));
      this.currentIndex = firstPending >= 0 ? firstPending : 0;
      this.syncSelectionForCurrent();
    }

    this.scrollTop();
    this.$nextTick(() => {
      renderIcons();
      this.animateLevelEntrance();
      if (this.levelScreen === 'play') this.setupLessonAnimation();
      if (this.levelScreen === 'victory') this.animateStarBurst();
    });
  },

  goToMiMapa() {
    audioEngine.playTap();
    this.stopLessonAnimation();
    this.view = 'ruta';
    this.scrollTop();
    this.$nextTick(() => renderIcons());
  },

  abrirNivelDesdeRuta(levelId) {
    audioEngine.playTap();
    this.enterLevel(levelId);
  },

  goToMap() {
    audioEngine.playTap();
    this.stopLessonAnimation();
    this.view = 'map';
    this.scrollTop();
    this.$nextTick(() => {
      renderIcons();
      this.animateMapEntrance();
    });
  },

  tapSoonLevel(level) {
    audioEngine.playMutedKnock();
    this.lockedToast = `${level.number} · «${level.title}» · Próximamente`;
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      this.lockedToast = '';
    }, 2600);
  },

  refreshIcons() {
    this.$nextTick(() => renderIcons());
  },

  formatInlineCode(text) {
    if (!text) return '';
    const escaped = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    return escaped.replace(
      /`([^`]+)`/g,
      '<code class="font-mono text-[0.9em] bg-sand-deep/90 px-1.5 py-0.5 rounded-md text-ink font-medium">$1</code>',
    );
  },
  formatLessonText(text) {
    if (!text) return '';
    const escaped = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    return escaped
      .replace(/`([^`]+)`/g, '<code class="font-mono text-[0.9em] text-sea font-semibold">$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-sea">$1</strong>');
  },

  lessonExampleLines() {
    return this.currentChallenge().lesson?.example || [];
  },

  lessonCaption() {
    return this.currentChallenge().lesson?.steps?.[this.lessonStep]?.caption || '';
  },

  lessonIcon() {
    return this.currentChallenge().lesson?.steps?.[this.lessonStep]?.icon || 'lightbulb';
  },

  lessonLineClass(i) {
    return i === this.lessonStep ? 'bg-sea/25 text-[#FFE082]' : 'text-[#7EE7DC]/75';
  },

  practiceItem() {
    return this.currentChallenge().lesson?.practice?.[this.practiceIndex] || null;
  },

  lessonOptionClass(answerId, correctId, optionId) {
    if (!answerId) return 'bg-sand border border-sea/15 text-ink/80 hover:bg-sea/5';
    if (optionId === correctId) return 'bg-sea/12 border border-sea/50 text-sea font-semibold';
    if (optionId === answerId) return 'bg-coral/12 border border-coral/50 text-ink';
    return 'bg-sand border border-sea/10 text-ink/55';
  },

  answerCheck(id) {
    if (this.checkAnswerId) return;
    const check = this.currentChallenge().lesson.check;
    this.checkAnswerId = id;
    this.checkFeedback = id === check.correctId ? check.right : check.wrong;
    if (id === check.correctId) audioEngine.playDropPlip();
    else audioEngine.playMutedKnock();
  },

  answerPractice(id) {
    if (this.practiceAnswerId) return;
    const item = this.practiceItem();
    if (!item) return;
    this.practiceAnswerId = id;
    this.practiceFeedback =
      id === item.correctId ? item.feedback : 'No exactamente. ' + item.feedback;
    if (id === item.correctId) audioEngine.playDropPlip();
    else audioEngine.playMutedKnock();
  },

  nextPractice() {
    const items = this.currentChallenge().lesson?.practice || [];
    if (this.practiceIndex < items.length - 1) {
      this.practiceIndex += 1;
      this.practiceAnswerId = '';
      this.practiceFeedback = '';
      return;
    }
    this.lessonPhase = 'done';
    this.saveLessonRule();
  },

  goLessonPhase(phase) {
    audioEngine.playTap();
    this.lessonPhase = phase;
  },

  lessonSkip() {
    audioEngine.playTap();
    this.lessonPhase = 'done';
    this.lessonCollapsed = false;
    this.saveLessonRule();
  },

  // Repetir el microcurso desde la fase 1 sin tener que colapsar la tarjeta.
  replayLesson() {
    audioEngine.playTap();
    this.lessonPhase = 'see';
    this.lessonStep = 0;
    this.lessonCollapsed = false;
    this.checkAnswerId = '';
    this.checkFeedback = '';
    this.practiceIndex = 0;
    this.practiceAnswerId = '';
    this.practiceFeedback = '';
    this.stopLessonAnimation();
    this.$nextTick(() => {
      renderIcons();
      this.setupLessonAnimation();
    });
  },

  // ---- Audio por bloque (idea, pregunta, regla) ----
  hasAudio(name) {
    return AUDIO_READY.includes(name);
  },

  playChunk(name) {
    const audio = new Audio('/audio/' + name + '.mp3');
    audio.play().catch(() => {});
  },

  saveLessonRule() {
    const ch = this.currentChallenge();
    this.progress.learnedRules = this.progress.learnedRules || [];
    if (!this.progress.learnedRules.some((r) => r.id === ch.id)) {
      this.progress.learnedRules.push({
        id: ch.id,
        tag: ch.shortLabel,
        text: ch.lesson.takeaway,
      });
      this.persist();
      audioEngine.playDropPlip();
    }
  },

  learnedRuleCount() {
    return (this.progress.learnedRules || []).length;
  },

  ruleFor(id) {
    return (this.progress.learnedRules || []).find((r) => r.id === id) || null;
  },

  startReview() {
    audioEngine.playTap();
    this.reviewActive = true;
    this.reviewIndex = 0;
    this.reviewAnswerId = '';
    this.reviewFeedback = '';
    this.reviewDone = false;
    this.$nextTick(() => renderIcons());
  },

  reviewQuestions() {
    const order = [3, 1, 0, 2];
    return order
      .filter((i) => this.challenges[i])
      .map((i) => ({ id: this.challenges[i].id, tag: this.challenges[i].shortLabel, ...this.challenges[i].lesson.check }));
  },

  reviewQuestion() {
    return this.reviewQuestions()[this.reviewIndex] || null;
  },

  answerReview(id) {
    if (this.reviewAnswerId) return;
    const q = this.reviewQuestion();
    if (!q) return;
    this.reviewAnswerId = id;
    this.reviewFeedback = id === q.correctId ? q.right : q.wrong;
    if (id === q.correctId) audioEngine.playDropPlip();
    else audioEngine.playMutedKnock();
  },

  nextReview() {
    if (this.reviewIndex >= this.reviewQuestions().length - 1) {
      this.reviewDone = true;
      return;
    }
    this.reviewIndex += 1;
    this.reviewAnswerId = '';
    this.reviewFeedback = '';
  },

  closeReview() {
    audioEngine.playTap();
    this.reviewActive = false;
    this.reviewDone = false;
    this.reviewAnswerId = '';
    this.reviewFeedback = '';
    this.$nextTick(() => renderIcons());
  },
  stopLessonAnimation() {
    this._lessonObserver?.disconnect();
    this._lessonObserver = null;
    this._lessonTl?.kill();
    this._lessonTl = null;
  },

  setupLessonAnimation() {
    this.stopLessonAnimation();
    const steps = this.currentChallenge().lesson?.steps || [];
    if (!steps.length || !this.$refs.lessonStage) return;

    this.lessonStep = this.prefersReducedMotion() ? steps.length - 1 : 0;
    this.$nextTick(() => renderIcons());
    if (this.prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return;

    const app = this;
    const tl = gsap.timeline({ repeat: -1, paused: true });
    steps.forEach((_, i) => {
      tl.call(() => {
        app.lessonStep = i;
        renderIcons();
      }, null, i * 1.3);
      tl.to({}, { duration: 1.3 }, i * 1.3);
    });
    this._lessonTl = tl;
    this._lessonObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) tl.play();
        else tl.pause();
      },
      { threshold: 0.35 },
    );
    this._lessonObserver.observe(this.$refs.lessonStage);
  },

  selectMiniLevel(idx) {
    if (idx < 0 || idx >= this.challenges.length) return;
    audioEngine.playTap();
    this.levelScreen = 'play';
    this.currentIndex = idx;
    this.progress.lastMiniIndexByLevel = {
      ...(this.progress.lastMiniIndexByLevel || {}),
      [this.currentLevelId]: idx,
    };
    // El guardado antiguo solo tenía un índice: se mantiene en sincronía para n1.
    if (this.currentLevelId === 'n1') this.progress.lastMiniIndex = idx;
    this.persist();
    this.syncSelectionForCurrent();
    this.refuerzoIndex = 0;
    this.refuerzoOption = null;
    this.refuerzoChecked = false;
    this.scrollTop();
    this.$nextTick(() => {
      renderIcons();
      this.animateLevelEntrance();
      this.setupLessonAnimation();
    });
  },

  selectOption(optionId) {
    audioEngine.playTap();
    const ch = this.currentChallenge();
    this.selectedOptionId = optionId;
    this.progress.selectedBets[ch.id] = optionId;
    this.persist();
  },

  hintLevelUnlocked(challengeId) {
    return Number(this.progress.unlockedHints[challengeId] || 0);
  },

  unlockHint1() {
    const ch = this.currentChallenge();
    if (this.hintLevelUnlocked(ch.id) >= 1) return;
    this.progress.unlockedHints[ch.id] = 1;
    this.persist();
    this.hintNotice = '';
    audioEngine.playDropPlip();
    this.$nextTick(() => renderIcons());
  },

  unlockHint2() {
    const ch = this.currentChallenge();
    if (this.hintLevelUnlocked(ch.id) >= 2) return;

    if (this.availableStarsCount() < 1) {
      audioEngine.playMutedKnock();
      this.hintNotice = 'Necesitas 1 ★ disponible para esta pista. Usa primero la pista gratis o resuelve otro reto.';
      clearTimeout(this._hintTimer);
      this._hintTimer = setTimeout(() => {
        this.hintNotice = '';
      }, 3200);
      return;
    }

    this.progress.starsSpent += 1;
    this.progress.unlockedHints[ch.id] = 2;
    this.persist();
    this.hintNotice = '';
    audioEngine.playDropPlip();
    this.$nextTick(() => renderIcons());
  },

  retryPyodideLoad() {
    audioEngine.playTap();
    warmupPyodide();
  },

  async verifyBet() {
    const ch = this.currentChallenge();
    if (!this.selectedOptionId || this.isRunning) {
      if (!this.selectedOptionId) {
        audioEngine.playMutedKnock();
      }
      return;
    }

    const pickedOption = ch.options.find((o) => o.id === this.selectedOptionId);
    if (!pickedOption) return;

    audioEngine.playTap();
    this.isRunning = true;
    this.progress.attempts[ch.id] = (this.progress.attempts[ch.id] || 0) + 1;
    this.persist();

    try {
      const pyResult = await runPythonVerification(ch.verifyScript);
      const matched =
        pyResult.outcome === ch.expectedOutcome &&
        pickedOption.id === ch.expectedOptionId;

      this.lastRun = {
        matched,
        stdout: pyResult.stdout,
        error: pyResult.error,
        outcome: pyResult.outcome,
        betCode: pickedOption.code,
      };

      if (matched) {
        const firstTime = !this.isChallengeDone(ch.id);
        if (firstTime) {
          this.progress.completedIds.push(ch.id);
          this.persist();
        }
        if (ch.isBoss || firstTime) {
          audioEngine.playStarFanfare();
        } else {
          audioEngine.playDropPlip();
        }
      } else {
        audioEngine.playMutedKnock();
        const btnEl = document.querySelector(`[data-option-id="${pickedOption.id}"]`);
        if (btnEl) {
          btnEl.classList.remove('animate-miss');
          void btnEl.offsetWidth;
          btnEl.classList.add('animate-miss');
        }
      }
    } catch (err) {
      audioEngine.playMutedKnock();
      this.lastRun = {
        matched: false,
        stdout: '',
        error: err?.message || 'Error cargando Pyodide. Revisa tu conexión e inténtalo de nuevo.',
        outcome: 'LOAD_ERROR',
        betCode: pickedOption.code,
      };
    } finally {
      this.isRunning = false;
      this.$nextTick(() => renderIcons());
    }
  },

  goNextChallenge() {
    audioEngine.playTap();
    if (this.currentIndex < this.challenges.length - 1) {
      this.selectMiniLevel(this.currentIndex + 1);
      return;
    }
    this.openVictory();
  },

  openVictory() {
    audioEngine.playStarFanfare();
    this.stopLessonAnimation();
    this.levelScreen = 'victory';
    this.scrollTop();
    this.$nextTick(() => {
      renderIcons();
      this.animateLevelEntrance();
      this.animateStarBurst();
    });
  },

  replayFromStart() {
    audioEngine.playTap();
    this.selectMiniLevel(0);
  },

  resetProgress() {
    audioEngine.playMutedKnock();
    const keepSound = this.soundEnabled;
    this.progress = clearProgress();
    this.progress.soundEnabled = keepSound;
    this.persist();
    this.currentIndex = 0;
    this.levelScreen = 'play';
    this.syncSelectionForCurrent();
    this.$nextTick(() => renderIcons());
  },
}));

window.Alpine = Alpine;
Alpine.start();

// PWA: el service worker se registra SOLO en producción. En desarrollo nunca,
// para que un SW viejo no sirva módulos antiguos (incidente verificado 2026-12-14).
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
