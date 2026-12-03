# Proposal

## Why

Se necesita implementar la base funcional de la práctica "Generador con Aventura.js" (Pasos 1 a 5): una aplicación web ligera que cargue la librería `aventura.js` y expanda una gramática libre de contexto en español desde `gramatica.js`, mostrando el resultado tanto en la interfaz HTML como en la consola del navegador.

## What Changes

- Se estructura `index.html` con marcado semántico en español, carga ordenada de `aventura.js` antes de `gramatica.js`, botón `#btn-generar`, contenedor `#resultado` y hoja de estilos `styles.css`.
- Se implementa en `gramatica.js` la gramática inicial (`inicio`, `sujeto`, `accion`, `lugar`) adaptada a la sintaxis real de `aventura.js` (`<etiqueta>`, `setGrammar`, `testGrammar`, `expandGrammar`), junto con la función `generarTexto()`, el listener del botón y la generación inicial al cargar la página.
- Se añade una capa visual limpia y responsive en `styles.css` para presentar el generador de forma profesional.

## Capabilities

### New Capabilities
- `generador-base`: Carga de Aventura.js, definición y validación de la gramática inicial, expansión aleatoria de frases y renderizado en DOM y consola.

### Modified Capabilities
<!-- Ninguna -->

## Impact

- Archivos afectados: `index.html`, `gramatica.js`, `styles.css`.
- Dependencias: `aventura.js` (versión local descargada de `srsergiorodriguez/aventura`).
