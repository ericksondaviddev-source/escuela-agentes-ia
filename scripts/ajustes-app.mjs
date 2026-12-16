import fs from "node:fs";
import path from "node:path";

const ROOT = "C:\\Users\\USUARIO\\Desktop\\Apps\\Proceso\\Programming_ai_agent_learn_V3";
const ip = path.join(ROOT, "index.html");
const mp = path.join(ROOT, "src", "main.js");
let idx = fs.readFileSync(ip, "utf8");
let main = fs.readFileSync(mp, "utf8");
const fails = [];
function rep(text, oldStr, newStr, label) {
  const n = text.split(oldStr).length - 1;
  if (n !== 1) { fails.push(label + " -> ocurrencias=" + n); return text; }
  console.log("OK:", label);
  return text.replace(oldStr, newStr);
}
const BTN_IDEA = `<button type="button" @click="showIdea = !showIdea" :aria-expanded="showIdea" aria-label="Expandir o contraer La idea" class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-sea/10 text-sea hover:bg-sea/16 transition cursor-pointer shrink-0"><i data-lucide="chevron-up" class="w-4 h-4" x-show="showIdea"></i><i data-lucide="chevron-down" class="w-4 h-4" x-show="!showIdea"></i></button>`;
const BTN_BET = `<button type="button" @click="showBet = !showBet" :aria-expanded="showBet" aria-label="Expandir o contraer Aposta tu respuesta" class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-coral/10 text-coral hover:bg-coral/16 transition cursor-pointer shrink-0"><i data-lucide="chevron-up" class="w-4 h-4" x-show="showBet"></i><i data-lucide="chevron-down" class="w-4 h-4" x-show="!showBet"></i></button>`;

// ---------- 1. Botón de ambiente: icono según estado ----------
idx = rep(idx, `              @click="toggleAmbience()"`,
  `              id="ambience-btn"\n              @click="toggleAmbience()"`, "id boton ambiente");
idx = rep(idx, `<i data-lucide="waves" class="w-4 h-4" :class="ambienceOn ? 'text-coral' : ''"></i>`,
  `<i x-show="ambienceOn" data-lucide="waves" class="w-4 h-4 text-coral"></i><i x-show="!ambienceOn" data-lucide="volume-x" class="w-4 h-4"></i>`, "iconos ambiente");

// ---------- 2. Colapsar "La idea" ----------
idx = rep(idx,
`                <span class="flex-1 h-px bg-sea/12"></span>\n              </div>\n              <p class="text-[15px] text-ink/85 leading-relaxed" x-html="formatLessonText(currentChallenge().lesson.idea)"></p>`,
`                <span class="flex-1 h-px bg-sea/12"></span>\n                ${BTN_IDEA}\n              </div>\n              <div x-show="showIdea" x-transition>\n              <p class="text-[15px] text-ink/85 leading-relaxed" x-html="formatLessonText(currentChallenge().lesson.idea)"></p>`,
"idea: boton + apertura");
idx = rep(idx,
`                <span>Escuchar la idea</span>\n              </button>\n            </div>`,
`                <span>Escuchar la idea</span>\n              </button>\n              </div>\n            </div>`,
"idea: cierre de envoltura");

// ---------- 3. Colapsar "Aposta tu respuesta" ----------
idx = rep(idx,
`                <span class="flex-1 h-px bg-sea/12"></span>\n              </div>\n\n              <p class="text-[15px] font-medium text-ink mb-2.5" x-html="formatInlineCode(currentChallenge().prompt)"></p>`,
`                <span class="flex-1 h-px bg-sea/12"></span>\n                ${BTN_BET}\n              </div>\n              <div x-show="showBet" x-transition>\n\n              <p class="text-[15px] font-medium text-ink mb-2.5" x-html="formatInlineCode(currentChallenge().prompt)"></p>`,
"apuesta: boton + apertura");
idx = rep(idx,
`                </div>\n              </div>\n            </div>\n\n            <!-- ✅ Comprobad + práctica: disponibles pero sin estorbar -->`,
`                </div>\n              </div>\n              </div>\n            </div>\n\n            <!-- ✅ Comprobad + práctica: disponibles pero sin estorbar -->`,
"apuesta: cierre de envoltura");

