# Proposal

## Why

Se requiere completar el Paso 6 de la práctica ("Retos") ampliando la gramática libre de contexto con adjetivos dinámicos, subestructuras jerárquicas de lugar y múltiples temáticas intercambiables sin alterar la estructura base del motor de generación.

## What Changes

- **Reto 1 (Nuevas reglas)**: Se incorpora la regla `adjetivo` en la gramática y se actualiza `inicio` para combinar `<sujeto> <adjetivo>`.
- **Reto 2 (Subestructuras)**: Se descompone `lugar` en dos niveles (`<espacio> <detalle>`) mediante las reglas `espacio` y `detalle`.
- **Reto 3 (Cambio de temática)**: Se añaden temáticas completas (*Mensajes de error absurdos*, *Partes meteorológicos* y *Versos*, además de la temática base de *Taller*), seleccionables desde la interfaz manteniendo exactamente la misma estructura gramatical y función `generarTexto()`.

## Capabilities

### New Capabilities
- `retos-gramatica`: Soporte para regla `adjetivo`, subestructura jerárquica `lugar` (`espacio` + `detalle`) y selector de temáticas intercambiables con la misma estructura de reglas.

### Modified Capabilities
<!-- La capacidad generador-base mantiene su comportamiento intacto -->

## Impact

- Archivos afectados: `gramatica.js`, `index.html`, `styles.css`.
