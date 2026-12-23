// Câmera com profundidade para as cenas do motor (desde o vídeo 09).
//
// O mundo é um <svg> com camadas <g data-prof="p">. p = 1 é o plano da ação; menos de 1
// fica atrás (anda e cresce menos); mais de 1 fica na frente. A posição sai só de t.
//
//   const cam = Camera({ ancora: [540, 900], inicio: { x: 540, y: 900, s: 1 } });
//   cam.vai(quando, duracao, { x, y, s }, 'ease');   // movimentos em ordem, sem sobrepor
//   cam.treme(quando, amplitude);                    // tranco curto (batida)
//   cam.aplica(t, camadas);                          // em desenhar(t)
//   cam.projeta(t, [x, y], p)                        // mundo -> pixels do palco
//
// No zoom, a escala anda em progressão geométrica e o foco acompanha 1/s: o alvo segue
// uma linha reta na tela, sem a curva que o zoom linear dá.
(function () {
  window.Camera = function ({ ancora = [540, 900], inicio }) {
    const passos = [];
    const trancos = [];
    const fim = () => (passos.length ? passos[passos.length - 1].para : inicio);
    const mistura = (a, b, u) => {
      const s = a.s * Math.pow(b.s / a.s, u);
      const v = Math.abs(1 / a.s - 1 / b.s) < 1e-4 ? u : 1 - (1 / s - 1 / b.s) / (1 / a.s - 1 / b.s);
      return { x: a.x + (b.x - a.x) * v, y: a.y + (b.y - a.y) * v, s };
    };
    const pose = (t) => {
      let p = inicio;
      for (const k of passos) {
        if (t < k.t) break;
        p = t >= k.t + k.d ? k.para : mistura(k.de, k.para, k.ease((t - k.t) / k.d));
      }
      return p;
    };
    const tranco = (t) => {
      let x = 0, y = 0;
      for (const k of trancos) {
        const d = t - k.t;
        if (d < 0 || d > 0.6) continue;
        const a = k.a * Math.exp(-9 * d);
        x += a * Math.sin(d * 58);
        y += a * 0.4 * Math.sin(d * 47);
      }
      return [x, y];
    };
    const matriz = (t, p) => {
      const c = pose(t);
      const s = Math.pow(c.s, p);
      const fx = ancora[0] + (c.x - ancora[0]) * p;
      const fy = ancora[1] + (c.y - ancora[1]) * p;
      const [dx, dy] = tranco(t);
      return { s, x: ancora[0] - fx * s + dx * p, y: ancora[1] - fy * s + dy * p };
    };
    return {
      vai(t, d, alvo, ease = 'power3.inOut') {
        const ant = passos[passos.length - 1];
        if (ant && t < ant.t + ant.d - 1e-6) throw new Error(`Câmera: o movimento de ${t.toFixed(2)} s começa antes de o anterior acabar (${(ant.t + ant.d).toFixed(2)} s).`);
        if (d <= 0) throw new Error(`Câmera: duração ${d} em ${t.toFixed(2)} s.`);
        const de = fim();
        passos.push({ t, d, de, para: { ...de, ...alvo }, ease: gsap.parseEase(ease) });
        return this;
      },
      treme(t, a = 10) {
        trancos.push({ t, a });
        return this;
      },
      pose,
      projeta(t, [x, y], p = 1) {
        const m = matriz(t, p);
        return [m.x + x * m.s, m.y + y * m.s];
      },
      aplica(t, camadas) {
        for (const g of camadas) {
          const m = matriz(t, parseFloat(g.dataset.prof));
          g.setAttribute('transform', `translate(${m.x.toFixed(3)} ${m.y.toFixed(3)}) scale(${m.s.toFixed(5)})`);
        }
      },
    };
  };
})();
