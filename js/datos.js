/* Contenido que se repite entre páginas. Editar aquí; fuente: brief (ver .claude/CLAUDE.md).
   Los clientes son anónimos: usar solo descripciones generales. */
window.HELICO = {
  /* Videos de la portada del inicio, en orden (16:9, sin audio). La imagen fija que se ve antes
     está en index.html. Provisionales: confirmar permisos antes de publicar. */
  portada: ["img/portada-1.mp4", "img/portada-2.mp4", "img/portada-3.mp4"],

  /* Brochure (PDF o enlace). Pegar aquí la URL cuando exista; mientras esté vacía no se muestra nada. */
  brochure: { url: "https://example.com/brochure-helico.pdf" },

  contacto: {
    direccion: "Cra 64a # 5 - 75, Cali, Colombia",
    telefonos: [
      { texto: "(57) 602 339 9999", enlace: "+576023399999" },
      { texto: "(57) 311 267 8749", enlace: "+573112678749" }
    ],
    correo: "grupohelico@gmail.com",
    instagram: { texto: "@helicoconstrucciones", url: "https://www.instagram.com/helicoconstrucciones/" }
  },

  proyectos: [
    {
      id: "universidad", grupo: "ejecutados", tipo: "Obra educativa y vial", titular: "Obras de los bloques 1 y 2 y vía interna de una universidad en Buenaventura",
      titulo: "Universidad en Buenaventura", ciudad: "Buenaventura", fechas: "2018 – 2025",
      resumen: "Obras de los bloques 1 y 2 y una vía interna en una institución educativa.",
      detalle: "En 2018 obtuvimos el contrato para ejecutar las obras de los bloques 1 y 2 de esta institución educativa. El proyecto fortaleció nuestra experiencia técnica y operativa y consolidó nuestra presencia en el Pacífico colombiano. Dentro del mismo campus también construimos una vía interna en concreto.",
      foto: "img/universidad-1.webp", alt: "Vista aérea de los edificios del campus rodeados de selva", foco: "30% 60%",
      galeria: [
        { foto: "img/universidad-2.webp", alt: "Vista aérea del conjunto de edificios del campus", pie: "Vista aérea del campus" },
        { foto: "img/universidad-3.webp", alt: "Vista aérea cercana de las cubiertas y patios del campus", pie: "Vista aérea del campus" },
        { foto: "img/universidad-4.webp", alt: "Vista aérea del acceso y el entorno del campus", pie: "Vista aérea del campus" },
        { foto: "img/universidad-via-1.webp", alt: "Vía en concreto entre vegetación", pie: "Vía interna terminada", foco: "50% 55%" },
        { foto: "img/universidad-via-2.webp", alt: "Volqueta descargando material sobre el trazado de la vía", pie: "Vía interna durante la obra", foco: "50% 65%" }
      ]
    },
    {
      id: "hotel", grupo: "ejecutados", tipo: "Rehabilitación estructural", titular: "Rehabilitación estructural de un establecimiento hotelero en Pereira",
      titulo: "Establecimiento hotelero", ciudad: "Pereira", fechas: "Agosto – octubre 2026",
      resumen: "Refuerzo de elementos estructurales afectados por el sismo del 10 de agosto de 2026.",
      detalle: "Nuestro equipo intervino y reforzó múltiples elementos estructurales afectados por el sismo del 10 de agosto de 2026, garantizando la seguridad y estabilidad del inmueble.",
      foto: "img/hotel-1.webp", alt: "Fachada del establecimiento con plataformas elevadoras durante los trabajos", foco: "50% 46%",
      vertical: true,
      /* Videos y fotos publicados por el cliente; "sonido" = no se reproduce solo y suena */
      galeria: [
        { video: "img/hotel-video-1.mp4", foto: "img/hotel-video-1.webp", sonido: true, alt: "Video del cliente sobre los daños, la obra y el acompañamiento de Helico", pie: "El cliente cuenta el proceso" },
        { video: "img/hotel-video-2.mp4", foto: "img/hotel-video-2.webp", sonido: true, alt: "Video testimonio del cliente grabado en la recepción", pie: "Testimonio del cliente" },
        { foto: "img/hotel-2.webp", alt: "Operario con arnés trabajando en la fachada desde una plataforma elevadora", pie: "Trabajo en fachada" },
        { foto: "img/hotel-3.webp", alt: "Habitación con un muro roto y escombros en el piso", pie: "Daños tras el sismo" },
        { foto: "img/hotel-4.webp", alt: "Operario retirando escombros junto a un muro descubierto", pie: "Retiro de escombros" },
        { foto: "img/hotel-5.webp", alt: "Muro abierto y ladrillos acumulados en el piso", pie: "Intervención de muros" }
      ]
    },
    {
      id: "obra-cali", grupo: "en-curso", tipo: "Vivienda de lujo y automatización electrónica", titular: "En curso: casa de lujo con automatización electrónica en Cali",
      titulo: "Casa de lujo en Cali", ciudad: "Cali", fechas: "",
      foto: "img/obra-cali-6.webp", alt: "Piscina, terraza cubierta y muro perimetral de la casa en Cali", foco: "62% 70%",
      vertical: true,
      galeria: [
        { video: "img/obra-cali-video-1.mp4", foto: "img/obra-cali-video-1.webp", alt: "Recorrido por la obra: piscina cercada y movimiento de tierra", pie: "Recorrido de obra" },
        { video: "img/obra-cali-video-2.mp4", foto: "img/obra-cali-video-2.webp", alt: "Recorrido por la zona de piscina y terraza", pie: "Recorrido de obra" },
        { foto: "img/obra-cali-1.webp", alt: "Piscina y terraza cubierta vistas desde la zona dura", pie: "Avance de obra" },
        { foto: "img/obra-cali-3.webp", alt: "Vista desde la escalera de la piscina y la terraza cubierta", pie: "Avance de obra" },
        { foto: "img/obra-cali-4.webp", alt: "Placa de concreto junto a la piscina y el muro perimetral", pie: "Avance de obra" },
        { foto: "img/obra-cali-5.webp", alt: "Piscina, zona dura y muro junto a un campo verde", pie: "Avance de obra" }
      ],
      resumen: "Casa de lujo con automatización electrónica.",
      detalle: "Desarrollamos una casa con acabados de lujo y automatización electrónica de sus espacios."
    },
    {
      id: "local-comercial", grupo: "en-curso", tipo: "Desarrollo integral y adecuación", titular: "En curso: local comercial y spa canino para mascotas en Cali",
      titulo: "Local y spa canino", ciudad: "Cali", fechas: "Desde abril 2026",
      foto: "img/local-1.webp", alt: "Interior del local, con muro verde y luces de riel",
      galeria: [
        { foto: "img/local-8.webp", alt: "Muro en listones de madera y muro verde con el aviso del local y luces de riel", pie: "Local entregado" },
        { foto: "img/local-9.webp", alt: "Muro verde central con el aviso del local, aire acondicionado y luces de riel", pie: "Local entregado" },
        { foto: "img/local-2.webp", alt: "Interior del local con ventanales hacia la calle", pie: "Local entregado" },
        { foto: "img/local-3.webp", alt: "Salón del local con estanterías metálicas", pie: "Local entregado" },
        { foto: "img/local-5.webp", alt: "Salón interior con persiana metálica y luz de techo", pie: "Local entregado" },
        { foto: "img/local-6.webp", alt: "Cuarto pintado de blanco con lavadero y estibas apiladas", pie: "Interior terminado" },
        { foto: "img/local-7.webp", alt: "Frente del local abierto durante la obra, con bultos en el piso", pie: "Durante la obra" }
      ],
      resumen: "Local comercial para mascotas, ahora en adecuación para peluquería y spa canino.",
      detalle: "Lideramos el local comercial para mascotas desde la etapa inicial, con estudios de suelos, diseño arquitectónico y planificación de obra, hasta su ejecución y entrega para apertura en agosto de 2026. Ahora estamos adecuando el espacio para una peluquería y spa canino."
    },
    {
      id: "edificio-novena", grupo: "en-curso", tipo: "Recuperación de edificio de apartamentos", titular: "Recuperación de un edificio de apartamentos de residencias",
      titulo: "Edificio de apartamentos", ciudad: "Cali", fechas: "",
      foto: "img/edificio-novena-1.webp", alt: "Fachada del edificio de apartamentos con ventanal central y balcones curvos", foco: "50% 40%",
      vertical: true,
      galeria: [
        { foto: "img/edificio-novena-1.webp", alt: "Fachada del edificio de apartamentos con ventanal central y balcones curvos", pie: "Fachada" },
        { foto: "img/edificio-novena-3.webp", alt: "Costado del edificio a contraluz con fisuras visibles en el muro", pie: "Estado del edificio" },
        { foto: "img/edificio-novena-2.webp", alt: "Estructura metálica y perfiles en la cubierta durante la intervención", pie: "Estructura de cubierta" },
        { foto: "img/edificio-novena-4.webp", alt: "Cubierta con lámina nueva instalada sobre la teja existente", pie: "Cubierta nueva" }
      ],
      resumen: "Recuperación de un edificio de apartamentos de residencias.",
      detalle: "Recuperación de un edificio de apartamentos de residencias, con intervención de su estructura y de la cubierta."
    },
    {
      id: "tiffany", grupo: "futuro", tipo: "Centro empresarial", titular: "Futuro: Tiffany Business Center en Buenaventura",
      titulo: "Tiffany Business Center", ciudad: "Buenaventura", fechas: "",
      foto: "img/tiffany-torre.webp", alt: "Render nocturno de la torre Tiffany Business Center",
      resumen: "Edificio de 12 pisos proyectado en Buenaventura.",
      detalle: "Edificio de 12 pisos proyectado en la Cra. 4 con 7B esquina, en Buenaventura, Valle del Cauca, donde convergen las más importantes actividades comerciales, financieras y corporativas de la ciudad."
    }
  ],

  servicios: [
    ["Ejecución de obras", "Obras civiles y proyectos de infraestructura."],
    ["Remodelaciones", "Mejoras y adecuaciones de hogares y empresas."],
    ["Reparaciones locativas", "Intervenciones en inmuebles en uso."],
    ["Mantenimiento", "Cuidado de las instalaciones de tu hogar o empresa."]
  ],

  /* Logos en blanco (img/marcas/). Ancho y alto a la vista, igualados a ojo para que pesen parecido. */
  marcas: [
    { nombre: "Corona", logo: "corona.svg", ancho: 162, alto: 25 },
    { nombre: "Alfa", logo: "alfa.svg", ancho: 132, alto: 38 },
    { nombre: "Impadoc", logo: "impadoc.png", ancho: 181, alto: 24 },
    { nombre: "Ospina y Asociados", logo: "ospina.png", ancho: 144, alto: 52 },
    { nombre: "Etercoat", logo: "etercoat.png", ancho: 156, alto: 27 },
    { nombre: "Sika", logo: "sika.png", ancho: 80, alto: 70 },
    { nombre: "Pintuco", logo: "pintuco.png", ancho: 138, alto: 60 }
  ]
};

/* Solo hay tres estados; cada proyecto toma el suyo de su grupo */
window.HELICO.proyectos.forEach(p => p.estado = { ejecutados: "Ejecutado", "en-curso": "En curso", futuro: "Futuro" }[p.grupo]);
