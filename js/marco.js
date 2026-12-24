/* Atlas de estructuras – navegación sin marcos.
   Cada página carga este script en su <head>. El script añade:
   - el índice lateral fijo a la izquierda (en el móvil, desplegable con el botón «Índice» de la barra superior);
   - el submenú superior en los apartados que lo tienen (glúcidos, lípidos, hemoglobina e inmunoglobulinas);
   - el resaltado de la página activa;
   - el botón de la visita guiada, junto al escudo de la UVa en todas las páginas;
   - el pie con la licencia Creative Commons (CC BY-NC-SA 4.0);
   - el contador de visitas (GoatCounter).
   El menú se define una sola vez, aquí abajo, en MENU y SUBMENUS. */
(function () {
  "use strict";

  // Si la página se abre dentro de la antigua versión con marcos (por ejemplo,
  // una copia de estructuras.htm guardada en la caché del navegador), sale de los
  // marcos y se muestra sola, para que el índice no aparezca duplicado.
  // Solo actúa con los nombres de marco de la versión antigua, así que no afecta
  // a la página si se inserta en otra web o en una presentación.
  if (window.top !== window.self && /^(f_right|f_left|up|down)$/.test(window.name)) {
    try {
      window.top.location.replace(window.location.href);
      return;
    } catch (e) { /* si el navegador no lo permite, la página sigue cargando */ }
  }

  // Portada: la raíz del sitio (index.html). En una copia local (file://) se enlaza
  // index.html, porque la carpeta sola no abre la página.
  var INICIO = location.protocol === "file:" ? "index.html" : "";

  // Carpeta raíz del sitio, deducida de la dirección de este mismo script (…/js/marco.js).
  var yo = document.currentScript || document.querySelector('script[src*="js/marco.js"]');
  var RAIZ = yo.src.replace(/js\/marco\.js(\?.*)?$/, "");

  // Contador de visitas (GoatCounter, sin cookies). Solo cuenta en la web publicada,
  // no en copias locales. Las estadísticas están en https://biomodels.goatcounter.com
  if (location.hostname === "biomodels.es" || location.hostname === "www.biomodels.es" || location.hostname === "jrlopezbwv988.github.io") {
    var gc = document.createElement("script");
    gc.async = true;
    gc.src = "https://gc.zgo.at/count.js";
    gc.setAttribute("data-goatcounter", "https://biomodels.goatcounter.com/count");
    document.head.appendChild(gc);
  }

  // ---------------------------------------------------------------
  // Índice lateral. Rutas relativas a la raíz del sitio.
  // Un elemento con "href" es un enlace; con "cat" es un apartado con subelementos;
  // con "grupo" es un subtítulo dentro de un apartado.
  // ---------------------------------------------------------------
  var MENU = [
    { t: "Inicio", href: INICIO },
    { t: "Configuración y Conformación", href: "Configuracion-Conformacion.htm" },
    { cat: "Glúcidos", items: [
      { t: "Monosácaridos", href: "Introglucidos.htm", sub: "glucidos" },
      { t: "Polisacáridos", href: "Polisacaridos.htm" }
    ]},
    { t: "Lípidos", href: "AcidosGrasos.htm", sub: "lipidos" },
    { t: "Vitaminas y Coenzimas", href: "vitaminas.htm" },
    { cat: "Proteínas", items: [
      { t: "Aminoácidos", href: "aminoacidos.htm" },
      { t: "Péptidos", href: "EnlacePeptidico.htm", sub: "peptidos" },
      { grupo: "Estructura Secundaria", items: [
        { t: "Hélice alfa", href: "proteinas/helicealfa.htm" },
        { t: "Hoja beta", href: "proteinas/hojabeta.htm" }
      ]},
      { grupo: "Estructura Terciaria", items: [
        { t: "Hidrofobicidad", href: "proteinas/hidrofobicidad.htm" }
      ]},
      { grupo: "Estructura Cuaternaria", items: [
        { t: "Hemoglobina", href: "proteinas/MioHb.htm", sub: "globinas" },
        { t: "Inmunoglobulinas", href: "proteinas/igg.htm", sub: "inmuno" },
        { t: "Colágeno", href: "proteinas/colageno.htm" },
        { t: "Actina y Miosina", href: "proteinas/ProteinasContractiles.htm" }
      ]},
      { t: "Motivos y Dominios", href: "Motivo.vs.Dominio.htm", sub: "motivos" }
    ]},
    { cat: "Enzimas, Sensores y Efectores", items: [
      { t: "Catálisis", href: "catalisis.htm", sub: "catalisis" },
      { t: "Alosterismo", href: "proteinas/alosterismo.htm", sub: "alosterismo" },
      { t: "Interruptores moleculares", href: "Interruptores.htm", sub: "interruptores" },
      { t: "Transportadores", href: "Transportadores.htm", sub: "canales" },
      { t: "aa-tRNA Sintetasas", href: "tRNASintetasas.htm" },
      { t: "Acido Graso Sintasa", href: "proteinas/FAS.htm" }
    ]},
    { cat: "Ácidos Nucleicos", items: [
      { t: "Bases y Nucleótidos", href: "nucleotidos.htm" },
      { t: "Apareamiento de Bases", href: "ParesBases.htm" },
      { t: "Doble Hélice del DNA", href: "DNA.htm" },
      { t: "RNA de transferencia", href: "tRNA.htm" }
    ]},
    { cat: "Macroestructuras", items: [
      { t: "Ribosomas", href: "ribosoma.htm" },
      { t: "Nucleosomas", href: "Nucleosomas.htm" },
      { t: "Lipoproteínas", href: "Lipoproteinas.htm" },
      { t: "Piruvato Deshidrogenasa", href: "PiruvatoDH.htm", sub: "pdh" }
    ]}
  ];

  // ---------------------------------------------------------------
  // Submenús superiores. "paginas" son todas las páginas del apartado:
  // en cualquiera de ellas se muestra la barra y se resalta su enlace del índice.
  // ---------------------------------------------------------------
  var SUBMENUS = {
    glucidos: {
      paginas: ["Introglucidos.htm"],
      enlaces: [
        { t: "Triosas", href: "Triosas.htm" },
        { t: "Aldopentosas", href: "Aldopentosas.htm" },
        { t: "Aldohexosas", href: "Aldohexosas.htm" },
        { t: "Tetrosas", href: "Tetrosas.htm" },
        { t: "Cetopentosas", href: "Cetopentosas.htm" },
        { t: "Cetohexosas", href: "Cetohexosas.htm" },
        { t: "Formas cíclicas", href: "FormasCiclicas.htm" },
        { t: "Test", href: "Test-glucidos.htm" }
      ]
    },
    lipidos: {
      paginas: ["Lipidos.htm", "Membranas.htm"],
      enlaces: [
        { t: "Ácidos grasos", href: "AcidosGrasos.htm" },
        { t: "Triacilgliceroles", href: "Triacilgliceroles.htm" },
        { t: "Fosfolípidos", href: "Fosfolipidos.htm" },
        { t: "Membranas", href: "Membranas.htm" },
        { t: "Isoprenoides", href: "Isoprenoides.htm" }
      ]
    },
    peptidos: {
      paginas: [],
      enlaces: [
        { t: "Enlace Peptídico", href: "EnlacePeptidico.htm" },
        { t: "Ramachandran", href: "Ramachandran.htm" },
        { t: "Oligopéptidos", href: "oligopeptidos.htm" }
      ]
    },
    globinas: {
      paginas: [],
      enlaces: [
        { t: "Mioglobina y Hemoglobina", href: "proteinas/MioHb.htm" },
        { t: "Estructura del grupo hemo", href: "proteinas/Hem.htm" },
        { t: "Unión del oxígeno al hemo", href: "proteinas/O2Hem.htm" },
        { t: "Unión cooperativa del O₂", href: "proteinas/cooperatividad.htm" },
        { t: "Formas Tensa y Relajada: Puentes salinos", href: "proteinas/TyR.htm" },
        { t: "2,3 Bisfosfoglicerato", href: "proteinas/2.3.BPG.htm" }
      ]
    },
    inmuno: {
      paginas: [],
      enlaces: [
        { t: "Inmunoglobulinas G", href: "proteinas/igg.htm" },
        { t: "Plegamiento de inmunoglobulina", href: "proteinas/Igdomain.htm" },
        { t: "Unión antígeno-anticuerpo", href: "proteinas/cdrs.htm" }
      ]
    },
    catalisis: {
      paginas: [],
      enlaces: [
        { t: "Centro activo y catálisis", href: "catalisis.htm" },
        { t: "Ajuste inducido", href: "AjusteInducido.htm" },
        { t: "Inhibición", href: "Inhibicion.htm" },
        { t: "Coenzimas", href: "coenzimas.htm" }
      ]
    },
    alosterismo: {
      paginas: [],
      enlaces: [
        { t: "Alosterismo", href: "proteinas/alosterismo.htm" },
        { t: "Historia del alosterismo: la hemoglobina y sus modelos", href: "proteinas/HistoriaAlosterismo.htm" }
      ]
    },
    canales: {
      paginas: [],
      enlaces: [
        { t: "Transportadores", href: "Transportadores.htm" },
        { t: "Canal de K⁺ KcsA", href: "Kcsa.htm" },
        { t: "Canal de Na⁺ dependiente de voltaje", href: "CanalSodio.htm" },
        { t: "Transportadores de glucosa (GLUT)", href: "GLUT.htm" }
      ]
    },
    interruptores: {
      paginas: ["arrestina.htm", "SRC.htm"],
      enlaces: [
        { t: "Interruptores moleculares", href: "Interruptores.htm" },
        { t: "Interruptores alostéricos", href: "InterruptoresAlostericos.htm" },
        { t: "Interruptores generados por PMT", href: "InterruptoresPMT.htm" },
        { t: "Proteínas G", href: "ProteinasG.htm" }
      ]
    },
    motivos: {
      paginas: [],
      enlaces: [
        { t: "¿Motivo o Dominio?", href: "Motivo.vs.Dominio.htm" },
        { t: "Clasificación Estructural", href: "Clas.Estructural.htm" },
        { t: "Ejemplos de Motivo", href: "Motivos.htm" },
        { t: "Ejemplos de Dominio", href: "Dominios.htm" }
      ]
    },
    pdh: {
      paginas: [],
      enlaces: [
        { t: "Complejo piruvato deshidrogenasa", href: "PiruvatoDH.htm" },
        { t: "Brazo de lipoamida y regulación", href: "PiruvatoDH_ciclo.htm" }
      ]
    }
  };

  // Páginas que no están en el índice: se resalta el enlace del que dependen.
  var PADRES = {
    "MSC.htm": "tRNASintetasas.htm",
    "arrestina.htm": "InterruptoresPMT.htm",
    "SRC.htm": "InterruptoresPMT.htm"
  };

  // Ruta de la página actual relativa a la raíz, p. ej. "proteinas/TyR.htm".
  function rutaRelativa(url) {
    var u = url.split("#")[0].split("?")[0];
    return u.indexOf(RAIZ) === 0 ? decodeURIComponent(u.slice(RAIZ.length)) : u;
  }
  var ACTUAL = rutaRelativa(location.href);
  if (ACTUAL === "" || ACTUAL === "index.html") ACTUAL = INICIO;

  // Apartado con submenú al que pertenece la página actual (si lo hay).
  var subActual = null;
  Object.keys(SUBMENUS).forEach(function (k) {
    var s = SUBMENUS[k];
    var todas = s.paginas.concat(s.enlaces.map(function (e) { return e.href; }));
    if (todas.indexOf(ACTUAL) !== -1) subActual = k;
  });

  function enlace(item) {
    var a = document.createElement("a");
    a.href = RAIZ + item.href;
    a.textContent = item.t;
    if (item.href === ACTUAL || item.href === PADRES[ACTUAL] || (item.sub && item.sub === subActual)) {
      a.className = "activo";
      a.setAttribute("aria-current", "page");
    }
    return a;
  }

  function lista(items, clase) {
    var ul = document.createElement("ul");
    ul.className = clase;
    items.forEach(function (it) {
      var li = document.createElement("li");
      if (typeof it.href === "string") {
        li.appendChild(enlace(it));
      } else {
        var span = document.createElement("span");
        span.className = it.cat ? "cat" : "grupo";
        span.textContent = it.cat || it.grupo;
        li.appendChild(span);
        li.appendChild(lista(it.items, it.cat ? "nivel2" : "nivel3"));
      }
      ul.appendChild(li);
    });
    return ul;
  }

  // Se marca el <html> en cuanto se carga el script, para que el contenido
  // deje sitio al índice desde el principio y no salte al terminar de cargar.
  document.documentElement.classList.add("con-marco");

  function montar() {
    var body = document.body;
    if (!body || document.querySelector(".marco-lateral")) return;

    // Índice lateral
    var aside = document.createElement("nav");
    aside.className = "marco-lateral nav-lateral";
    aside.id = "marco-indice";
    aside.setAttribute("aria-label", "Índice");
    var logo = document.createElement("a");
    logo.href = RAIZ + INICIO;
    logo.className = "marco-logo";
    var img = document.createElement("img");
    img.src = RAIZ + "images/LogoUva.png";
    img.alt = "Universidad de Valladolid";
    img.width = 100;
    logo.appendChild(img);
    // Cabecera del índice: escudo y, en las páginas con modelos, el botón del ratón
    var cabecera = document.createElement("div");
    cabecera.className = "marco-cabecera";
    cabecera.appendChild(logo);
    // Grupo de botones a la derecha del escudo: visita guiada y, si procede, ratón
    var botones = document.createElement("div");
    botones.className = "marco-botones";
    cabecera.appendChild(botones);
    aside.appendChild(cabecera);
    var menu = document.createElement("div");
    menu.className = "menu";
    menu.appendChild(lista(MENU, "nivel1"));
    aside.appendChild(menu);

    // Botón «Índice» (solo visible en pantallas estrechas)
    var boton = document.createElement("button");
    boton.type = "button";
    boton.className = "marco-boton";
    boton.innerHTML = ICONO_INDICE;
    boton.title = "Índice";
    boton.setAttribute("aria-label", "Índice");
    boton.setAttribute("aria-controls", "marco-indice");
    boton.setAttribute("aria-expanded", "false");
    boton.addEventListener("click", function () {
      var abierto = aside.classList.toggle("abierto");
      boton.setAttribute("aria-expanded", abierto ? "true" : "false");
    });

    // Barra superior del móvil: los tres botones juntos a la izquierda
    // («Índice», visita guiada y, si procede, ratón).
    var barraMovil = document.createElement("div");
    barraMovil.className = "marco-barra";
    barraMovil.appendChild(boton);

    var primero = body.firstChild;
    body.insertBefore(barraMovil, primero);
    body.insertBefore(aside, primero);

    // Submenú superior
    if (subActual) {
      var barra = document.createElement("nav");
      barra.className = "marco-superior nav-superior";
      barra.setAttribute("aria-label", "Submenú");
      var ul = document.createElement("ul");
      SUBMENUS[subActual].enlaces.forEach(function (e) {
        var li = document.createElement("li");
        if (e.pendiente) {
          var sp = document.createElement("span");
          sp.textContent = e.t;
          sp.title = "Próximamente";
          sp.style.opacity = ".45";
          sp.style.cursor = "default";
          sp.style.display = "inline-block";
          sp.style.padding = "3px 11px";
          li.appendChild(sp);
        } else {
          li.appendChild(enlace(e));
        }
        ul.appendChild(li);
      });
      barra.appendChild(ul);
      body.insertBefore(barra, primero);
    }

    // Botón de la visita guiada (en todas las páginas)
    montarBotonVisita(botones, boton);

    // Si se llega desde un capítulo de la visita (?visita=1 o ?visita=1.2),
    // barra para volver a él
    montarVueltaVisita(body, primero);

    // Ayuda del ratón (solo en las páginas con modelos JSmol)
    if (document.querySelector('script[src*="jsmol/"]')) montarAyudaRaton(body, botones, boton);

    // Licencia Creative Commons al pie de todas las páginas
    montarLicencia(body);

    // Mantiene visible en el índice el enlace activo
    var activo = aside.querySelector("a.activo");
    if (activo && activo.scrollIntoView && activo.getBoundingClientRect().bottom > window.innerHeight) {
      activo.scrollIntoView({ block: "center" });
    }
  }

  // ---------------------------------------------------------------
  // Licencia: pie con el aviso CC BY-NC-SA 4.0 (texto e iconos de Creative Commons)
  // ---------------------------------------------------------------
  var LICENCIA =
    '<a href="https://biomodels.es/">Bioquímica Estructural: modelos moleculares 3D interactivos</a> © 2026 de ' +
    '<a href="https://biomodels.es/">José Ramón López López</a> está bajo una licencia ' +
    '<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>' +
    '<img src="https://mirrors.creativecommons.org/presskit/icons/cc.svg" alt="" style="max-width: 1em;max-height:1em;margin-left: .2em;">' +
    '<img src="https://mirrors.creativecommons.org/presskit/icons/by.svg" alt="" style="max-width: 1em;max-height:1em;margin-left: .2em;">' +
    '<img src="https://mirrors.creativecommons.org/presskit/icons/nc.svg" alt="" style="max-width: 1em;max-height:1em;margin-left: .2em;">' +
    '<img src="https://mirrors.creativecommons.org/presskit/icons/sa.svg" alt="" style="max-width: 1em;max-height:1em;margin-left: .2em;">';

  function montarLicencia(body) {
    if (document.querySelector(".marco-licencia")) return;
    var estilo = document.createElement("style");
    estilo.textContent =
      ".marco-licencia { clear: both; margin: 32px 0 0; padding: 10px 0 4px; border-top: 1px solid var(--line, #dbe2e9); " +
      "font-size: 12.5px; line-height: 1.5; color: var(--muted, #5b6b7a); text-align: left; }" +
      ".marco-licencia a { color: inherit; text-decoration: underline; text-underline-offset: 2px; }" +
      ".marco-licencia img { vertical-align: -0.15em; }";
    document.head.appendChild(estilo);
    var pie = document.createElement("footer");
    pie.className = "marco-licencia";
    pie.innerHTML = LICENCIA;
    body.appendChild(pie);
  }

  // ---------------------------------------------------------------
  // Visita guiada: botón entre el escudo de la UVa y el botón del ratón que
  // lleva a la página de la visita (visita/). La visita es un recorrido
  // independiente del índice; el índice no cambia.
  // En pantallas estrechas, el botón pasa a la barra «Índice», como el del ratón.
  // ---------------------------------------------------------------
  // Icono del índice: tres líneas horizontales
  var ICONO_INDICE =
    '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">' +
    '<path d="M5 7h14M5 12h14M5 17h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  var VISITA = location.protocol === "file:" ? "visita/index.html" : "visita/";

  // Icono de «reproducir», como en un reproductor de audio o vídeo
  var ICONO_VISITA =
    '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">' +
    '<path d="M8.4 5.2v13.6a.9.9 0 0 0 1.4.75l10.2-6.8a.9.9 0 0 0 0-1.5L9.8 4.45a.9.9 0 0 0-1.4.75z" fill="currentColor"/></svg>';

  function montarBotonVisita(grupo, botonIndice) {
    var estrecha = window.matchMedia("(max-width: 760px)");
    var a = document.createElement("a");
    a.className = "visita-boton";
    a.href = RAIZ + VISITA;
    a.innerHTML = ICONO_VISITA;
    a.title = "Visita guiada";
    a.setAttribute("aria-label", "Visita guiada");
    if (ACTUAL.indexOf("visita/") === 0) a.setAttribute("aria-current", "page");

    function colocar() {
      if (estrecha.matches) {
        botonIndice.parentNode.insertBefore(a, botonIndice.nextSibling);
      } else {
        grupo.insertBefore(a, grupo.firstChild);
      }
    }
    colocar();
    if (estrecha.addEventListener) estrecha.addEventListener("change", colocar);
    else if (estrecha.addListener) estrecha.addListener(colocar);
  }

  // ---------------------------------------------------------------
  // Vuelta a la visita: los capítulos enlazan las páginas del índice con
  // ?visita=<capítulo>.<parada> (por ejemplo, ?visita=1.1), o ?visita=<capítulo>.e
  // para las excursiones opcionales. Esas páginas muestran arriba una barra que
  // devuelve a ese punto del capítulo. Sin el parámetro, la página se ve igual que
  // desde el índice.
  // ---------------------------------------------------------------
  function montarVueltaVisita(body, antesDe) {
    var m = /[?&]visita=(\d+)(?:\.(\d+|e))?/.exec(location.search);
    if (!m) return;
    var cap = m[1], parada = m[2];
    var barra = document.createElement("div");
    barra.className = "visita-vuelta";
    barra.setAttribute("role", "navigation");
    barra.setAttribute("aria-label", "Visita guiada");
    var texto = document.createElement("span");
    texto.innerHTML = ICONO_VISITA + " Estás en la <b>visita guiada</b> · capítulo " + cap +
      (parada === "e" ? ", excursión opcional" : parada ? ", parada " + parada : "");
    var volver = document.createElement("a");
    volver.href = RAIZ + "visita/capitulo" + cap + ".htm" + (parada === "e" ? "#excursiones" : parada ? "#p" + parada : "");
    volver.textContent = "← Volver al capítulo " + cap;
    barra.appendChild(texto);
    barra.appendChild(volver);
    body.insertBefore(barra, antesDe);
  }

  // ---------------------------------------------------------------
  // Ayuda del ratón: botón junto al escudo de la UVa, en la cabecera del índice,
  // que abre una ventana pequeña con el uso del ratón en los modelos JSmol.
  // En pantallas estrechas, donde el índice está plegado, el botón pasa a la
  // barra «Índice» de la parte superior para que siga a la vista.
  // Se cierra con el mismo botón, con la «×», con Esc o al hacer clic fuera.
  // ---------------------------------------------------------------
  var AYUDA_RATON = [
    ["Girar el modelo", "Arrastrar con el botón izquierdo"],
    ["Girar en el plano de la pantalla", "Mayús + arrastrar en horizontal"],
    ["Acercar o alejar (zoom)", "Rueda del ratón, o Mayús + arrastrar en vertical"],
    ["Desplazar el modelo", "Ctrl + arrastrar con el botón derecho, o Ctrl + Alt + arrastrar con el izquierdo"],
    ["Abrir el menú de JSmol", "Clic con el botón derecho, o Ctrl + clic"],
    ["Volver a la orientación inicial", "Mayús + doble clic en una zona vacía del modelo"]
  ];

  var ICONO_RATON =
    '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">' +
    '<rect x="6" y="2.5" width="12" height="19" rx="6" fill="none" stroke="currentColor" stroke-width="1.8"/>' +
    '<line x1="12" y1="2.5" x2="12" y2="10" stroke="currentColor" stroke-width="1.8"/>' +
    '<line x1="6" y1="10" x2="18" y2="10" stroke="currentColor" stroke-width="1.8"/>' +
    '<rect x="11" y="5" width="2" height="3" rx="1" fill="currentColor"/></svg>';

  function montarAyudaRaton(body, cabeceraIndice, botonIndice) {
    var estrecha = window.matchMedia("(max-width: 760px)");
    var boton = document.createElement("button");
    boton.type = "button";
    boton.className = "raton-boton";
    boton.innerHTML = ICONO_RATON;
    boton.title = "Uso del ratón en los modelos 3D";
    boton.setAttribute("aria-label", "Uso del ratón en los modelos 3D");
    boton.setAttribute("aria-controls", "raton-ayuda");
    boton.setAttribute("aria-expanded", "false");

    var panel = document.createElement("div");
    panel.className = "raton-ayuda";
    panel.id = "raton-ayuda";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-labelledby", "raton-ayuda-titulo");
    panel.hidden = true;

    var cabecera = document.createElement("div");
    cabecera.className = "raton-ayuda-cabecera";
    var titulo = document.createElement("strong");
    titulo.id = "raton-ayuda-titulo";
    titulo.textContent = "Uso del ratón en los modelos 3D";
    var cerrar = document.createElement("button");
    cerrar.type = "button";
    cerrar.className = "raton-cerrar";
    cerrar.setAttribute("aria-label", "Cerrar");
    cerrar.textContent = "×";
    cabecera.appendChild(titulo);
    cabecera.appendChild(cerrar);
    panel.appendChild(cabecera);

    var dl = document.createElement("dl");
    AYUDA_RATON.forEach(function (fila) {
      var dt = document.createElement("dt");
      dt.textContent = fila[0];
      var dd = document.createElement("dd");
      dd.textContent = fila[1];
      dl.appendChild(dt);
      dl.appendChild(dd);
    });
    panel.appendChild(dl);

    var nota = document.createElement("p");
    nota.className = "raton-nota";
    nota.textContent = "En pantallas táctiles: un dedo gira el modelo y pellizcar con dos dedos lo acerca o aleja. " +
      "En Mac, Ctrl + clic equivale al botón derecho.";
    panel.appendChild(nota);

    function abrir(si) {
      // En el móvil algunas páginas son más anchas que la pantalla; la ventana
      // se ajusta al ancho visible para que no quede cortada por la derecha.
      panel.style.width = estrecha.matches ? (document.documentElement.clientWidth - 20) + "px" : "";
      panel.hidden = !si;
      boton.setAttribute("aria-expanded", si ? "true" : "false");
    }
    boton.addEventListener("click", function () { abrir(panel.hidden); });
    cerrar.addEventListener("click", function () { abrir(false); boton.focus(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) { abrir(false); boton.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (!panel.hidden && !panel.contains(e.target) && !boton.contains(e.target)) abrir(false);
    });

    body.appendChild(panel);

    // Coloca el botón según el ancho de la pantalla (mismo límite que el CSS).
    function colocar() {
      if (estrecha.matches) {
        botonIndice.parentNode.insertBefore(boton, botonIndice.nextSibling);
      } else {
        cabeceraIndice.appendChild(boton);
      }
      document.documentElement.classList.add("con-raton");
    }
    colocar();
    if (estrecha.addEventListener) estrecha.addEventListener("change", colocar);
    else if (estrecha.addListener) estrecha.addListener(colocar);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", montar);
  } else {
    montar();
  }
})();
