// Mundo 3D em linha para as cenas do motor (desde o vídeo 10). Usa kit/three.js (window.TRES).
//
// O desenho é traço claro de espessura constante sobre volumes escuros: cada peça tem um
// miolo na cor do fundo, que esconde o que está atrás, e as arestas por cima.
//
//   const w = Mundo3D({ canvas, fov: 40, neblina: [40, 320] });
//   w.solido(geometria, { miolo, traco, largura, angulo })   // volume + arestas
//   w.linhas([[p, p, ...], ...], { cor, largura })           // polilinhas soltas
//   w.fio(pontos, { cor, largura })                          // linha que cresce: .cresce(0..1)
//   w.brilho({ cor, tamanho })                               // clarão redondo
//   w.camera([{ t, pos, alvo, parado }])                     // trilho contínuo, sem corte
//   w.desenha(t)                                             // em desenhar(t); só depende de t
//   w.projeta([x, y, z])                                     // mundo -> pixels do palco
(function () {
  const T = window.TRES;
  const L = 1080, A = 1920;
  const COR = { noite: 0x17110e, grafite: 0x2a211c, linho: 0xf3ede2, brasa: 0xf0641e };
  const v = (p) => (p.isVector3 ? p : new T.Vector3(...p));

  window.Mundo3D = function ({ canvas, fov = 40, neblina = [40, 320], fundo = COR.noite }) {
    const gl = new T.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
    gl.setPixelRatio(1);
    gl.setSize(L, A, false);
    gl.setClearColor(fundo, 1);
    const cena = new T.Scene();
    cena.fog = new T.Fog(fundo, ...neblina);
    const cam = new T.PerspectiveCamera(fov, L / A, 0.1, 1200);

    const materialLinha = ({ cor = COR.linho, largura = 3, opacidade = 1, neblina = true, soma = false }) => {
      const m = new T.LineMaterial({ color: cor, linewidth: largura, transparent: opacidade < 1 || soma, opacity: opacidade, fog: neblina });
      if (soma) { m.blending = T.AdditiveBlending; m.depthWrite = false; }
      m.resolution.set(L, A);
      return m;
    };
    const solido = (geo, { miolo = COR.noite, angulo = 25, pai = cena, ...traco } = {}) => {
      const g = new T.Group();
      const malha = new T.Mesh(geo, new T.MeshBasicMaterial({ color: miolo, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2 }));
      const arestas = new T.LineSegments2(new T.LineSegmentsGeometry().fromEdgesGeometry(new T.EdgesGeometry(geo, angulo)), materialLinha(traco));
      g.add(malha, arestas);
      pai.add(g);
      return Object.assign(g, { malha, arestas });
    };
    const linhas = (polis, { pai = cena, ...traco } = {}) => {
      const pos = [];
      for (const p of polis) for (let i = 1; i < p.length; i++) pos.push(...v(p[i - 1]).toArray(), ...v(p[i]).toArray());
      const n = new T.LineSegments2(new T.LineSegmentsGeometry().setPositions(pos), materialLinha(traco));
      pai.add(n);
      return n;
    };
    const fio = (pontos, { pai = cena, ...traco } = {}) => {
      const n = linhas([pontos], { pai, ...traco });
      const total = pontos.length - 1;
      n.cresce = (u) => {
        n.geometry.instanceCount = Math.round(Math.max(0, Math.min(1, u)) * total);
        n.visible = u > 0;
        return n;
      };
      return n;
    };
    let discoTex = null;
    const brilho = ({ cor = COR.brasa, tamanho = 1, opacidade = 0.5, pai = cena } = {}) => {
      if (!discoTex) {
        const c = document.createElement('canvas');
        c.width = c.height = 256;
        const x = c.getContext('2d');
        const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
        for (let i = 0; i <= 16; i++) g.addColorStop(i / 16, `rgba(255,255,255,${Math.pow(1 - i / 16, 2.4)})`);
        x.fillStyle = g;
        x.fillRect(0, 0, 256, 256);
        discoTex = new T.CanvasTexture(c);
      }
      const s = new T.Sprite(new T.SpriteMaterial({ map: discoTex, color: cor, transparent: true, opacity: opacidade, blending: T.AdditiveBlending, depthWrite: false, fog: false }));
      s.scale.setScalar(tamanho);
      pai.add(s);
      return s;
    };

    // Trilho da câmera: cúbica monótona (PCHIP) em cada eixo. Posição e velocidade são
    // contínuas, e a câmera nunca passa do ponto de uma chave, mesmo quando a seguinte
    // está longe. `parado: true` chega e sai com velocidade zero.
    let chaves = [];
    const trilho = (campo, t) => {
      const n = chaves.length;
      if (t <= chaves[0].t) return v(chaves[0][campo]).clone();
      if (t >= chaves[n - 1].t) return v(chaves[n - 1][campo]).clone();
      const i = chaves.findIndex((c, j) => t >= c.t && t < chaves[j + 1].t);
      const tangente = (j) => {
        if (chaves[j].parado) return new T.Vector3();
        const sec = (p, q) => v(q[campo]).clone().sub(v(p[campo])).divideScalar(q.t - p.t);
        if (j === 0) return sec(chaves[0], chaves[1]);
        if (j === n - 1) return sec(chaves[n - 2], chaves[n - 1]);
        const a = sec(chaves[j - 1], chaves[j]), b = sec(chaves[j], chaves[j + 1]);
        const h0 = chaves[j].t - chaves[j - 1].t, h1 = chaves[j + 1].t - chaves[j].t, w1 = 2 * h1 + h0, w2 = h1 + 2 * h0;
        const f = (x, y) => (x * y <= 0 ? 0 : (w1 + w2) / (w1 / x + w2 / y));
        return new T.Vector3(f(a.x, b.x), f(a.y, b.y), f(a.z, b.z));
      };
      const a = chaves[i], b = chaves[i + 1], d = b.t - a.t, u = (t - a.t) / d, u2 = u * u, u3 = u2 * u;
      return v(a[campo]).clone().multiplyScalar(2 * u3 - 3 * u2 + 1)
        .addScaledVector(tangente(i), d * (u3 - 2 * u2 + u))
        .addScaledVector(v(b[campo]), -2 * u3 + 3 * u2)
        .addScaledVector(tangente(i + 1), d * (u3 - u2));
    };

    return {
      T, COR, cena, cam, gl, solido, linhas, fio, brilho,
      camera(lista) {
        lista.forEach((c, i) => { if (i && c.t <= lista[i - 1].t) throw new Error(`Câmera 3D: a chave ${i} (${c.t} s) não vem depois da anterior.`); });
        chaves = lista;
      },
      posiciona(t) {
        cam.position.copy(trilho('pos', t));
        cam.lookAt(trilho('alvo', t));
        cam.updateMatrixWorld();
      },
      desenha() { gl.render(cena, cam); },
      projeta(p) {
        const q = v(p).clone().project(cam);
        return [(q.x + 1) * L / 2, (1 - q.y) * A / 2, q.z < 1];
      },
    };
  };
})();
