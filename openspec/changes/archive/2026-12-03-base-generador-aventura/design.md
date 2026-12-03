# Design

## Context

Véase `proposal.md`. La librería oficial `srsergiorodriguez/aventura` (`dist/aventura.js`) expone la API pública en inglés (`setGrammar`, `testGrammar`, `expandGrammar`) y utiliza delimitadores `<regla>` en lugar de `#regla#`.

## Goals / Non-Goals

**Goals:**
- Cumplir íntegramente los Pasos 1 a 5 de la práctica con código limpio, modular y compatible con la versión actual de `aventura.js`.
- Permitir la ejecución tanto en navegador como en Node.js (exportando condicionalmente si existe `module.exports`) para facilitar pruebas automatizadas posteriores.

**Non-Goals:**
- Implementar todavía los Retos 1, 2 y 3 del Paso 6 (se abordan en el módulo `retos-gramatica-avanzada`).

## Decisions

1. **Sintaxis de Aventura.js actual (`<regla>` y métodos `setGrammar` / `testGrammar` / `expandGrammar`)**:
   - *Motivo*: `aventura.js` descargado de `srsergiorodriguez/aventura` parsea etiquetas `<regla>` y no reconoce `#regla#` como no-terminal. Usar la API real evita errores en tiempo de ejecución.
2. **Estilos separados en `styles.css`**:
   - *Motivo*: Mantener `index.html` limpio y semántico, aplicando diseño responsive y accesible sin acoplar CSS en línea.

## Risks / Trade-offs

- [Cambio de entorno DOM vs Node.js] → Comprobar la existencia de `document` antes de manipular el DOM y exportar funciones si `typeof module !== 'undefined'`.
