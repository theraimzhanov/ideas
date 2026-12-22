// Runs Python (Pyodide) off the main thread so a slow or endless loop can be stopped.
let py = null;
let base = null;

async function boot(indexURL) {
  if (py) return py;
  base = indexURL;
  importScripts(indexURL + 'pyodide.js');
  py = await loadPyodide({ indexURL });
  return py;
}

self.onmessage = async (e) => {
  const { id, type, code, tests, packages = [], indexURL } = e.data;
  try {
    const p = await boot(indexURL);
    if (packages.length) {
      self.postMessage({ id, type: 'status', text: `Loading ${packages.join(', ')}… (first time ~10 s)` });
      await p.loadPackage(packages);
    }
    let out = '';
    p.setStdout({ batched: s => { out += s + '\n'; } });
    p.setStderr({ batched: s => { out += s + '\n'; } });
    const ns = p.globals.get('dict')();
    let ok = true, error = null;
    try {
      await p.runPythonAsync(code, { globals: ns });
      if (type === 'check') await p.runPythonAsync(tests, { globals: ns });
    } catch (err) {
      ok = false;
      const msg = String(err.message || err);
      // keep the last, most useful lines of the traceback
      error = msg.split('\n').filter(l => l.trim()).slice(-4).join('\n');
    } finally { ns.destroy(); }
    self.postMessage({ id, type: 'done', ok, out, error });
  } catch (err) {
    self.postMessage({ id, type: 'done', ok: false, out: '', error: 'Could not start Python: ' + (err.message || err), fatal: true });
  }
};
