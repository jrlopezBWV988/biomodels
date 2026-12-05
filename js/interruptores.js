// Páginas de interruptores moleculares: utilidades comunes de los visores JSmol.
// Cada página define sus modelos (fotogramas de un archivo con varios modelos) y llama a
// intRecorrer() para pasar de una posición del interruptor a otra fotograma a fotograma.
var INT = { fotograma: 1, temporizador: null, pausa: null };

// Recorre los fotogramas de "lista" (números de modelo) con una pausa de "ms" entre ellos;
// al llegar al último ejecuta "alTerminar" (texto de script de Jmol o función).
function intRecorrer(lista, alTerminar, ms) {
	intParar();
	ms = ms || 110;
	var i = 0;
	(function paso() {
		var f = lista[i];
		INT.fotograma = f;
		var fin = (i == lista.length - 1);
		var extra = "";
		if (fin && typeof alTerminar === "string") extra = alTerminar;
		Jmol.script(jmolApplet0, "frame " + f + "; " + extra);
		if (fin) { INT.temporizador = null; if (typeof alTerminar === "function") alTerminar(); return; }
		i++;
		INT.temporizador = setTimeout(paso, ms);
	})();
}

// Detiene cualquier animación en curso
function intParar() {
	if (INT.temporizador) { clearTimeout(INT.temporizador); INT.temporizador = null; }
	if (INT.pausa) { clearTimeout(INT.pausa); INT.pausa = null; }
}

// Recorre varias etapas seguidas ({fotogramas, alTerminar}) con una pausa entre ellas
function intEtapas(etapas, pausa) {
	var i = 0;
	(function siguiente() {
		var e = etapas[i];
		intRecorrer(e.fotogramas, function () {
			if (e.alTerminar) e.alTerminar();
			i++;
			if (i < etapas.length) INT.pausa = setTimeout(siguiente, pausa || 700);
		});
	})();
}

// Fotogramas consecutivos de a a b (en cualquier sentido), sin incluir a
function intTramo(a, b) {
	var l = [], p = b >= a ? 1 : -1;
	for (var f = a + p; p > 0 ? f <= b : f >= b; f += p) l.push(f);
	return l;
}

// Marca el botón pulsado de un grupo y escribe el pie del visor
function intMarcar(grupo, i, pie) {
	var bs = document.querySelectorAll(grupo + " button");
	for (var k = 0; k < bs.length; k++) bs[k].setAttribute("aria-pressed", k == i ? "true" : "false");
	if (pie !== undefined) document.getElementById("int-pie").innerHTML = pie;
}

function intGirando() { var r = document.getElementById("rotacion"); return !!(r && r.checked); }

// Columna del visor fija al desplazar: la sitúa justo debajo de la barra superior del marco
function intColocar() {
	var barra = document.querySelector(".marco-superior");
	var h = barra && getComputedStyle(barra).position.match(/fixed|sticky/) ? barra.getBoundingClientRect().height : 0;
	document.documentElement.style.setProperty("--int-arriba", Math.max(0, h) + "px");
}
