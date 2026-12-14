/* =========================================================
   PUPITOS — Datos locales (respaldo)
   Son los MISMOS datos que database/seed.sql.
   Si el backend en Python (Flask) está corriendo, main.js
   los pide a la API; si no, usa estos para que la web
   funcione igual abriendo el HTML directamente.
   ========================================================= */

const DATOS_LOCALES = {
  cachorros: [
    {
      id: 1, nombre: "Canela", edad_dias: 45, color: "Colorado", sexo: "Hembra",
      estado: "Con su mamá · Reservable",
      descripcion: "La más dormilona de la camada. Todavía está con su mamá: se reserva hoy y viaja a su nuevo hogar a partir de los 60 días, con vacunas y desparasitación al día.",
      foto: "images/cachorros/canela.jpg", fondo: "#ffd93d",
      perro: { cuerpo: "#c8662b", oreja: "#9e4a1c" }
    },
    {
      id: 2, nombre: "Oreo", edad_dias: 60, color: "Arlequín azul", sexo: "Macho",
      estado: "Listo para su familia",
      descripcion: "Curioso, juguetón y con manchitas plateadas únicas. Ama morder cordones y dormir en regazos.",
      foto: "images/cachorros/oreo.jpg", fondo: "#a0e7ff",
      perro: { cuerpo: "#3a3a3a", fuego: "#d98e3f", oreja: "#262626", manchas: "#c9c9c9" }
    },
    {
      id: 3, nombre: "Luna", edad_dias: 90, color: "Azul y fuego", sexo: "Hembra",
      estado: "Lista para su familia",
      descripcion: "Dulce y compañera. Ama las siestas al sol y ya aprendió a sentarse por un premio.",
      foto: "images/cachorros/luna.jpg", fondo: "#ffc6e0",
      perro: { cuerpo: "#46525e", fuego: "#d98e3f", oreja: "#3a444e" }
    },
    {
      id: 4, nombre: "Toto", edad_dias: 70, color: "Negro y fuego", sexo: "Macho",
      estado: "Listo para su familia",
      descripcion: "Un guardián de bolsillo: ladra al cartero pero se derrite con una caricia en la panza.",
      foto: "images/cachorros/toto.jpg", fondo: "#c7f9cc",
      perro: { cuerpo: "#2b2b2b", fuego: "#d98e3f", oreja: "#1d1d1d" }
    },
    {
      id: 5, nombre: "Mostaza", edad_dias: 165, color: "Crema pelo largo", sexo: "Macho",
      estado: "Listo para su familia",
      descripcion: "Tranquilo y sociable con otros perros y con gatos. Ideal para familias con chicos.",
      foto: "images/cachorros/mostaza.jpg", fondo: "#e2d4ff",
      perro: { cuerpo: "#e9c38a", oreja: "#c99a5b" }
    },
    {
      id: 6, nombre: "Pimienta", edad_dias: 365, color: "Arlequín chocolate", sexo: "Hembra",
      estado: "Lista para su familia",
      descripcion: "Cumple su primer añito. Camina perfecto con pretal y es una experta en buscar pelotitas.",
      foto: "images/cachorros/pimienta.jpg", fondo: "#ffe0b3",
      perro: { cuerpo: "#6b3e26", oreja: "#4e2b19", manchas: "#d9b99b" }
    }
  ],

  servicios: [
    { id: 1, nombre: "Baño Salchi-Spa", categoria: "baño", icono: "🛁", precio: 18000, minutos: 50, color: "#a0e7ff",
      descripcion: "Shampoo neutro para piel sensible, secado suave a baja temperatura y perfume de vainilla." },
    { id: 2, nombre: "Primer Baño Cachorro", categoria: "baño", icono: "🐣", precio: 14000, minutos: 40, color: "#fff3b0",
      descripcion: "Experiencia sin estrés con premios y mimos. Solo con el plan de vacunas completo y el OK del veterinario." },
    { id: 3, nombre: "Deslanado pelo largo / duro", categoria: "estética", icono: "✂️", precio: 22000, minutos: 70, color: "#e2d4ff",
      descripcion: "Retiramos el pelo muerto para que la piel respire. Ideal para salchichas de pelo largo o duro." },
    { id: 4, nombre: "Corte higiénico", categoria: "estética", icono: "🎀", precio: 9000, minutos: 25, color: "#ffc6e0",
      descripcion: "Prolijidad en patitas, zona íntima y almohadillas. Incluye moñito de regalo." },
    { id: 5, nombre: "Uñas + limado", categoria: "salud", icono: "🐾", precio: 6000, minutos: 15, color: "#c7f9cc",
      descripcion: "Uñas cortas = mejor apoyo = menos carga en la columna. ¡Clave en salchichas!" },
    { id: 6, nombre: "Limpieza de orejas", categoria: "salud", icono: "👂", precio: 6500, minutos: 15, color: "#ffe0b3",
      descripcion: "Sus orejas largas guardan humedad: limpiamos con solución suave para prevenir otitis." },
    { id: 7, nombre: "Cepillado dental", categoria: "salud", icono: "🦷", precio: 7000, minutos: 15, color: "#d4f1f4",
      descripcion: "Las razas pequeñas acumulan sarro rápido. Pasta enzimática apta perros (¡nunca la humana!)." },
    { id: 8, nombre: "Hidratación de almohadillas", categoria: "estética", icono: "🧴", precio: 5000, minutos: 10, color: "#fde2e4",
      descripcion: "Bálsamo natural para patitas resecas por el calor del asfalto o el frío." },
    { id: 9, nombre: "Combo Salchi-Completo", categoria: "baño", icono: "👑", precio: 32000, minutos: 100, color: "#ffd93d",
      descripcion: "Baño + uñas + orejas + dientes + almohadillas. El día de spa más completo." }
  ],

  productos: [
    { id: 1, nombre: "Royal Canin Dachshund Puppy", etapa: "Cachorro", edad: "De 2 a 10 meses", tipo: "Seco",
      precio: 21500, color1: "#e2001a", color2: "#ff6b6b",
      beneficios: ["Apoya las defensas naturales (antioxidantes y vitamina E)", "Calcio y fósforo para huesos y articulaciones", "Croqueta adaptada a su hocico alargado"] },
    { id: 2, nombre: "Royal Canin Dachshund Adult", etapa: "Adulto", edad: "Desde los 10 meses", tipo: "Seco",
      precio: 23900, color1: "#b0001a", color2: "#e2001a",
      beneficios: ["Ayuda a cuidar huesos y articulaciones", "Mantiene el tono muscular", "Ayuda a reducir olor y volumen de heces"] },
    { id: 3, nombre: "Royal Canin Dachshund Loaf (húmedo)", etapa: "Adulto", edad: "Desde los 10 meses", tipo: "Húmedo (pouch)",
      precio: 3200, color1: "#7a0012", color2: "#c8102e",
      beneficios: ["Textura en pan, muy palatable", "Complementa la ración seca", "Consultá disponibilidad en tienda"] }
  ],

  // Fotos reales con licencia libre (Wikimedia Commons). Las licencias CC piden citar autor y licencia.
  creditos: [
    { foto: "Canela", autor: "3dollarsinmybankaccount", licencia: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Filhote_de_dachshund_marrom_com_40_dias_de_idade.jpg" },
    { foto: "Oreo", autor: "UrbanSidhe", licencia: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Panpup.jpg" },
    { foto: "Luna", autor: "Vassarboy11", licencia: "Dominio público", url: "https://commons.wikimedia.org/wiki/File:Black_and_Tan_Dachshund_-_Sept_2013.jpg" },
    { foto: "Toto", autor: "3dollarsinmybankaccount", licencia: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Filhote_de_dachshund_preto_com_40_dias_de_idade.jpg" },
    { foto: "Mostaza", autor: "Mike McBey", licencia: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Dachshund_at_5.5_Months_(39800566682).jpg" },
    { foto: "Pimienta", autor: "Willydrach", licencia: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Dapple-Dachshund.jpg" },
    { foto: "Galería 1", autor: "Doodymonster", licencia: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Babymylo.JPG" },
    { foto: "Galería 2", autor: "Tam Tam", licencia: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Dachshund_longhaired_puppy.jpg" },
    { foto: "Galería 3", autor: "Bartłomiej Derski", licencia: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Jamnik_Dachshund_puppies.jpg" },
    { foto: "Galería 4", autor: "Tam Tam", licencia: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Dachshund_puppy_in_blanket.jpg" },
    { foto: "Galería 5", autor: "Erwin Loh", licencia: "CC BY 2.5", url: "https://commons.wikimedia.org/wiki/File:Silver_Dapple_Smooth_Haired_Miniature_Dachshund.jpg" },
    { foto: "Galería 6", autor: "Idk48", licencia: "CC0", url: "https://commons.wikimedia.org/wiki/File:1_Year_Old_Miniature_Dachshund.jpg" },
    { foto: "Galería 7", autor: "Chaotic42", licencia: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Dachshund_Puppy.jpg" },
    { foto: "Galería 8", autor: "Oscarchavezv", licencia: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Cachorro_de_perro_salchicha.jpg" }
  ],

  complementos: [
    { id: 101, nombre: "Pretal ergonómico (no collar)", icono: "🦺", precio: 15000 },
    { id: 102, nombre: "Rampa para sillón y cama", icono: "🛝", precio: 38000 },
    { id: 103, nombre: "Cama ortopédica salchi-size", icono: "🛏️", precio: 42000 }
  ]
};
