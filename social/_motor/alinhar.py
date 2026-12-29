"""Tempo de cada palavra de uma take, sem serviço externo.

Serve para vozes que não vêm com transcrição (Gemini, gravação própria). As pausas da
take dão o começo e o fim de cada trecho entre . ? ! e dois-pontos: entre todas as pausas,
ficam as que melhor casam com a duração de cada trecho na voz do Windows. Dentro dele, a
fala é comparada (MFCC + DTW) com a voz pt-BR do Windows dizendo o mesmo texto, que
informa quando cada palavra começa. Não confere SE a take disse o texto certo: ouça.

Uso: python _motor/alinhar.py 09 a [--pausa 0.1]
Lê  _fonte/audio/narracao-take-a.mp3 e escreve narracao-take-a.palavras.json,
no formato que o narracao.mjs lê.
"""
import json, re, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from scipy.fft import dct
from scipy.spatial.distance import cdist

TAXA, PASSO, JAN = 16000, 160, 400
sys.stdout.reconfigure(encoding='utf8')
nn, take = sys.argv[1], sys.argv[2]
pausa = float(sys.argv[sys.argv.index('--pausa') + 1]) if '--pausa' in sys.argv else 0.1
raiz = Path(__file__).resolve().parent.parent
video = next(p for p in raiz.iterdir() if p.is_dir() and p.name.startswith(nn + '-'))
audio = video / '_fonte' / 'audio'
roteiro = json.loads((video / '_fonte' / 'roteiro.json').read_text(encoding='utf8'))


def pcm(arq):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(arq), '-f', 's16le', '-ac', '1', '-ar', str(TAXA), '-'],
                       capture_output=True, check=True).stdout
    return np.frombuffer(b, np.int16) / 32768


