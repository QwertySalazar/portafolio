/* Ciudad nocturna de la portada: capas de edificios, letreros, coches y lluvia. */
(() => {
  const lienzo = document.getElementById("ciudad"), c = lienzo.getContext("2d");
  const quieto = matchMedia("(prefers-reduced-motion: reduce)");
  const AMARILLO = "#fcee0a", CIAN = "#00e5f5", ROJO = "#ff2a4d";
  let tam = 24, W, H, capas, letreros, gotas, coches, visible = true, marco = 0, raton = 0, giro = 0;

  let semilla;
  const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
  const entre = (a, b) => a + azar() * (b - a);

  function capa(prof) { // 0 lejos, 2 cerca
    const k = document.createElement("canvas"), x = k.getContext("2d"), extra = 80;
    k.width = W + extra * 2; k.height = H;
    const tono = ["#3d390f", "#191b1c", "#0a0c12"][prof];
    const luz = [.55, .85, 1][prof];
    for (let px = -20; px < k.width;) {
      const an = entre(38, 92) * (1 + prof * .35), al = H * entre([.42, .3, .16][prof], [.74, .62, .46][prof]), y = H - al;
      x.globalAlpha = 1; x.fillStyle = tono; x.fillRect(px, y, an, al);
      if (azar() > .45) x.fillRect(px + an * .2, y - 16, an * .5, 17);
      if (azar() > .5) {
        x.fillRect(px + an * .45, y - entre(30, 75), 2, 76);
      }
      const t = 3 + prof, paso = t * 2.7, color = azar() > .55 ? AMARILLO : azar() > .35 ? CIAN : ROJO;
      x.fillStyle = color;
      for (let wy = y + 10; wy < H; wy += paso) for (let wx = px + 6; wx < px + an - t - 3; wx += paso)
        if (azar() > .74) { x.globalAlpha = luz * entre(.4, 1); x.fillRect(wx, wy, t, t * .6); }
      if (prof && azar() > .6) { x.globalAlpha = .9; x.fillStyle = color; x.fillRect(px, y, an, 2); }
      px += an + entre(-4, prof * 12);
    }
    return { k, extra, mov: [5, 14, 30][prof] };
  }

  function montar() {
    const caja = lienzo.getBoundingClientRect();
    if (!caja.width) return;
    const d = Math.min(devicePixelRatio || 1, 1.5);
    W = Math.round(caja.width); H = Math.round(caja.height);
    lienzo.width = W * d; lienzo.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
    semilla = 2077;
    capas = [0, 1, 2].map(capa);
    // Los letreros van en los huecos libres, nunca detrás del texto
    const movil = W < 760, arriba = caja.top;
    const borde = (sel, lado) => document.querySelector(sel).getBoundingClientRect()[lado] - arriba;
    const h1 = [borde(".arriba", "bottom"), borde(".glitch", "top")], bajo = [borde(".titular .entrada", "bottom"), borde(".teclado", "top")];
    tam = movil ? 17 : 24;
    const alto = t => t.length * tam * 1.05 + 14;
    letreros = (movil
      ? [["42", .9, h1, ROJO], ["24H", .74, h1, CIAN], ["PHP", .9, bajo, CIAN], ["SQL", .7, bajo, ROJO]]
      : [["QWERTY", .9, [H * .1, H], ROJO], ["42", .97, [H * .34, H], AMARILLO], ["SQL", .57, [borde(".nombre", "top"), bajo[1]], CIAN], ["PHP", .83, [borde(".nombre", "top") - 10, bajo[1]], CIAN], ["24H", .7, [borde(".nombre", "top") + 40, bajo[1]], ROJO]])
      .filter(([t, , [a, b]]) => b - a > alto(t) + 24)
      .map(([t, x, [a, b], color], i) => ({ t, x: W * x, y: movil ? a + (b - a - alto(t)) * (i % 2 ? .75 : .35) : a + 12, color, fase: i * 1.7 + 2 }));
    gotas = Array.from({ length: Math.min(170, W / 6) }, () => ({ x: entre(0, W + 100), y: entre(0, H), l: entre(9, 26), v: entre(9, 17) }));
    coches = Array.from({ length: W < 600 ? 4 : 8 }, (_, i) => ({ x: entre(0, W), y: H * entre(.16, .5), v: entre(.5, 1.7) * (i % 2 ? 1 : -1) }));
    pintar(0);
  }

  function pintar(ms) {
    const cielo = c.createLinearGradient(0, 0, 0, H);
    cielo.addColorStop(0, "#06070c"); cielo.addColorStop(.35, "#262409"); cielo.addColorStop(.72, "#a39408"); cielo.addColorStop(1, "#15140a");
    c.globalAlpha = 1; c.fillStyle = cielo; c.fillRect(0, 0, W, H);
    giro += (raton - giro) * .05;

    capas.forEach((q, i) => {
      c.globalAlpha = 1;
      c.drawImage(q.k, -q.extra + giro * q.mov, scrollY * [.25, .14, .04][i]);
      if (i === 0) coches.forEach(o => {
        const largo = 34 * Math.sign(o.v), g = c.createLinearGradient(o.x - largo, 0, o.x, 0);
        g.addColorStop(0, "#0000"); g.addColorStop(1, o.v > 0 ? ROJO : "#fff");
        c.fillStyle = g; c.fillRect(Math.min(o.x, o.x - largo), o.y, 34, 2);
      });
      if (i === 2) letreros.forEach(s => {
        const falla = Math.sin(ms / 900 + s.fase) > .985 ? .35 : 1;
        const alto = s.t.length * tam * 1.05 + 14, x = s.x + giro * 30, y = s.y + scrollY * .04;
        c.globalAlpha = 1; c.fillStyle = "#090b11"; c.fillRect(x - tam * .75, y - 8, tam * 1.5, alto);
        c.globalAlpha = falla; c.strokeStyle = c.fillStyle = s.color; c.lineWidth = 1.5;
        c.shadowColor = s.color; c.shadowBlur = 14;
        c.strokeRect(x - tam * .75, y - 8, tam * 1.5, alto);
        c.font = `700 ${tam}px Chakra, sans-serif`; c.textAlign = "center"; c.textBaseline = "top";
        [...s.t].forEach((l, n) => c.fillText(l, x, y + n * tam * 1.05));
        c.shadowBlur = 0;
      });
    });

    c.globalAlpha = .3; c.strokeStyle = "#cfefff"; c.lineWidth = 1; c.beginPath();
    gotas.forEach(g => { c.moveTo(g.x, g.y); c.lineTo(g.x - g.l * .22, g.y + g.l); });
    c.stroke();
  }

  function ciclo(ms) {
    marco = 0;
    gotas.forEach(g => { g.y += g.v; g.x -= g.v * .22; if (g.y > H) { g.y = -30; g.x = Math.random() * (W + 100); } });
    coches.forEach(o => { o.x += o.v; if (o.x > W + 60) o.x = -60; if (o.x < -60) o.x = W + 60; });
    pintar(ms);
    seguir();
  }
  const seguir = () => { if (!marco && visible && !quieto.matches && capas) marco = requestAnimationFrame(ciclo); };

  addEventListener("pointermove", e => { if (e.pointerType === "mouse") raton = .5 - e.clientX / innerWidth; });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; seguir(); }).observe(lienzo);
  // En móvil la barra del navegador cambia el alto: solo se rehace si cambia de verdad
  new ResizeObserver(() => {
    const b = lienzo.getBoundingClientRect();
    if (Math.abs(b.width - (W || 0)) > 1 || Math.abs(b.height - (H || 0)) > 1) { montar(); seguir(); }
  }).observe(lienzo);
  quieto.addEventListener("change", seguir);
  document.fonts?.load("700 24px Chakra").then(() => { if (capas) pintar(0); });
})();
