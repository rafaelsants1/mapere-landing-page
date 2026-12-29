// Rascunho mudo de um trecho, para ver o movimento antes de existir a narração.
// Divide o trecho em partes e captura todas ao mesmo tempo, cada uma num navegador.
// Com --som, junta a narracao.wav (volume ajustado) para uma prévia com voz.
// Uso:
//   node _motor/rascunho.mjs 10 [de] [ate] [--partes 3] [--som] [--saida x.mp4]    segundos ou marcas, ex.: 0 L2fim+0.5
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { ALTURA, FPS, LARGURA, abrirCena, instante, pastaDoVideo } from './palco.mjs';

const [arg, ...resto] = process.argv.slice(2);
const video = pastaDoVideo(arg);
const opcao = (nome, padrao) => (resto.includes(nome) ? resto[resto.indexOf(nome) + 1] : padrao);
const limites = resto.filter((a, i) => !a.startsWith('--') && !['--partes', '--saida'].includes(resto[i - 1]));
const partes = Number(opcao('--partes', 3));
const pasta = join(video, '_fonte', 'previa');
const saida = resolve(opcao('--saida', join(pasta, 'rascunho-mudo.mp4')));
const temp = join(pasta, '_rascunho');
mkdirSync(temp, { recursive: true });

const cenas = await Promise.all(Array.from({ length: partes }, () => abrirCena(video)));
const { marcas, duracao } = cenas[0];
const tempo = (x) => instante(/^\d/.test(x) ? Number(x) : x, marcas);
const n0 = Math.round((limites[0] ? tempo(limites[0]) : 0) * FPS);
const n1 = Math.round(Math.min(limites[1] ? tempo(limites[1]) : duracao, duracao) * FPS);
const comeco = Date.now();

const arquivos = await Promise.all(cenas.map(async ({ browser, page }, i) => {
  const de = n0 + Math.floor(((n1 - n0) * i) / partes);
  const ate = n0 + Math.floor(((n1 - n0) * (i + 1)) / partes);
  const arquivo = join(temp, `parte-${i}.mp4`);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-vf', 'format=yuv420p', '-c:v', 'libx264', '-preset', 'fast', '-crf', '20', arquivo], { stdio: ['pipe', 'inherit', 'inherit'] });
  const fim = new Promise((ok, erro) => { ff.on('error', erro); ff.on('close', (c) => (c === 0 ? ok() : erro(new Error(`ffmpeg saiu com código ${c}`)))); });
  for (let n = de; n < ate; n++) {
    await page.evaluate((s) => window.__ir(s), n / FPS);
    const img = await page.screenshot({ type: 'jpeg', quality: 95, clip: { x: 0, y: 0, width: LARGURA, height: ALTURA } });
    if (!ff.stdin.write(img)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await browser.close();
  await fim;
  return arquivo;
}));
const lista = join(temp, 'lista.txt');
writeFileSync(lista, arquivos.map((a) => `file '${a.replace(/\\/g, '/')}'`).join('\n'));
const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lista, '-c', 'copy', '-movflags', '+faststart', saida], { encoding: 'utf8' });
if (r.status !== 0) throw new Error(`ffmpeg não juntou as partes: ${r.stderr}`);
if (resto.includes('--som')) {
  const mudo = join(temp, 'mudo.mp4');
  renameSync(saida, mudo);
  const s = spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', mudo, '-ss', String(n0 / FPS), '-i', join(video, '_fonte', 'audio', 'narracao.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000', '-c:a', 'aac', '-b:a', '160k', '-ac', '2', '-t', String((n1 - n0) / FPS), '-movflags', '+faststart', saida], { encoding: 'utf8' });
  if (s.status !== 0) throw new Error(`ffmpeg não juntou a voz: ${s.stderr}`);
}
rmSync(temp, { recursive: true, force: true });
console.log(`${saida}: ${n1 - n0} quadros em ${((Date.now() - comeco) / 1000).toFixed(0)} s, ${partes} partes`);
