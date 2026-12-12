/* TODO LO EDITABLE ESTÁ AQUÍ.
   Para añadir un proyecto, copia un bloque { ... } dentro de su grupo.
   - destacado: true  -> sale grande, con captura
   - imagen, enlaces  -> opcionales                                        */

const CONTACTO = {
  github: "https://github.com/QwertySalazar",
  whatsapp: ["+41 77 204 32 89", "+34 612 27 13 45"],
  correo: "",
  linkedin: "https://pe.linkedin.com/in/luisqwerty"
};

const GRUPOS = [
  {
    tecla: "W", id: "webs", nombre: "Webs",
    texto: "Páginas para que un negocio se presente y reciba clientes.",
    proyectos: [
      {
        nombre: "Maya Tours Roma", anio: "2026", destacado: true, imagen: "img/maya.webp",
        texto: "Web para una empresa de tours en Roma. Está en español, inglés e italiano, tiene modo oscuro y lleva las reservas a WhatsApp.",
        tecnologias: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
        enlaces: [{ texto: "Ver código", url: "https://github.com/QwertySalazar/maya-tours-roma" }]
      },
      {
        nombre: "PRODEF", anio: "2023", imagen: "img/prodef.webp",
        texto: "Web de una empresa de préstamos. Trabajé en ella y en su intranet desde el área de sistemas.",
        tecnologias: ["HTML", "CSS", "JavaScript"]
      },
      {
        nombre: "Manager & Engineer Green", anio: "2019", imagen: "img/megreen.webp",
        texto: "Web de una consultora ambiental, hecha en equipo.",
        tecnologias: ["PHP", "HTML", "CSS"]
      }
    ]
  },
  {
    tecla: "E", id: "empresa", nombre: "Empresa",
    texto: "Sistemas para vender, controlar la caja y llevar el almacén.",
    proyectos: [
      {
        nombre: "Ahorrápido", anio: "2026", destacado: true, imagen: "img/ahorra.webp",
        texto: "Tienda online y gestión para una frutería. Incluye punto de venta, cierre de caja y un semáforo que bloquea la venta de un producto hasta confirmar su precio del día.",
        tecnologias: ["PHP", "Laravel", "MySQL", "Tailwind CSS"]
      },
      {
        nombre: "BODE", anio: "2022",
        texto: "Buscador de boletas y facturas guardadas en el servidor.",
        tecnologias: ["PHP", "HTML", "CSS"]
      }
    ]
  },
  {
    tecla: "R", id: "restaurantes", nombre: "Restaurantes",
    texto: "Programo el software con el que los negocios de comida reciben y organizan sus pedidos.",
    proyectos: [
      {
        nombre: "Control Delivery", anio: "2026",
        texto: "Software para que una empresa organice sus pedidos y repartidores en un mapa. En desarrollo.",
        tecnologias: ["JavaScript", "Leaflet", "MQTT", "Kotlin"]
      },
      {
        nombre: "Nexfood", anio: "2026", destacado: true, imagen: "img/nexfood.webp",
        texto: "Menú digital con más de 220 productos. El cliente pide desde el móvil, el pedido llega por WhatsApp y el repartidor recibe su tirilla en PDF.",
        tecnologias: ["JavaScript", "HTML", "CSS", "jsPDF"],
        enlaces: [
          { texto: "Abrir Nexfood", url: "https://qwertysalazar.github.io/nexfood/" },
          { texto: "Ver código", url: "https://github.com/QwertySalazar/nexfood" }
        ]
      }
    ]
  },
  {
    tecla: "T", id: "taller", nombre: "Taller",
    texto: "Herramientas que hago para quitarme trabajo de encima.",
    proyectos: [
      {
        nombre: "Qwerty.IA", anio: "2026", destacado: true, imagen: "img/qia.webp",
        texto: "App de Android para manejar mi PC desde el móvil: abre la consola de Windows o le pide las cosas a una IA.",
        tecnologias: ["Node.js", "Java", "Android", "Cloudflare Tunnel"]
      },
      {
        nombre: "Mensajes programados", anio: "2025",
        texto: "Programa de escritorio que envía mensajes de WhatsApp a la hora que elijas.",
        tecnologias: ["Python", "PyQt6", "PyWhatKit"]
      }
    ]
  }
];