def quadros(x):
    n = max(1, 1 + (len(x) - JAN) // PASSO)
    x = np.pad(x, (0, max(0, JAN + (n - 1) * PASSO - len(x))))
    return x[np.arange(JAN)[None] + PASSO * np.arange(n)[:, None]]


def mfcc(x):
    e = np.abs(np.fft.rfft(quadros(np.append(x[0], x[1:] - 0.97 * x[:-1])) * np.hamming(JAN), 512)) ** 2
    mel = lambda f: 2595 * np.log10(1 + f / 700)
    pts = 700 * (10 ** (np.linspace(mel(80), mel(7600), 28) / 2595) - 1)
    bins = np.fft.rfftfreq(512, 1 / TAXA)
    banco = np.array([np.clip(np.minimum((bins - a) / (b - a), (c - bins) / (c - b)), 0, None)
                      for a, b, c in zip(pts, pts[1:], pts[2:])])
    c = dct(np.log(e @ banco.T + 1e-8), axis=1, norm='ortho')[:, :13]
    c = np.hstack([c, np.gradient(c, axis=0)]) if len(c) > 1 else np.hstack([c, c * 0])
    return (c - c.mean(0)) / (c.std(0) + 1e-6)


def fala(x, limiar, pausa=0.25):
    """Trechos com som [(ini, fim)], juntando pausas menores que `pausa`."""
    r = np.sqrt((quadros(x) ** 2).mean(1)) > 10 ** (limiar / 20)
    t, saida = np.where(r)[0], []
    for i in t:
        a, b = i * PASSO / TAXA, (i * PASSO + JAN) / TAXA
        if saida and a - saida[-1][1] < pausa:
            saida[-1][1] = b
        else:
            saida.append([a, b])
    return [s for s in saida if s[1] - s[0] > 0.08]


# 1. Texto falado, em trechos.
texto = ' '.join(re.sub(r'\[[^\]]*\]|\{[^}]*\}', ' ', l['fala']) for l in roteiro['linhas'])
trechos, atual = [], []
for w in texto.split():
    atual.append(w)
    if re.search(r'[.?!:]$', w):
        trechos.append(atual); atual = []

x = pcm(audio / f'narracao-take-{take}.mp3')
sons = fala(x, -42, pausa)
if len(sons) < len(trechos):
    print('A take tem', len(sons), 'trechos de fala e o roteiro tem', len(trechos), '- diminua --pausa.')
    for s in sons: print('  %.2f - %.2f' % tuple(s))
    sys.exit(1)

# 2. A voz do Windows diz cada trecho e informa o começo de cada palavra.
tmp = Path(tempfile.mkdtemp())
(tmp / 'trechos.json').write_text(json.dumps([' '.join(t) for t in trechos]), encoding='ascii')
(tmp / 'diz.ps1').write_text(r'''
param($pasta)
Add-Type -AssemblyName System.Speech
$lista = [IO.File]::ReadAllText("$pasta\trechos.json") | ConvertFrom-Json
$s = New-Object System.Speech.Synthesis.SpeechSynthesizer
$s.SelectVoice('Microsoft Maria Desktop')
$fmt = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(16000, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen, [System.Speech.AudioFormat.AudioChannel]::Mono)
$i = 0
foreach ($t in $lista) {
  # 16 kHz de propósito: em outra taxa, o AudioPosition do Windows sai na escala errada.
  $s.SetOutputToWaveFile("$pasta\$i.wav", $fmt)
  $id = "w$i"
  Register-ObjectEvent $s SpeakProgress -SourceIdentifier $id | Out-Null
  $s.Speak($t)
  $s.SetOutputToNull()
  Start-Sleep -Milliseconds 150
  Get-Event -SourceIdentifier $id -ErrorAction SilentlyContinue | ForEach-Object {
    $a = $_.SourceEventArgs
    '{0};{1};{2}' -f $i, $a.CharacterPosition, [int]$a.AudioPosition.TotalMilliseconds
    Remove-Event -EventIdentifier $_.EventIdentifier
  }
  Unregister-Event -SourceIdentifier $id
  $i++
}
''', encoding='utf-8-sig')
r = subprocess.run(['powershell', '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', str(tmp / 'diz.ps1'), str(tmp)],
                   capture_output=True, text=True)
marcas = {}
for l in r.stdout.split():
    i, c, ms = map(int, l.split(';'))
    marcas.setdefault(i, {})[c] = ms / 1000

# Quais pausas da take separam os trechos: programação dinâmica. Custo = quanto a duração
# foge da esperada (a do Windows, na velocidade média da take), menos um bônus por pausa longa.
refs = [pcm(tmp / f'{i}.wav') for i in range(len(trechos))]
esperado = []
for r_ in refs:
    l_ = fala(r_, -45)
    esperado.append(l_[-1][1] - l_[0][0])
ritmo = sum(b - a for a, b in sons) / sum(esperado)
T, S = len(trechos), len(sons)
custo, volta = np.full((T + 1, S + 1), np.inf), np.zeros((T + 1, S + 1), int)
custo[0, 0] = 0
for i in range(1, T + 1):
    for k in range(i, S + 1):
        bonus = 2 * min(0.5, sons[k][0] - sons[k - 1][1]) if k < S else 0
        for j in range(i - 1, k):
            c = custo[i - 1, j] + 4 * np.log((sons[k - 1][1] - sons[j][0]) / (esperado[i - 1] * ritmo)) ** 2 - bonus
            if c < custo[i, k]:
                custo[i, k], volta[i, k] = c, j
juntos, k = [], S
for i in range(T, 0, -1):
    j = volta[i, k]
    juntos.append((sons[j][0], sons[k - 1][1])); k = j
sons = juntos[::-1]
for ws, e, (a, b) in zip(trechos, esperado, sons):
    fora = (b - a) / (e * ritmo)
    print('%6.2f %6.2f  x%.2f%s  %s' % (a, b, fora, ' CONFIRA' if not 0.6 < fora < 1.6 else '', ' '.join(ws)))
print()

# 3. DTW trecho a trecho: leva o começo de cada palavra da referência para a take.
palavras = []
for i, (ws, (ini, fim)) in enumerate(zip(trechos, sons)):
    pos, c = [], 0
    for w in ws:
        pos.append(c); c += len(w) + 1
    m = marcas.get(i, {})
    falta = [w for w, p in zip(ws, pos) if p not in m]
    if falta:
        sys.exit(f'A voz do Windows não marcou {falta} no trecho {i + 1}. {r.stderr[:300]}')
    ref = refs[i]
    lim = fala(ref, -45)
    ra, rb = lim[0][0], lim[-1][1]
    A, B = mfcc(ref[int(ra * TAXA):int(rb * TAXA)]), mfcc(x[int(ini * TAXA):int(fim * TAXA)])
    D = cdist(A, B)
    n, k = D.shape
    C = np.full((n + 1, k + 1), np.inf); C[0, 0] = 0
    for a in range(1, n + 1):
        for b in range(1, k + 1):
            C[a, b] = D[a - 1, b - 1] + min(C[a - 1, b - 1], C[a - 1, b] + 0.5, C[a, b - 1] + 0.5)
    a, b, mapa = n, k, {}
    while a and b:
        mapa.setdefault(a - 1, []).append(b - 1)
        o = np.argmin([C[a - 1, b - 1], C[a - 1, b], C[a, b - 1]])
        a, b = (a - 1, b - 1) if o == 0 else (a - 1, b) if o == 1 else (a, b - 1)
    ts = [ini]
    for p in pos[1:]:
        q = int(np.clip((m[p] - ra) * TAXA / PASSO, 0, n - 1))
        ts.append(max(ts[-1] + 0.05, ini + float(np.mean(mapa[q])) * PASSO / TAXA))
    ts.append(fim)
    for j, w in enumerate(ws):
        palavras.append({'text': w, 'type': 'word', 'start': round(ts[j], 3), 'end': round(max(ts[j] + 0.04, ts[j + 1] - 0.01), 3)})

saida = Path(sys.argv[sys.argv.index('--saida') + 1]) if '--saida' in sys.argv else audio / f'narracao-take-{take}.palavras.json'
saida.write_text(json.dumps({'origem': '_motor/alinhar.py (pausas + DTW com a voz do Windows)', 'words': palavras}, ensure_ascii=False, indent=1), encoding='utf8')
for p in palavras: print('%6.2f %6.2f  %s' % (p['start'], p['end'], p['text']))
