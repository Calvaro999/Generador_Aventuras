const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const rootDir = path.resolve(__dirname, "..");
const aventuraSrc = fs.readFileSync(path.join(rootDir, "aventura.js"), "utf8");
const gramaticaSrc = fs.readFileSync(path.join(rootDir, "gramatica.js"), "utf8");
const indexHtml = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");

function cargarEntorno() {
  const mod = { exports: {} };
  const ctx = {
    console: { log: () => {}, error: console.error, warn: console.warn },
    Math,
    Array,
    Object,
    JSON,
    Set,
    Map,
    RegExp,
    String,
    Number,
    Error,
    Promise,
    module: mod
  };

  vm.runInNewContext(`${aventuraSrc}\n${gramaticaSrc}`, ctx);
  return { Aventura: ctx.Aventura, ...mod.exports };
}

function ejecutarPruebas() {
  const { Aventura, gramatica, TEMATICAS, generarTexto } = cargarEntorno();

  // 1. Verificar reglas requeridas (Retos 1, 2 y 3)
  const clavesEsperadas = [
    "inicio",
    "sujeto",
    "adjetivo",
    "accion",
    "lugar",
    "espacio",
    "detalle"
  ];
  const tematicasEsperadas = ["taller", "errores", "meteorologia", "versos"];

  assert.ok(gramatica, "Debe existir la gramática por defecto");
  for (const claveTematica of tematicasEsperadas) {
    const g = TEMATICAS[claveTematica];
    assert.ok(g, `Falta la temática "${claveTematica}"`);

    for (const regla of clavesEsperadas) {
      assert.ok(
        Array.isArray(g[regla]) && g[regla].length > 0,
        `La temática "${claveTematica}" debe definir la regla "${regla}" no vacía`
      );
    }

    // 2. Validar integridad con Aventura.testGrammar()
    const aventura = new Aventura("es");
    aventura.setGrammar(g).testGrammar();
    assert.strictEqual(
      aventura.grammarReport.passed,
      true,
      `testGrammar() falló en temática "${claveTematica}": ${JSON.stringify(
        aventura.grammarReport.errors
      )}`
    );

    // 3. Expandir 20 veces por temática y verificar ausencia de etiquetas sin resolver
    for (let i = 0; i < 20; i++) {
      const frase = generarTexto(claveTematica);
      assert.strictEqual(typeof frase, "string");
      assert.ok(frase.length > 10, `Frase demasiado corta en "${claveTematica}"`);
      assert.ok(
        !frase.includes("<") && !frase.includes(">"),
        `Etiqueta sin resolver en "${claveTematica}": ${frase}`
      );
      assert.ok(
        frase.endsWith("."),
        `La frase debe terminar en punto en "${claveTematica}": ${frase}`
      );
    }
  }

  // 4. Verificar estructura y orden de carga en index.html
  const posAventura = indexHtml.indexOf('<script src="aventura.js"></script>');
  const posGramatica = indexHtml.indexOf('<script src="gramatica.js"></script>');
  assert.ok(posAventura !== -1, "index.html debe cargar aventura.js");
  assert.ok(posGramatica !== -1, "index.html debe cargar gramatica.js");
  assert.ok(
    posAventura < posGramatica,
    "aventura.js debe cargarse antes que gramatica.js"
  );
  assert.ok(indexHtml.includes('id="btn-generar"'), "Falta #btn-generar");
  assert.ok(indexHtml.includes('id="resultado"'), "Falta #resultado");
  assert.ok(indexHtml.includes('id="select-tematica"'), "Falta #select-tematica");

  console.log("OK: todas las pruebas de gramática, retos e HTML han pasado.");
}

ejecutarPruebas();
