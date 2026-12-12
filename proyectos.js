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
        nombre: "Nexfood", anio: "2026", destacado: true, imagen: "img/nexfood.webp",
        texto: "Menú digital con más de 220 productos, pensado para el móvil. Tiene buscador, carrito, envío del pedido por WhatsApp y ticket en PDF.",
        tecnologias: ["JavaScript", "HTML", "CSS", "jsPDF"],
        enlaces: [
          { texto: "Abrir Nexfood", url: "https://qwertysalazar.github.io/nexfood/" },
          { texto: "Ver código", url: "https://github.com/QwertySalazar/nexfood" }
        ]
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
        nombre: "Control Delivery", anio: "2026",
        texto: "Software de gestión para organizar pedidos sobre un mapa. En desarrollo.",
        tecnologias: ["JavaScript", "Leaflet", "MQTT", "Kotlin"]
      },
      {
        nombre: "BODE", anio: "2022",
        texto: "Buscador de boletas y facturas guardadas en el servidor.",
        tecnologias: ["PHP", "HTML", "CSS"]
      }
    ]
  },
  {
    tecla: "R", id: "recorrido", nombre: "Recorrido",
    texto: "Dónde he trabajado y qué construí en cada sitio.",
    experiencia: [
      {
        fechas: "abr. 2023 – jul. 2023", puesto: "Desarrollador de software", empresa: "COOPAC Norandino",
        texto: "Mejoré el sistema virtual de quejas y reclamos. Desarrollé un sistema interno para solicitudes, incidencias, vacaciones y manuales.",
        tecnologias: ["Laravel 8", "PHP", "MySQL", "SQL Server"]
      },
      {
        fechas: "nov. 2022 – mar. 2023", puesto: "Auxiliar de sistemas", empresa: "PRODEF SAC",
        texto: "Mejoré la web y la intranet de la empresa, optimicé búsquedas de datos y corregí vulnerabilidades.",
        tecnologias: ["PHP", "SQL Server", "JavaScript", "C#"]
      },
      {
        fechas: "may. 2020 – ene. 2021", puesto: "Cofundador y CEO", empresa: "Softciety",
        texto: "Startup de software creada con compañeros de universidad. Traté con los clientes, diseñé las bases de datos y programé las API.",
        tecnologias: ["PHP", "Laravel", "MySQL", "JavaScript"]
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
