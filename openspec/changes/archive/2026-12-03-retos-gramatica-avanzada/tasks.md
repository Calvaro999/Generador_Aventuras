# Tasks

## 1. Ampliación de la gramática y temáticas en `gramatica.js`

- [x] 1.1 Añadir la regla `adjetivo` (Reto 1) y dividir `lugar` en `espacio` + `detalle` (Reto 2) en la gramática base, verificando que `testGrammar()` pasa sin errores.
- [x] 1.2 Definir el mapa `TEMATICAS` con las temáticas `taller`, `errores`, `meteorologia` y `versos` (Reto 3) compartiendo la misma estructura de reglas y reutilizando `generarTexto()`, verificando todas las temáticas en Node.js.

## 2. Selector de temática en la interfaz web

- [x] 2.1 Añadir el selector `#select-tematica` en `index.html` y sus estilos en `styles.css`, conectando el evento `change` en `gramatica.js` para regenerar la frase al cambiar de temática y verificando que no hay errores de sintaxis ni DOM.

## Workflow follow-up

- Archivar el cambio tras validar todas las temáticas y fusionar `feat/retos-gramatica-avanzada` en `main`.
