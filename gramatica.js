const TEMATICAS = {
  taller: {
    inicio: ["<sujeto> <adjetivo> <accion> <lugar>."],
    sujeto: [
      "Un terminal",
      "Una lámpara de escritorio",
      "Un servidor antiguo",
      "Una taza de café"
    ],
    adjetivo: [
      "silencioso e impredecible",
      "intermitente",
      "de otro siglo",
      "en penumbra",
      "persistente"
    ],
    accion: [
      "observa",
      "responde a",
      "ilumina",
      "interrumpe"
    ],
    lugar: ["<espacio> <detalle>"],
    espacio: [
      "la madrugada",
      "el cableado",
      "la ventana",
      "el último bloque"
    ],
    detalle: [
      "en el aula vacía",
      "bajo la mesa de trabajo",
      "del taller en silencio",
      "de código sin guardar"
    ]
  },
  errores: {
    inicio: ["<sujeto> <adjetivo> <accion> <lugar>."],
    sujeto: [
      "Error 418",
      "Excepción cuántica",
      "Puntero nulo",
      "Bucle infinito"
    ],
    adjetivo: [
      "irreversible",
      "en modo pánico",
      "sin documentación",
      "altamente sarcástico"
    ],
    accion: [
      "ha devorado",
      "ha rechazado por principio",
      "ha convertido en tostada",
      "ha reiniciado sin permiso"
    ],
    lugar: ["<espacio> <detalle>"],
    espacio: [
      "la caché",
      "el compilador",
      "la base de datos",
      "la memoria RAM"
    ],
    detalle: [
      "en viernes por la tarde",
      "sin copia de seguridad",
      "antes del despliegue",
      "con total impunidad"
    ]
  },
  meteorologia: {
    inicio: ["<sujeto> <adjetivo> <accion> <lugar>."],
    sujeto: [
      "Un frente atlántico",
      "Una brisa húmeda",
      "Un anticiclón",
      "Una tormenta eléctrica"
    ],
    adjetivo: [
      "imprevisible",
      "persistente",
      "de origen polar",
      "en calma aparente"
    ],
    accion: [
      "atraviesa",
      "despeja",
      "cubre de niebla",
      "refresca"
    ],
    lugar: ["<espacio> <detalle>"],
    espacio: [
      "la costa norte",
      "el valle central",
      "la sierra alta",
      "el litoral mediterráneo"
    ],
    detalle: [
      "al caer la tarde",
      "con rachas moderadas",
      "bajo cielos cubiertos",
      "durante toda la madrugada"
    ]
  },
  versos: {
    inicio: ["<sujeto> <adjetivo> <accion> <lugar>."],
    sujeto: [
      "Una sombra de papel",
      "Un reloj sin agujas",
      "Una palabra olvidada",
      "Un eco de lluvia"
    ],
    adjetivo: [
      "frágil",
      "inmortal",
      "errante",
      "en voz baja"
    ],
    accion: [
      "dibuja",
      "susurra",
      "despierta",
      "abraza"
    ],
    lugar: ["<espacio> <detalle>"],
    espacio: [
      "el margen blanco",
      "la orilla del sueño",
      "el cristal frío",
      "la memoria"
    ],
    detalle: [
      "de un cuaderno abierto",
      "donde duerme el viento",
      "tras la última página",
      "sin esperar respuesta"
    ]
  }
};

const gramatica = TEMATICAS.taller;

/**
 * Obtiene la clave de temática activa desde el selector del DOM o usa "taller".
 * @returns {string} Clave de temática.
 */
function obtenerTematicaActiva() {
  if (typeof document !== "undefined") {
    const selector = document.getElementById("select-tematica");
    if (selector && TEMATICAS[selector.value]) {
      return selector.value;
    }
  }
  return "taller";
}

/**
 * Instancia Aventura, valida y fija la gramática de la temática indicada,
 * y expande la regla inicial.
 * @param {string} [tematica] - Clave de temática en TEMATICAS.
 * @returns {string} Frase generada.
 */
function generarTexto(tematica = obtenerTematicaActiva()) {
  const AventuraLib =
    typeof Aventura !== "undefined" ? Aventura : require("./aventura.js");

  const gramaticaActiva = TEMATICAS[tematica] || gramatica;
  const aventura = new AventuraLib("es");
  aventura.setGrammar(gramaticaActiva);
  aventura.testGrammar();

  const texto = aventura.expandGrammar("inicio");
  console.log(`[${tematica}] ${texto}`);

  if (typeof document !== "undefined") {
    const salida = document.getElementById("resultado");
    if (salida) {
      salida.textContent = texto;
    }
  }

  return texto;
}

if (typeof document !== "undefined") {
  const boton = document.getElementById("btn-generar");
  if (boton) {
    boton.addEventListener("click", () => generarTexto());
  }

  const selector = document.getElementById("select-tematica");
  if (selector) {
    selector.addEventListener("change", () => generarTexto());
  }

  // Genera una primera frase al cargar la página
  generarTexto();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { gramatica, TEMATICAS, generarTexto };
}
