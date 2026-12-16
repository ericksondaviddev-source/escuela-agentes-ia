const PYODIDE_VERSION = 'v0.27.4';
const PYODIDE_INDEX_URL = `https://cdn.jsdelivr.net/pyodide/${PYODIDE_VERSION}/full/`;
const PYODIDE_MODULE_URL = `${PYODIDE_INDEX_URL}pyodide.mjs`;

let pyodidePromise = null;
let pyodideInstance = null;
let currentStatus = 'idle'; // 'idle' | 'loading' | 'ready' | 'error'
let lastError = '';
const listeners = new Set();

function notify(status, error = '') {
  currentStatus = status;
  lastError = error;
  listeners.forEach((cb) => {
    try {
      cb(status, error);
    } catch {
      // noop
    }
  });
}

export function subscribePyodideStatus(cb) {
  listeners.add(cb);
  cb(currentStatus, lastError);
  return () => listeners.delete(cb);
}

/**
 * Carga Pyodide de forma perezosa desde CDN y lo deja cacheado en memoria y navegador.
 */
export async function ensurePyodide() {
  if (pyodideInstance) {
    notify('ready');
    return pyodideInstance;
  }
  if (pyodidePromise) {
    return pyodidePromise;
  }

  notify('loading');

  pyodidePromise = (async () => {
    try {
      const mod = await import(/* @vite-ignore */ PYODIDE_MODULE_URL);
      const instance = await mod.loadPyodide({
        indexURL: PYODIDE_INDEX_URL,
      });
      pyodideInstance = instance;
      notify('ready');
      return instance;
    } catch (err) {
      pyodidePromise = null;
      const msg = err?.message || 'No se pudo cargar el motor Python.';
      notify('error', msg);
      throw err;
    }
  })();

  return pyodidePromise;
}

export function warmupPyodide() {
  return ensurePyodide().catch(() => null);
}

/**
 * Ejecuta un script de verificación en Python real dentro de un espacio aislado.
 * El script debe asignar un diccionario JSON serializado a `_ed_result_json` o imprimir en stdout.
 */
export async function runPythonVerification(verifyScript) {
  const pyodide = await ensurePyodide();

  const wrapper = `
import io, json, contextlib, traceback

_ed_stdout = io.StringIO()
_ed_stderr = io.StringIO()
_ed_ns = {}
_ed_payload = {"outcome": "", "stdout": "", "error": ""}

with contextlib.redirect_stdout(_ed_stdout), contextlib.redirect_stderr(_ed_stderr):
    try:
        exec(${JSON.stringify(verifyScript)}, _ed_ns)
        if "_ed_outcome" in _ed_ns:
            _ed_payload["outcome"] = str(_ed_ns["_ed_outcome"])
    except Exception as exc:
        _ed_payload["error"] = f"{type(exc).__name__}: {exc}"
        _ed_payload["outcome"] = type(exc).__name__

_ed_out_text = _ed_stdout.getvalue().strip()
_ed_err_text = _ed_stderr.getvalue().strip()
if _ed_err_text and not _ed_payload["error"]:
    _ed_payload["error"] = _ed_err_text
_ed_payload["stdout"] = _ed_out_text
if not _ed_payload["outcome"]:
    _ed_payload["outcome"] = _ed_out_text

json.dumps(_ed_payload)
`;

  const rawJson = await pyodide.runPythonAsync(wrapper);
  return JSON.parse(rawJson);
}
