# Design

## Context

Véase `proposal.md`. Se parte de la implementación del módulo `generador-base` en `gramatica.js`, `index.html` y `styles.css`.

## Goals / Non-Goals

**Goals:**
- Unificar las 4 temáticas (taller, errores absurdos, partes meteorológicos y versos) bajo el mismo esquema de reglas: `inicio`, `sujeto`, `adjetivo`, `accion`, `lugar`, `espacio`, `detalle`.
- Mantener la función `generarTexto()` y el flujo `setGrammar -> testGrammar -> expandGrammar("inicio")` sin duplicar lógica.

**Non-Goals:**
- Persistencia de historial en servidor o base de datos.

## Decisions

1. **Diccionario `TEMATICAS` parametrizado**:
   - *Motivo*: Permite cumplir el Reto 3 ("manteniendo exactamente la misma estructura de código") seleccionando la gramática activa por clave, sin condicionales `if/else` por temática.
2. **Adjetivos invariables o frases adjetivales en `adjetivo`**:
   - *Motivo*: Garantiza concordancia natural tanto con sujetos masculinos como femeninos sin complicar el árbol de reglas.

## Risks / Trade-offs

- [Compatibilidad hacia atrás con `gramatica`] → Exportar `gramatica` apuntando a la temática por defecto (`taller`) además de `TEMATICAS` y `generarTexto`.