// ---------- 4. Quitar "Pistas en capas" -> Refuerzo interactivo ----------
const PISTAS_START = idx.indexOf("<!-- Pistas en capas:");
const PIE_MARK = idx.indexOf("<!-- Pie: anterior / siguiente -->");
if (PISTAS_START < 0 || PIE_MARK < 0 || PIE_MARK <= PISTAS_START) {
  fails.push("pistas: marcadores no encontrados start=" + PISTAS_START + " pie=" + PIE_MARK);
} else {
  const REFUERZO = `<!-- Refuerzo: mas pruebas del mismo reto (sin estrella) -->
            <div class="rounded-3xl bg-sand-card border border-sea/14 p-4 space-y-3">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <i data-lucide="repeat" class="w-4 h-4 text-coral"></i>
                  <span class="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink/75">Refuerzo · mismo reto, otro dato</span>
                </div>
                <span class="text-[12px] font-semibold px-2.5 py-0.5 rounded-full bg-sea/10 text-sea">Sin estrella</span>
              </div>
              <p class="text-[13px] text-ink/60 leading-relaxed">Responde otra variante del mismo concepto para afianzar la regla. No gana ni pierde estrellas: es solo practicar.</p>
              <template x-if="variantPractice()">
                <div class="space-y-2.5">
                  <pre class="font-mono text-[13px] text-ink whitespace-pre-wrap break-words leading-relaxed bg-sand border border-sea/12 rounded-xl p-3" x-text="variantPractice().code"></pre>
                  <p class="text-[13px] font-medium text-ink" x-text="variantPractice().prompt"></p>
                  <div class="space-y-1.5">
                    <template x-for="opt in variantPractice().options" :key="'ref-' + opt.id">
                      <button type="button" @click="answerVariant(opt.id)" class="w-full text-left rounded-xl px-3 py-2 text-[13px] transition cursor-pointer border" :class="refuerzoOption === opt.id ? 'bg-sea/10 border-sea font-semibold text-sea' : 'bg-sand border-sea/15 text-ink/80 hover:border-sea/35'" x-text="opt.id + '. ' + opt.text"></button>
                    </template>
                  </div>
                  <p x-show="refuerzoChecked" x-transition class="text-[13px] leading-relaxed" :class="refuerzoOption === variantPractice().correctId ? 'text-sea font-semibold' : 'text-coral font-semibold'" x-text="refuerzoOption === variantPractice().correctId ? '✓ ' + variantPractice().feedback : 'Casi. ' + variantPractice().feedback"></p>
                </div>
              </template>
              <button type="button" @click="newVariant()" class="w-full py-2.5 px-3.5 rounded-2xl bg-sea text-sand text-[13px] font-semibold flex items-center justify-center gap-2 hover:bg-sea-dark transition cursor-pointer">
                <i data-lucide="repeat" class="w-4 h-4"></i> Otra variante del mismo reto
              </button>
            </div>
`;
  idx = idx.slice(0, PISTAS_START) + REFUERZO + "\n            " + idx.slice(PIE_MARK);
  console.log("OK: pistas reemplazado por refuerzo");
}

// ---------- 5. main.js: estado, autoplay y métodos ----------
main = rep(main, `  ambienceOn: false, // río de fondo (Freesound CC0): toggle en cabecera, memoria en localStorage`,
`  ambienceOn: true, // río de fondo (Freesound CC0): toggle en cabecera, memoria en localStorage
  showIdea: true, // secciones colapsables del reto
  showBet: true,
  refuerzoIndex: 0, // variante activa de refuerzo (lesson.practice)
  refuerzoOption: null,
  refuerzoChecked: false,`,
"main: campos de estado");

main = rep(main,
`    try { this._restoreAmbience = localStorage.getItem('ed_ambience') === '1'; } catch {}
    const ambEl = document.getElementById('ed-ambience');
    if (ambEl && this._restoreAmbience) {
      ambEl.volume = 0.35;
      ambEl.play().then(() => { this.ambienceOn = true; }).catch(() => { this.ambienceOn = false; });
    }`,
`    // Ambiente: suena al entrar (salvo que el usuario lo apagara antes).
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
    }`,
"main: autoplay al entrar con reintento al primer gesto");

main = rep(main, `  toggleAmbience() {`,
`  variantPractice() {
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

  toggleAmbience() {`,
"main: metodos de refuerzo");

main = rep(main,
`    this.syncSelectionForCurrent();
    this.scrollTop();`,
`    this.syncSelectionForCurrent();
    this.refuerzoIndex = 0;
    this.refuerzoOption = null;
    this.refuerzoChecked = false;
    this.scrollTop();`,
"main: reset de refuerzo al cambiar de reto");

if (fails.length) {
  console.error("FALLOS:\n" + fails.join("\n"));
  process.exit(1);
}
fs.writeFileSync(ip, idx);
fs.writeFileSync(mp, main);
console.log("GUARDADO index.html (" + idx.length + ") y main.js (" + main.length + ")");