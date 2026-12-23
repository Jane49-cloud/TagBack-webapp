import { build } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const result = await build({
  stdin: {
    contents: `import {createRoot} from 'react-dom/client';
      import {RecoveryDemo} from './components/RecoveryDemo';
      createRoot(document.getElementById('demo')).render(<RecoveryDemo/>);`,
    resolveDir: process.cwd(), loader: 'tsx'
  },
  bundle: true, minify: true, write: false, outdir: 'out',
  jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' }
});
const asset = ext => result.outputFiles.find(file => file.path.endsWith(ext)).text;
const mark = await readFile('public/homuway.svg', 'utf8');
const licenses = await Promise.all(['react','react-dom','scheduler','lucide-react'].map(async name =>
  name + '\n' + await readFile('node_modules/' + name + '/LICENSE','utf8')));
await mkdir('out', {recursive:true});
await writeFile('out/Homuway.html', `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Homuway · Try a recovery</title>
<style>
body{margin:auto;padding:24px 4vw;background:radial-gradient(ellipse at top,#18274f,#080d1d 72%);min-height:100vh;box-sizing:border-box;color:#f7f8ff;font:16px system-ui}
header{display:flex;align-items:center;justify-content:center;gap:10px;font-weight:750;font-size:24px;letter-spacing:-.05em}header svg{width:40px}
details{max-width:960px;margin:24px auto;color:#abbada;font-size:12px}pre{white-space:pre-wrap}
${asset('.css')}
</style><header>${mark}Homuway</header><main id="demo"></main>
<details><summary>Open source credits</summary><pre>${licenses.join('\n').replaceAll('&','&amp;').replaceAll('<','&lt;')}</pre></details>
<script>${asset('.js').replace(/<\/script/gi,'<\\/script')}</script></html>`);
