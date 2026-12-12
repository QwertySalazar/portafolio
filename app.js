const el = (tag, clase, texto) => {
  const n = document.createElement(tag);
  if (clase) n.className = clase;
  if (texto) n.textContent = texto;
  return n;
};
const enlace = (texto, url, clase) => {
  const a = el("a", clase, texto);
  a.href = url;
  if (url.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
  return a;
};
const imagen = p => {
  const i = el("img");
  Object.assign(i, { loading: "lazy", width: 1200, height: 750, alt: `Pantalla de ${p.nombre}`, src: p.imagen });
  return i;
};
const botones = p => {
  const d = el("div", "botones");
  p.enlaces.forEach((e, i) => d.append(enlace(e.texto, e.url, i ? "boton claro" : "boton")));
  return d;
};

function grande(p) {
  const a = el("article", "destacado"), t = el("div");
  if (p.imagen) { const m = el("div", "foto"); m.append(imagen(p)); a.append(m); }
  t.append(el("p", "anio", p.anio), el("h3", "", p.nombre), el("p", "texto", p.texto));
  if (p.nota) t.append(el("p", "nota", p.nota));
  t.append(el("p", "tec", p.tecnologias.join(", ")));
  if (p.enlaces) t.append(botones(p));
  a.append(t);
  return a;
}
function fila(p) {
  const li = el("li"), t = el("div");
  t.append(el("h3", "", p.nombre), el("p", "texto", p.texto), el("p", "tec", p.tecnologias.join(", ")));
  if (p.enlaces) t.append(botones(p));
  t.prepend(el("p", "anio", p.anio));
  if (p.imagen) li.append(imagen(p));
  li.append(t);
  return li;
}

function etapa(x) {
  const li = el("li"), t = el("div");
  t.append(el("h3", "", x.puesto), el("p", "empresa", x.empresa), el("p", "texto", x.texto), el("p", "tec", x.tecnologias.join(", ")));
  li.append(el("span", "fechas", x.fechas), t);
  return li;
}

for (const g of GRUPOS) {
  const proyectos = g.proyectos || [];
  const s = el("section", "grupo ancho"), c = el("div", "cabeza"), k = el("span", "letra", g.tecla);
  s.id = g.id;
  k.setAttribute("aria-hidden", "true");
  c.append(k, el("h2", "", g.nombre));
  s.append(c, el("p", "sub", g.texto), ...proyectos.filter(p => p.destacado).map(grande));
  const resto = proyectos.filter(p => !p.destacado);
  if (resto.length) { const ul = el("ul", "lista"); ul.append(...resto.map(fila)); s.append(ul); }
  if (g.experiencia) { const ol = el("ol", "ruta"); ol.append(...g.experiencia.map(etapa)); s.append(ol); }
  document.getElementById("grupos").append(s);
}

const vias = [
  ...CONTACTO.whatsapp.map(n => [`WhatsApp ${n}`, `https://wa.me/${n.replace(/\D/g, "")}`]),
  ["Enviar correo", CONTACTO.correo && `mailto:${CONTACTO.correo}`],
  ["LinkedIn", CONTACTO.linkedin],
  ["Ver mi GitHub", CONTACTO.github]
].filter(v => v[1]);
document.getElementById("contacto").append(...vias.map(v => enlace(v[0], v[1], "boton claro")));

// Si se entra con un enlace directo a un grupo, la sección acaba de crearse
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

// Teclado físico: Q W E R T Y llevan a su grupo
addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  const t = document.querySelector(`.teclado [data-tecla="${CSS.escape(e.key.toUpperCase())}"]`);
  if (!t) return;
  t.classList.add("pulsada");
  setTimeout(() => { t.classList.remove("pulsada"); t.click(); }, 110);
});

// Mini teclado: aparece al pasar la portada y marca el grupo actual
const barra = document.querySelector(".barra");
new IntersectionObserver(([e]) => {
  barra.classList.toggle("visible", !e.isIntersecting);
  barra.inert = e.isIntersecting;
}).observe(document.querySelector(".teclado"));
const secciones = [...document.querySelectorAll(".grupo, .cierre")];
const marcar = () => {
  const alFinal = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const actual = alFinal ? secciones.at(-1)
    : secciones.filter(s => s.getBoundingClientRect().top <= innerHeight * .2).at(-1);
  barra.querySelectorAll("a").forEach(a =>
    actual && a.hash === "#" + actual.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
};
addEventListener("scroll", marcar, { passive: true });
marcar();

// Barrido de luz la primera vez que se ve cada captura
const fotos = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("vista"); fotos.unobserve(e.target); }
}), { threshold: .35 });
document.querySelectorAll(".foto").forEach(f => fotos.observe(f));
