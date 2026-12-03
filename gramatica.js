const gramatica = {
  inicio: ["<sujeto> <accion> <lugar>."],
  sujeto: [
    "Un terminal silencioso",
    "Una lámpara de escritorio",
    "Un servidor antiguo",
    "Una taza de café fría"
  ],
  accion: [
    "observa",
    "responde a",
    "ilumina",
    "interrumpe"
  ],
  lugar: [
    "la madrugada en el aula",
    "el cableado de la mesa",
    "la ventana del taller",
    "el último bloque de código"
  ]
};

/**
 * Instancia Aventura, valida y fija la gramática, y expande la regla inicial.
 * @returns {string} Frase generada.
 */
function generarTexto() {
  const AventuraLib =
    typeof Aventura !== "undefined" ? Aventura : require("./aventura.js");

  const aventura = new AventuraLib("es");
  aventura.setGrammar(gramatica);
  aventura.testGrammar();

  const texto = aventura.expandGrammar("inicio");
  console.log(texto);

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
    boton.addEventListener("click", generarTexto);
  }

  // Genera una primera frase al cargar la página
  generarTexto();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { gramatica, generarTexto };
}
