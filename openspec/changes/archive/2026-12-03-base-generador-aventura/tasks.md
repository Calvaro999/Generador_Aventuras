# Tasks

## 1. Estructura HTML y estilos base

- [x] 1.1 Crear `index.html` con el botón `#btn-generar`, el contenedor `#resultado` y la carga ordenada de `aventura.js` antes de `gramatica.js`, verificando la estructura DOM válida.
- [x] 1.2 Crear `styles.css` con diseño limpio, legible y responsive enlazado desde `index.html`, verificando que no hay recursos rotos.

## 2. Lógica de gramática y generación en `gramatica.js`

- [x] 2.1 Definir el objeto `gramatica` con las reglas `inicio`, `sujeto`, `accion` y `lugar` usando etiquetas `<regla>`, verificando que `testGrammar()` devuelve `passed: true`.
- [x] 2.2 Implementar `generarTexto()`, registrar el evento `click` en `#btn-generar` y ejecutar la generación inicial al cargar, verificando en Node.js que se generan frases completas sin etiquetas sin resolver.

## Workflow follow-up

- Archivar el cambio tras validar la implementación y fusionar la rama `feat/base-generador-aventura` en `main`.
