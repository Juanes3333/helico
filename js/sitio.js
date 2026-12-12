/* Componentes comunes: encabezado, pie, tarjetas, carruseles, destacado y contacto. */
(() => {
  const D = window.HELICO;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const pagina = document.body.dataset.pagina;
  const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const gsap = window.gsap; /* si el CDN falla, el sitio funciona sin animaciones */
  if (gsap) document.documentElement.classList.add("gsap");

  const icono = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const flecha = icono("M5 12h14M13 6l6 6-6 6");
  const barras = '<span class="barras" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';
  const boton =(href, texto, extra = "") =>
    `<a class="boton ${extra}" href="${href}"><span class="boton__icono">${flecha}</span><span class="boton__texto">${texto}</span></a>`;

  /* Marcador mientras no haya foto real de la obra */
  const sinFoto = (nota = "Foto pendiente") =>
    `<div class="sinfoto" role="img" aria-label="${nota}">${barras}<small>${nota}</small></div>`;
  const media = p => p.foto ? `<img src="${p.foto}" alt="${p.alt}"${p.foco ? ` style="object-position: ${p.foco}"` : ""} loading="lazy">` : sinFoto();
  /* Fotos y videos de una obra, debajo de su ficha */
  const galeria = p => !p.galeria ? "" : `<div class="contenedor galeria ${p.vertical ? "galeria--vertical" : ""}">${p.galeria.map(g => `<figure>${
    g.pendiente ? sinFoto(g.pendiente)
    : g.video ? `<video src="${g.video}" poster="${g.foto}" aria-label="${g.alt}" ${g.sonido ? "data-sonido" : "muted loop"} playsinline controls preload="none"></video>`
    : media(g)}<figcaption>${g.pie}</figcaption></figure>`).join("")}</div>`;

  /* ---------- Encabezado ---------- */
  const menu = [
    {
      id: "constructora", texto: "Constructora", titulo: "Construimos con calidad",
      bajada: "Ejecución de obras, remodelaciones, reparaciones locativas y mantenimiento.", cta: "Conocer la constructora",
      enlaces: [
        ["constructora.html#servicios", "Servicios", "Obra, diseño y estudios, redes e instalaciones.", "menu-servicios"],
        ["constructora.html#seguridad", "Seguridad y ambiente", "Seguridad en el trabajo y manejo de residuos.", "menu-seguridad"],
        ["constructora.html#nosotros", "Misión y visión", "Quiénes somos desde 2014.", "menu-mision"]
      ]
    },
    {
      id: "ferreteria", texto: "Ferretería", titulo: "Ferretería y equipos",
      bajada: "Materiales para construcción y alquiler de maquinaria, equipos y herramientas.", cta: "Ver la ferretería",
      enlaces: [
        ["ferreteria.html#materiales", "Materiales", "Venta y distribución para construcción.", "material-bultos"],
        ["ferreteria.html#alquiler", "Alquiler", "Maquinaria, equipos y herramientas.", "equipo-minicargador"],
        ["ferreteria.html#solucion", "Solución integral", "Trabajo conjunto con la constructora.", "material-baldes"]
      ]
    },
    {
      id: "proyectos", texto: "Proyectos", titulo: "Nuestras obras",
      bajada: "Obras ejecutadas, en curso y futuras.", cta: "Ver todos los proyectos",
      enlaces: [
        ["proyectos.html#ejecutados", "Ejecutados", "Universidad con su vía y hotel.", "hotel-1"],
        ["proyectos.html#en-curso", "En curso", "Obras en Cali.", "obra-cali-6"],
        ["proyectos.html#futuro", "Futuro", "Tiffany Business Center.", "tiffany-torre"]
      ]
    },
    { id: "contacto", texto: "Contacto", datos: true, titulo: "Hablemos", bajada: "Cuéntanos qué necesitas y te respondemos.", cta: "Escribir a Helico" }
  ];

  /* Panel de Contacto: icono, rótulo y dato */
  const dato = (trazo, rotulo, valor) => `<div class="panel__dato">${icono(trazo)}<div><span>${rotulo}</span>${valor}</div></div>`;
  const datosPanel = ({ telefonos, correo, direccion }) =>
    dato("M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z", "Llámanos",
      telefonos.map(t => `<a href="tel:${t.enlace}">${t.texto}</a>`).join("")) +
    dato("M3 5h18v14H3zM3 6l9 7 9-7", "Escríbenos", `<a href="mailto:${correo}">${correo}</a>`) +
    dato("M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6", "Visítanos", `<p>${direccion}</p>`);
  const conPanel = m => m.enlaces || m.datos;

  const header = document.createElement("header");
  header.className = "cabecera";
  header.innerHTML = `
    <a class="saltar" href="#contenido">Saltar al contenido</a>
    <div class="cabecera__barra contenedor">
      <a class="cabecera__logo" href="index.html">
        <img src="img/logo-barra.png" alt="Helico Grupo, inicio" width="180" height="62">
        <img src="img/logo-barra-claro.png" alt="" width="180" height="62">
      </a>
      <p class="cabecera__lema">Nuestra calidad,<br>tu felicidad</p>
      <button type="button" class="cabecera__tema"></button>
      <button type="button" class="cabecera__menu" aria-expanded="false" aria-controls="menu-principal" aria-label="Abrir menú"><span></span><span></span><span></span></button>
      <nav id="menu-principal" aria-label="Principal"><p class="menu__rotulo">Navegación</p><ul>
        ${menu.map(m => `<li class="${conPanel(m) ? "con-panel" : ""}">
          <a class="cabecera__enlace" href="${m.id}.html" ${pagina === m.id ? 'aria-current="page"' : ""}>${m.texto}${icono("M9 5l7 7-7 7")}</a>
          ${conPanel(m) ? `<div class="panel"><div class="contenedor panel__rejilla ${m.datos ? "panel__rejilla--contacto" : ""}">
            <div class="panel__intro"><p class="panel__titulo">${m.titulo}</p><p>${m.bajada}</p>${boton(m.id + ".html", m.cta)}</div>
            ${m.datos ? datosPanel(D.contacto) : m.enlaces.map(([href, t, d, foto]) => `<a class="panel__tarjeta" href="${href}"><img data-src="img/${foto}.webp" alt=""><strong>${t}</strong><span>${d}</span></a>`).join("")}
          </div></div>` : ""}
        </li>`).join("")}
      </ul></nav>
    </div>`;
  document.body.prepend(header);

  /* Por debajo de 1024 px: menú de hamburguesa. Mantener igual al corte de estilos.css */
  const movil = matchMedia("(max-width: 1023.98px)");
  /* Las fotos de los paneles solo se descargan en escritorio (loading="lazy" no lo evita con display: none) */
  const cargarFotos = () => { if (!movil.matches) $$(".panel img[data-src]", header).forEach(i => { i.src = i.dataset.src; i.removeAttribute("data-src"); }); };
  cargarFotos();
  movil.addEventListener("change", cargarFotos);
  const menuBoton = $(".cabecera__menu", header);
  let abierto = null, espera, encima = false, conFoco = false, menuMovil = false, conFondo = false;

  /* La barra pasa a blanca con el cursor encima, con foco de teclado o con un menú abierto */
  const pintar = () => header.classList.toggle("clara", encima || conFoco || !!abierto || menuMovil || conFondo);
  header.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { encima = true; pintar(); } });
  header.addEventListener("pointerleave", () => { encima = false; pintar(); });
  header.addEventListener("focusin", e => { conFoco = e.target.matches(":focus-visible"); pintar(); alDesplazar(); });
  header.addEventListener("focusout", e => { if (!header.contains(e.relatedTarget)) { conFoco = false; pintar(); alDesplazar(); } });

  /* Panel de hover (escritorio): abre a los 75 ms, cierra a los 250 ms; también con teclado y Esc */
  /* Al pasar de un panel a otro el blanco no se recoge: cambia al instante y solo el contenido entra */
  const fundir = li => {
    const entrada = gsap?.fromTo($(".panel__rejilla", li), { opacity: 0 },
      { opacity: 1, duration: sinMovimiento ? 0 : .3, delay: sinMovimiento ? 0 : .12, ease: "power1.out", overwrite: true, clearProps: "opacity" });
    /* Respaldo: si el navegador dibuja muy pocos cuadros, el contenido no se queda en blanco */
    if (entrada) setTimeout(() => entrada.progress(1), 600);
  };
  const abrir = li => {
    if (abierto === li) return;
    const cambio = !!abierto;
    if (cambio) header.classList.add("cambiando");
    abierto?.classList.remove("abierto");
    abierto = li;
    li.classList.add("abierto");
    pintar();
    if (cambio) {
      void header.offsetHeight; /* aplica el cambio sin cortina */
      header.classList.remove("cambiando");
      fundir(li);
    }
  };
  const cerrar = () => { clearTimeout(espera); abierto?.classList.remove("abierto"); abierto = null; pintar(); };
  let sinReabrir = false;
  $$("li", header).forEach(li => {
    const tiene = li.classList.contains("con-panel");
    const programar = (fn, ms) => { if (movil.matches) return; clearTimeout(espera); espera = setTimeout(fn, ms); };
    li.addEventListener("mouseenter", () => programar(() => tiene ? abrir(li) : cerrar(), 75));
    li.addEventListener("mouseleave", () => programar(cerrar, 250));
    li.addEventListener("focusin", () => { if (!movil.matches && !sinReabrir) { clearTimeout(espera); tiene ? abrir(li) : cerrar(); } });
    /* Si el foco pasa a otra sección, no se cierra: se hace el mismo cambio que con el cursor */
    li.addEventListener("focusout", e => { if (!movil.matches && !li.contains(e.relatedTarget) && !e.relatedTarget?.closest(".cabecera li")) cerrar(); });
  });

  /* Menú móvil: lista de páginas a pantalla completa (sin submenús), sin scroll de fondo */
  const alternarMenu = v => {
    menuMovil = v;
    header.classList.toggle("menu-abierto", v);
    document.documentElement.classList.toggle("sin-scroll", v);
    $$("body > main, body > footer").forEach(el => el.inert = v);
    menuBoton.setAttribute("aria-expanded", v);
    menuBoton.setAttribute("aria-label", v ? "Cerrar menú" : "Abrir menú");
    pintar();
    alDesplazar();
  };
  menuBoton.addEventListener("click", () => alternarMenu(!menuMovil));
  movil.addEventListener("change", () => {
    cerrar();
    alternarMenu(false);
    const contenidos = $$(".panel__rejilla", header);
    gsap?.killTweensOf(contenidos);
    gsap?.set(contenidos, { clearProps: "opacity" });
  });

  header.addEventListener("click", e => {
    if (e.target.closest(".panel a")) cerrar();
    if (menuMovil && e.target.closest("a")) alternarMenu(false);
  });
  addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (menuMovil) { alternarMenu(false); menuBoton.focus(); return; }
    if (!abierto) return;
    const enlace = $(".cabecera__enlace", abierto);
    const dentro = abierto.contains(document.activeElement);
    cerrar();
    if (dentro) { sinReabrir = true; enlace.focus(); sinReabrir = false; }
  });

  /* Al bajar, la barra se oculta pasado el recorrido hasta el primer texto de la portada; con cualquier
     desplazamiento hacia arriba reaparece. Solo es transparente si debajo no hay nada más que la imagen
     de la portada; en cualquier otro sitio vuelve con fondo. Siempre visible con menú o foco dentro. */
  let limite = 0, anterior = scrollY, subiendo = false;
  const tapaContenido = () => $$(".cubre, .hero__texto > :first-child, .destacado")
    .some(el => el.getBoundingClientRect().top < header.offsetHeight);
  function alDesplazar() {
    const avance = scrollY - anterior;
    if (Math.abs(avance) > 1) { subiendo = avance < 0; anterior = scrollY; }
    const ocultar = !menuMovil && !conFoco && !subiendo && scrollY > limite;
    header.classList.toggle("oculta", ocultar);
    document.documentElement.classList.toggle("barra-oculta", ocultar); /* la línea de arriba solo sale sin la barra */
    if (ocultar) { if (abierto) cerrar(); return; } /* al salir conserva el fondo que tenía */
    conFondo = tapaContenido();
    pintar();
  }
  const medirLimite = () => {
    /* Se mide contra la portada y no contra el scroll: la del inicio se queda quieta */
    const tops = $$(".hero__texto > :first-child, .destacado").map(el => el.getBoundingClientRect().top - el.closest(".hero").getBoundingClientRect().top);
    limite = tops.length ? Math.max(0, Math.min(300, Math.min(...tops) - header.offsetHeight - 8)) : 300;
    alDesplazar();
  };
  addEventListener("scroll", alDesplazar, { passive: true });
  addEventListener("resize", medirLimite);
  addEventListener("load", medirLimite);
  document.fonts.ready.then(medirLimite);

  /* ---------- Pie ---------- */
  const c = D.contacto;
  const columnas = menu.filter(m => m.enlaces).map(m =>
    `<div><h2><a href="${m.id}.html">${m.texto}</a></h2><ul>${m.enlaces.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>`).join("");
  const brochure = D.brochure && D.brochure.url
    ? `<li><a href="${D.brochure.url}" target="_blank" rel="noopener">Descargar brochure</a></li>` : "";
  const pie = document.createElement("footer");
  pie.className = "pie";
  pie.innerHTML = `<div class="contenedor">
    <div class="pie__rejilla">
      <img src="img/logo-pie.png" data-claro="img/logo-pie-claro.png" alt="Helico Grupo" width="130" height="186" loading="lazy">
      ${columnas}
      <div><h2><a href="contacto.html">Contacto</a></h2><ul>
        <li>${c.direccion}</li>
        ${c.telefonos.map(t => `<li><a href="tel:${t.enlace}">${t.texto}</a></li>`).join("")}
        <li><a href="mailto:${c.correo}">${c.correo}</a></li>
        <li><a href="${c.instagram.url}" target="_blank" rel="noopener">Instagram ${c.instagram.texto}</a></li>
        ${brochure}
      </ul></div>
    </div>
    <p class="pie__legal">© ${new Date().getFullYear()} Helico Grupo. Todos los derechos reservados.</p>
  </div>`;
  document.body.append(pie);

  /* ---------- Tarjetas de proyecto ---------- */
  $$("[data-tarjetas]").forEach(el => {
    el.innerHTML = D.proyectos.map(p => `<li><a class="tarjeta" href="proyectos.html#${p.id}">
      ${media(p)}<span class="tarjeta__velo"></span>
      <span class="tarjeta__info">
        <span class="antetitulo">${p.estado} · ${p.ciudad}</span>
        <strong>${p.titulo}</strong>
        <span class="tarjeta__mas"><span>
          <span class="tarjeta__texto">${p.resumen}</span>
        </span></span>
      </span>
      <span class="tarjeta__ir">${icono("M7 17L17 7M8 7h9v9")}</span>
    </a></li>`).join("");
  });

  /* ---------- Fichas de proyecto (página Proyectos) ---------- */
  $$("[data-fichas]").forEach(el => {
    el.innerHTML = D.proyectos.filter(p => p.grupo === el.dataset.fichas).map(p => `
      <article class="bloque" id="${p.id}">
        <div class="bloque__media">${media(p)}</div>
        <div class="bloque__texto">
          <p class="antetitulo">${p.tipo}</p>
          <h3>${p.titulo}</h3>
          <p>${p.detalle}</p>
          <dl class="ficha">
            <div><dt>Ciudad</dt><dd>${p.ciudad}</dd></div>
            <div><dt>Estado</dt><dd>${p.estado}</dd></div>
            ${p.fechas ? `<div><dt>Fechas</dt><dd>${p.fechas}</dd></div>` : ""}
          </dl>
        </div>
      </article>${galeria(p)}`).join("");
  });

  /* Cada galería es una tira que se pasa con el dedo o con las flechas, una foto a la vez. Sin avance
     automático (hay videos con sonido). Las flechas solo salen si no caben todas */
  $$(".galeria").forEach(tira => {
    tira.insertAdjacentHTML("afterend", `<div class="contenedor carrusel__controles galeria__controles">${
      ["Foto anterior", "Foto siguiente"].map(t => `<button type="button" aria-label="${t}">${flecha}</button>`).join("")}</div>`);
    const controles = tira.nextElementSibling, [atras, adelante] = controles.children;
    let meta = null;
    const pintar = () => {
      const fin = tira.scrollWidth - tira.clientWidth, x = meta ?? tira.scrollLeft;
      controles.hidden = fin < 2;
      /* aria-disabled y no disabled: el botón no pierde el foco del teclado al llegar al extremo */
      atras.setAttribute("aria-disabled", x < 2);
      adelante.setAttribute("aria-disabled", x > fin - 2);
    };
    const ir = sentido => {
      const [a, b] = tira.children, paso = b.offsetLeft - a.offsetLeft;
      const fin = tira.scrollWidth - tira.clientWidth;
      meta = Math.max(0, Math.min(fin, (Math.round((meta ?? tira.scrollLeft) / paso) + sentido) * paso));
      const llegar = () => { tira.style.scrollSnapType = ""; meta = null; pintar(); };
      if (!gsap || sinMovimiento) { tira.scrollLeft = meta; llegar(); return; }
      tira.style.scrollSnapType = "none"; /* el ajuste del navegador pelea con la animación */
      const giro = gsap.to(tira, { scrollLeft: meta, duration: .6, ease: "power2.inOut", overwrite: true, onComplete: llegar });
      /* Respaldo: si el navegador dibuja muy pocos cuadros, el movimiento igual termina */
      setTimeout(() => giro.progress(1), 1200);
      pintar();
    };
    atras.addEventListener("click", () => ir(-1));
    adelante.addEventListener("click", () => ir(1));
    tira.addEventListener("scroll", pintar, { passive: true });
    new ResizeObserver(pintar).observe(tira);
    pintar();
  });

  /* Los videos se reproducen solo a la vista; si la persona los pausa, se respeta */
  $$(".galeria video").forEach(v => {
    let visible = false, parado = false;
    v.addEventListener("pause", () => { if (visible) parado = true; });
    v.addEventListener("play", () => parado = false);
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (!visible) v.pause();
      else if (!parado && !sinMovimiento && !("sonido" in v.dataset)) v.play().catch(() => {});
    }, { threshold: .5 }).observe(v);
  });

  /* ---------- Piezas repetidas: las páginas solo declaran dónde van ---------- */
  const miga = menu.find(m => m.id === pagina);
  if (miga) $(".hero--interno")?.insertAdjacentHTML("afterend",
    `<nav class="miga" aria-label="Ruta"><ol class="contenedor"><li><a href="index.html">Inicio</a></li><li aria-current="page">${miga.texto}</li></ol></nav>`);
  $$("[data-cierre]").forEach(el => {
    el.className = "cierre";
    el.innerHTML = `<div class="contenedor"><h2>${el.textContent.trim()}</h2>${boton(el.dataset.cierre, el.dataset.accion)}</div>`;
  });
  $$("[data-barras]").forEach(el => el.outerHTML = barras);
  $$("[data-flecha]").forEach(el => el.innerHTML = flecha);
  $$("[data-servicios]").forEach(el => el.innerHTML = D.servicios.map(([titulo, texto]) =>
    `<li><a href="constructora.html#servicios"><strong>${titulo}</strong><span>${texto}</span>${flecha}</a></li>`).join(""));
  $$("[data-marcas]").forEach(el => el.innerHTML = D.marcas.map(m =>
    `<li><img src="img/marcas/${m.logo}" alt="${m.nombre}" width="${m.ancho}" height="${m.alto}" loading="lazy"></li>`).join(""));
  $$("[data-boton]").forEach(el => el.outerHTML = boton(el.dataset.boton, el.textContent.trim(), el.className));
  $$("[data-sinfoto]").forEach(el => el.innerHTML = sinFoto(el.dataset.sinfoto || undefined));

  /* ---------- Marcas: si no caben en una fila pasan en una cinta sin fin (se detiene con el cursor encima).
     Sin GSAP o con movimiento reducido se quedan apiladas ---------- */
  if (gsap && !sinMovimiento) $$(".marcas").forEach(lista => {
    const originales = [...lista.children];
    let giro, medidas;
    const copia = () => originales.map(li => {
      const c = li.cloneNode(true);
      c.setAttribute("aria-hidden", "true");
      return c;
    });
    const medir = () => {
      /* Solo se rehace si cambia el ancho disponible o la separación (cambia a 1280 px con el mismo ancho) */
      const ahora = `${lista.parentElement.clientWidth} ${getComputedStyle(lista).columnGap}`;
      if (ahora === medidas) return;
      medidas = ahora;
      /* Se parte siempre de la lista sin cinta para saber si ocupa más de una fila */
      giro?.kill();
      giro = null;
      gsap.set(originales, { clearProps: "transform" });
      lista.classList.remove("marcas--cinta");
      lista.replaceChildren(...originales);
      if (lista.offsetHeight <= Math.max(...originales.map(li => li.offsetHeight)) + 1) return;
      lista.classList.add("marcas--cinta");
      lista.append(...copia(), ...copia());
      $$("img", lista).forEach(img => img.loading = "eager");
      /* Cada vuelta recorre justo una copia de la lista, a 40 px por segundo */
      const tramo = lista.children[originales.length].offsetLeft - originales[0].offsetLeft;
      giro = gsap.to([...lista.children], { x: -tramo, duration: tramo / 40, ease: "none", repeat: -1 });
    };
    lista.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") giro?.pause(); });
    lista.addEventListener("pointerleave", () => giro?.resume());
    new ResizeObserver(medir).observe(lista.parentElement);
    addEventListener("resize", medir);
  });

  /* ---------- Carrusel infinito: avanza solo, se arrastra con la barra y tiene dos flechas ---------- */
  $$(".carrusel").forEach(car => {
    const pista = $(".carrusel__pista", car), barra = $(".carrusel__barra", car), controles = $(".carrusel__controles", car);
    const originales = [...pista.children], n = originales.length;
    const [atras, adelante] = $$("button", controles);
    /* Para que no tenga fin hay una copia a cada lado; los lectores de pantalla y el tabulador solo ven la del centro */
    const copia = () => originales.map(li => {
      const c = li.cloneNode(true);
      c.setAttribute("aria-hidden", "true");
      $("a", c).tabIndex = -1;
      return c;
    });
    const previas = copia();
    previas.forEach(li => li.classList.add("previa"));
    pista.prepend(...previas);
    pista.append(...copia());

    let paso, vuelta, paradas, fin, pulgar, giro, meta, espera, reposo, visible = false, encima = false, teclado = false, tocando = false, arrastrando = false;
    const [sale, entra] = $$(".carrusel__pulgar i", car);
    /* Posiciones contadas desde la primera tarjeta original y llevadas a una sola vuelta */
    const resto = x => ((x % vuelta) + vuelta) % vuelta;
    const posicion = () => resto(pista.scrollLeft - vuelta);
    /* Devuelve la posición equivalente dentro de la ventana que deja copias de sobra a ambos lados */
    const centrar = x => { const base = (vuelta + fin) / 2; return base + resto(x - base); };
    /* Parada más cercana; "vuelta" es la primera tarjeta de la copia siguiente, o sea el comienzo */
    const cercana = r => [...paradas, vuelta].reduce((a, b) => Math.abs(b - r) < Math.abs(a - r) ? b : a);
    const indice = () => Math.round(posicion() / paso) % n;
    const pintar = () => {
      /* Entre la primera y la última parada la barra recorre la línea; al reiniciar sale por la derecha
         mientras su otra mitad entra por la izquierda (hacia atrás, al revés) */
      const r = posicion(), ancho = barra.clientWidth;
      const x = r <= fin ? r / fin * (ancho - pulgar) : ancho - pulgar + (r - fin) / (vuelta - fin) * pulgar;
      /* Entre la primera y la última parada no se ven las repetidas de la izquierda (pantallas anchas);
         aparecen solo mientras se da la vuelta. El margen absorbe redondeos del scroll */
      pista.classList.toggle("sin-previas", r <= fin + 2 || r >= vuelta - 2);
      sale.style.transform = `translateX(${x}px)`;
      entra.style.transform = `translateX(${x - ancho}px)`;
      if (!arrastrando) barra.value = r <= fin ? r : r - fin < vuelta - r ? fin : 0;
    };
    const anunciar = () => barra.setAttribute("aria-valuetext", `Proyecto ${indice() + 1} de ${n}: ${D.proyectos[indice()].titulo}`);

    /* Avance automático: se detiene con el cursor encima, con foco de teclado, al tocar, fuera de la vista y con movimiento reducido */
    const programar = () => {
      clearTimeout(espera);
      if (!paso || sinMovimiento || !visible || encima || teclado || tocando || arrastrando || giro || document.hidden) return;
      espera = setTimeout(() => ir(1), 4500);
    };
    const soltar = () => {
      giro = null;
      anunciar();
      programar();
    };
    const detener = () => {
      clearTimeout(espera);
      giro?.kill();
      giro = null;
    };
    function mover(destino, duracion) {
      const desde = giro ? giro.targets()[0].x : pista.scrollLeft;
      detener();
      meta = destino;
      const llevar = x => { pista.scrollLeft = centrar(x); pintar(); };
      if (!gsap || sinMovimiento) { llevar(destino); soltar(); return; }
      const punto = { x: desde };
      const este = giro = gsap.to(punto, { x: destino, duration: duracion, ease: "power2.inOut",
        onUpdate: () => llevar(punto.x), onComplete: soltar });
      /* Respaldo: si el navegador dibuja muy pocos cuadros, el movimiento igual termina */
      setTimeout(() => { if (giro === este) este.progress(1); }, duracion * 1000 + 800);
    }
    function ir(sentido) {
      if (!paso) return; /* aún sin medir */
      const desde = giro ? meta : pista.scrollLeft, r = resto(desde - vuelta);
      const parada = cercana(r) % vuelta;
      const aqui = Math.abs(r - parada) < 2 || Math.abs(r - vuelta - parada) < 2 ? parada : r;
      const destino = sentido > 0
        ? paradas.find(p => p > aqui + 2) ?? vuelta
        : [...paradas].reverse().find(p => p < aqui - 2) ?? fin - vuelta;
      const salto = destino - aqui;
      /* El salto de reinicio es más largo y dura un poco más */
      mover(desde + salto, Math.abs(salto) > paso * 1.2 ? 1.2 : .8);
    }
    /* Tras mover a mano, se termina en la parada más cercana */
    const asentar = () => {
      const r = posicion(), salto = cercana(r) - r;
      if (Math.abs(salto) > 2) mover(pista.scrollLeft + salto, .35);
      else if (Math.abs(centrar(pista.scrollLeft) - pista.scrollLeft) > 1) pista.scrollLeft = centrar(pista.scrollLeft);
    };

    const medir = () => {
      const antes = paradas ? Math.max(0, paradas.indexOf(cercana(posicion()))) : 0;
      detener();
      paso = originales[1].offsetLeft - originales[0].offsetLeft;
      vuelta = n * paso;
      /* La lista se detiene cuando de la primera tarjeta repetida asoma, como mucho, la mitad */
      const tope = Math.max(paso, parseFloat(getComputedStyle(pista).paddingLeft) + vuelta + originales[0].offsetWidth / 2 - pista.clientWidth);
      paradas = [];
      for (let x = 0; x <= tope + 1; x += paso) paradas.push(x);
      if (tope - paradas.at(-1) > paso * .35) paradas.push(tope);
      fin = paradas.at(-1);
      barra.max = fin;
      pulgar = Math.max(48, barra.clientWidth / n);
      barra.parentElement.style.setProperty("--pulgar", `${pulgar}px`);
      pista.scrollLeft = centrar(vuelta + paradas[Math.min(antes, paradas.length - 1)]);
      pintar();
      anunciar();
      programar();
    };

    atras.addEventListener("click", () => ir(-1));
    adelante.addEventListener("click", () => ir(1));
    barra.addEventListener("input", () => {
      if (!paso) return;
      detener();
      arrastrando = true;
      pista.scrollLeft = centrar(vuelta + +barra.value);
    });
    barra.addEventListener("change", () => {
      arrastrando = false;
      asentar();
      programar();
    });
    barra.addEventListener("keydown", e => {
      const sentido = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[e.key];
      if (sentido) { e.preventDefault(); ir(sentido); }
    });

    const alReposar = () => {
      clearTimeout(reposo);
      reposo = setTimeout(() => {
        if (giro || arrastrando || tocando) return;
        if (!teclado) asentar();
        anunciar();
        programar();
      }, 180);
    };
    pista.addEventListener("scroll", () => {
      if (!paso) return;
      pintar();
      alReposar();
    }, { passive: true });

    [pista, controles].forEach(zona => {
      zona.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { encima = true; clearTimeout(espera); } });
      zona.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") { encima = false; programar(); } });
      zona.addEventListener("focusin", e => { teclado = e.target.matches(":focus-visible"); programar(); });
      zona.addEventListener("focusout", e => { if (!zona.contains(e.relatedTarget)) { teclado = false; programar(); } });
    });
    pista.addEventListener("pointerdown", detener);
    pista.addEventListener("wheel", detener, { passive: true });
    pista.addEventListener("touchstart", () => { tocando = true; detener(); }, { passive: true });
    ["touchend", "touchcancel"].forEach(t => pista.addEventListener(t, () => { tocando = false; alReposar(); }, { passive: true }));
    document.addEventListener("visibilitychange", programar);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; programar(); }, { threshold: .4 }).observe(pista);
    /* Se mide cuando ya hay diseño: más abajo la sección cambia de sitio en la página y eso reinicia su scroll */
    new ResizeObserver(medir).observe(pista);
  });

  /* ---------- Tarjeta destacada del hero (animada con GSAP) ---------- */
  const dest = $("[data-destacado]");
  if (dest) {
    const lista = D.proyectos, n = lista.length;
    const flechaLado = (lado, nombre, d) => `<button type="button" class="destacado__flecha" data-paso="${lado}" aria-label="${nombre}">${icono(d)}</button>`;
    dest.innerHTML = `
      ${flechaLado(-1, "Obra anterior", "M15 5l-7 7 7 7")}
      <div class="destacado__marco">
        <span class="destacado__fondo" aria-hidden="true"></span>
        <div class="destacado__tarjeta">
          <div class="destacado__pista">${lista.map((p, i) => `<a class="destacado__item ${i ? "" : "activo"}" href="proyectos.html#${p.id}">
            <div class="destacado__media">${media(p)}</div><strong>${p.titular || p.titulo}</strong></a>`).join("")}</div>
          <div class="destacado__pie">
            ${lista.map((p, i) => `<button type="button" class="destacado__punto" aria-label="Ver ${p.titulo}" aria-current="${!i}"><span><i></i></span></button>`).join("")}
            <a class="destacado__ir">${icono("M7 17L17 7M8 7h9v9")}</a>
          </div>
        </div>
      </div>
      ${flechaLado(1, "Obra siguiente", "M9 5l7 7-7 7")}`;
    const items = $$(".destacado__item", dest), puntos = $$(".destacado__punto", dest);
    const rellenos = $$(".destacado__punto i", dest);
    const enlace = $(".destacado__ir", dest), marco = $(".destacado__marco", dest);
    let actual = 0, avance, quieto = sinMovimiento, encima = false, teclado = false;
    const dur = s => quieto ? 0 : s;

    /* Se detiene con el cursor encima o con foco de teclado */
    const sincronizar = () => avance?.paused(encima || teclado);
    /* Con el cursor en la tarjeta o en las flechas (o con foco de teclado) crece solo la tarjeta */
    const crecer = () => gsap?.to(marco, { scale: encima || teclado ? 1.03 : 1, duration: dur(.25), ease: "power2.out", overwrite: "auto" });
    /* La barra del indicador activo es el reloj: al llenarse pasa a la siguiente */
    const iniciar = () => {
      if (!gsap) return;
      avance?.kill();
      avance = null;
      /* El indicador nuevo se estira mientras el anterior se encoge: el conjunto no se mueve */
      gsap.to(puntos, { "--p": i => i === actual ? 1 : 0, duration: dur(.6), ease: "power2.inOut", overwrite: "auto" });
      gsap.to(rellenos.filter((_, i) => i !== actual), { opacity: 0, duration: dur(.4), ease: "power1.out", overwrite: true });
      gsap.killTweensOf(rellenos[actual]);
      /* El relleno se desliza (no se escala): así avanza por fracciones de píxel y no a saltos */
      gsap.set(rellenos[actual], { opacity: 1, xPercent: quieto ? 0 : -100, force3D: true });
      if (quieto) return;
      avance = gsap.to(rellenos[actual], { xPercent: 0, duration: 5, ease: "none", force3D: true, onComplete: () => ir(actual + 1, 1) });
      sincronizar();
    };
    const marcar = () => {
      items.forEach((it, i) => it.classList.toggle("activo", i === actual));
      puntos.forEach((p, i) => p.setAttribute("aria-current", i === actual));
      enlace.href = items[actual].getAttribute("href");
      enlace.setAttribute("aria-label", `Ver ${lista[actual].titulo}`);
    };
    function ir(destino, sentido) {
      const antes = actual;
      actual = (destino + n) % n;
      if (actual === antes) return;
      marcar();
      if (gsap) {
        gsap.killTweensOf(items);
        gsap.set(items.filter((_, i) => i !== antes && i !== actual), { autoAlpha: 0 });
        gsap.to(items[antes], { autoAlpha: 0, x: -32 * sentido, duration: dur(.25), ease: "power1.in" });
        gsap.fromTo(items[actual], { autoAlpha: 0, x: 32 * sentido }, { autoAlpha: 1, x: 0, duration: dur(.45), delay: dur(.15), ease: "power2.out" });
      }
      iniciar();
    }

    $$(".destacado__flecha", dest).forEach(b => b.addEventListener("click", () => ir(actual + +b.dataset.paso, +b.dataset.paso)));
    puntos.forEach((p, i) => p.addEventListener("click", () => ir(i, i > actual ? 1 : -1)));
    const reaccionar = () => { sincronizar(); crecer(); };
    dest.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { encima = true; reaccionar(); } });
    dest.addEventListener("pointerleave", () => { encima = false; reaccionar(); });
    dest.addEventListener("focusin", e => { teclado = e.target.matches(":focus-visible"); reaccionar(); });
    dest.addEventListener("focusout", e => { if (!dest.contains(e.relatedTarget)) { teclado = false; reaccionar(); } });

    marcar();
    if (gsap) {
      gsap.set(items, { autoAlpha: i => i ? 0 : 1 });
      gsap.matchMedia().add({ reducido: "(prefers-reduced-motion: reduce)", normal: "(prefers-reduced-motion: no-preference)" }, ctx => {
        quieto = ctx.conditions.reducido;
        iniciar();
      });
    }
  }

  /* ---------- Portadas: se quedan quietas y el resto de la página sube y las tapa.
     La que lleva .hero--video (el inicio) reproduce además videos en secuencia ---------- */
  const portada = $(".hero");
  if (portada) {
    /* Todo lo que va después de la portada se agrupa en una capa opaca */
    const cubre = Object.assign(document.createElement("div"), { className: "cubre" });
    while (portada.nextSibling) cubre.append(portada.nextSibling);
    portada.after(cubre);

    const clips = D.portada, siguiente = i => (i + 1) % clips.length;
    /* Con movimiento reducido solo queda la imagen fija */
    const videos = sinMovimiento || !portada.matches(".hero--video") ? [] : [0, 1].map(() => Object.assign(document.createElement("video"),
      { className: "hero__video", muted: true, playsInline: true, preload: "auto", ariaHidden: "true" }));
    $(".hero__foto", portada)?.after(...videos);

    let tapada = false, activos = videos.slice(0, 1), cambiando = false, clip = 0;
    const seguir = () => { if (!tapada && !document.hidden) activos.forEach(v => v.play().catch(() => {})); };
    const cargar = (v, i) => { v.src = clips[i]; v.load(); };
    const fundir = (v, fin) => {
      if (!gsap) { v.style.opacity = 1; fin?.(); return; }
      const entrada = gsap.fromTo(v, { opacity: 0 }, { opacity: 1, duration: .8, ease: "none", onComplete: fin });
      /* Respaldo: si el navegador dibuja muy pocos cuadros, el fundido igual termina */
      setTimeout(() => entrada.progress(1), 1200);
    };
    /* El video que entra se funde sobre el que sale, que sigue corriendo debajo */
    const pasar = sale => {
      if (cambiando || !sale.classList.contains("activo")) return;
      cambiando = true;
      const entra = videos.find(v => v !== sale);
      entra.addEventListener("playing", () => {
        sale.classList.remove("activo");
        entra.classList.add("activo");
        fundir(entra, () => {
          sale.pause();
          sale.style.opacity = 0;
          activos = [entra];
          clip = siguiente(clip);
          cargar(sale, siguiente(clip));
          cambiando = false;
        });
      }, { once: true });
      activos = [sale, entra].filter(v => !v.ended);
      seguir();
    };
    videos.forEach(v => {
      v.addEventListener("timeupdate", () => { if (v.duration - v.currentTime < 1.3) pasar(v); });
      v.addEventListener("ended", () => pasar(v));
    });
    if (videos.length) {
      const [primero, segundo] = videos;
      primero.classList.add("activo");
      primero.addEventListener("playing", () => { fundir(primero); cargar(segundo, siguiente(0)); }, { once: true });
      cargar(primero, 0);
    }

    const alTapar = () => {
      const ahora = scrollY >= portada.offsetHeight;
      if (ahora === tapada) return;
      tapada = ahora;
      if (tapada) videos.forEach(v => v.pause()); else seguir();
    };
    /* Si la portada es más alta que la ventana, se fija cuando ya se vio entera */
    const fijar = () => { portada.style.top = `${Math.min(0, innerHeight - portada.offsetHeight)}px`; alTapar(); };
    new ResizeObserver(fijar).observe(portada);
    addEventListener("resize", fijar);
    addEventListener("scroll", alTapar, { passive: true });
    document.addEventListener("visibilitychange", seguir);
    /* Con teclado, volver a un control de una portada tapada la destapa y lo deja a la vista */
    portada.addEventListener("focusin", e => {
      const reposo = Math.max(0, portada.offsetHeight - innerHeight); /* hasta aquí nada la tapa */
      if (!e.target.matches(":focus-visible") || scrollY <= reposo) return;
      scrollTo(0, reposo);
      e.target.scrollIntoView({ block: "nearest" });
    });
    fijar();
    seguir();
  }

  /* ---------- Modo claro / oscuro: se recuerda en este navegador ---------- */
  const raiz = document.documentElement, botonTema = $(".cabecera__tema", header);
  const sol = "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2";
  const luna = "M20 15A8.5 8.5 0 0 1 9 4a8.5 8.5 0 1 0 11 11z";
  const pintarTema = () => {
    const claro = raiz.dataset.tema === "claro";
    botonTema.innerHTML = icono(claro ? luna : sol);
    botonTema.setAttribute("aria-label", claro ? "Cambiar a modo oscuro" : "Cambiar a modo claro");
    botonTema.title = botonTema.getAttribute("aria-label");
    /* Los logos con letras blancas cambian por su version de letras oscuras */
    $$("img[data-claro]").forEach(img => {
      img.dataset.oscuro ||= img.getAttribute("src");
      img.setAttribute("src", claro ? img.dataset.claro : img.dataset.oscuro);
    });
  };
  botonTema.addEventListener("click", () => {
    const claro = raiz.dataset.tema !== "claro";
    if (claro) raiz.dataset.tema = "claro"; else delete raiz.dataset.tema;
    try { localStorage.setItem("helico-tema", claro ? "claro" : "oscuro"); } catch (e) {}
    pintarTema();
  });
  pintarTema();

  /* ---------- Contacto: mapa de Google y datos, ambos con la dirección de datos.js ---------- */
  $$("[data-mapa]").forEach(el => el.src = `https://www.google.com/maps?q=${encodeURIComponent(c.direccion)}&z=17&hl=es&output=embed`);
  $$("[data-datos-contacto]").forEach(el => el.innerHTML = `
    <div><dt>Dirección</dt><dd>${c.direccion}</dd></div>
    <div><dt>Teléfonos</dt>${c.telefonos.map(t => `<dd><a href="tel:${t.enlace}">${t.texto}</a></dd>`).join("")}</div>
    <div><dt>Correo</dt><dd><a href="mailto:${c.correo}">${c.correo}</a></dd></div>
    <div><dt>Instagram</dt><dd><a href="${c.instagram.url}" target="_blank" rel="noopener">${c.instagram.texto}</a></dd></div>
    ${D.brochure && D.brochure.url ? `<div><dt>Brochure</dt><dd><a href="${D.brochure.url}" target="_blank" rel="noopener">Descargar brochure</a></dd></div>` : ""}`);

  /* El contenido se genera aquí, así que el ancla se aplica después */
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  medirLimite();
})();
