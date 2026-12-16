const KEYWORDS = new Set([
  'def', 'return', 'if', 'elif', 'else', 'for', 'in', 'while', 'and', 'or',
  'not', 'True', 'False', 'None', 'assert', 'print', 'type', 'sum', 'len',
  'try', 'except', 'raise', 'import', 'from', 'as', 'pass', 'break',
]);

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Tokenizador ligero de Python para renderizar líneas con contraste alto y cero dependencias.
 */
export function highlightPythonLine(line) {
  let out = '';
  let i = 0;

  while (i < line.length) {
    const ch = line[i];

    // Comentarios
    if (ch === '#') {
      out += `<span class="py-com">${escapeHtml(line.slice(i))}</span>`;
      break;
    }

    // Cadenas simples o dobles (incluye f"...")
    if ((ch === 'f' || ch === 'r') && (line[i + 1] === '"' || line[i + 1] === "'")) {
      const quote = line[i + 1];
      let j = i + 2;
      while (j < line.length && line[j] !== quote) {
        if (line[j] === '\\') j++;
        j++;
      }
      if (j < line.length) j++;
      out += `<span class="py-str">${escapeHtml(line.slice(i, j))}</span>`;
      i = j;
      continue;
    }

    if (ch === '"' || ch === "'") {
      const quote = ch;
      let j = i + 1;
      while (j < line.length && line[j] !== quote) {
        if (line[j] === '\\') j++;
        j++;
      }
      if (j < line.length) j++;
      out += `<span class="py-str">${escapeHtml(line.slice(i, j))}</span>`;
      i = j;
      continue;
    }

    // Números
    if (/[0-9]/.test(ch) && (i === 0 || !/[A-Za-z0-9_]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[0-9._]/.test(line[j])) j++;
      out += `<span class="py-num">${escapeHtml(line.slice(i, j))}</span>`;
      i = j;
      continue;
    }

    // Identificadores y palabras clave
    if (/[A-Za-z_]/.test(ch)) {
      let j = i;
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) j++;
      const word = line.slice(i, j);
      const nextChar = line[j];

      if (KEYWORDS.has(word)) {
        out += `<span class="py-kw">${escapeHtml(word)}</span>`;
      } else if (nextChar === '(') {
        out += `<span class="py-fn">${escapeHtml(word)}</span>`;
      } else {
        out += escapeHtml(word);
      }
      i = j;
      continue;
    }

    // Operadores y puntuación
    if (/[=+\-*/<>!:%[\](){},.]/.test(ch)) {
      out += `<span class="py-op">${escapeHtml(ch)}</span>`;
      i++;
      continue;
    }

    out += escapeHtml(ch);
    i++;
  }

  return out || '&nbsp;';
}

export function buildCodeLines(source) {
  return source.split('\n').map((raw, idx) => ({
    num: idx + 1,
    html: highlightPythonLine(raw),
  }));
}
