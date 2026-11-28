/* Se carga en <head>: aplica el modo guardado antes de pintar. El boton esta en sitio.js */
try { if (localStorage.getItem("helico-tema") === "claro") document.documentElement.dataset.tema = "claro"; } catch (e) {}
