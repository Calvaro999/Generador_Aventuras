# retos-gramatica Specification

## Purpose
Extiende el generador con adjetivos aleatorios, subestructuras de lugar en dos niveles y cambio dinámico de temáticas manteniendo la misma estructura gramatical.

## Requirements

### Requirement: Regla de adjetivo aplicada al sujeto
Cada gramática SHALL incluir una regla `adjetivo` referenciada desde `inicio` junto a `<sujeto>` para enriquecer la descripción generada.

#### Scenario: Frase generada contiene sujeto y adjetivo
- **WHEN** se expande la regla `inicio`
- **THEN** el texto resultante incluye una opción aleatoria de `sujeto` seguida de una opción aleatoria de `adjetivo` con concordancia gramatical natural

### Requirement: Subestructura jerárquica de lugar
La regla `lugar` SHALL construirse como una composición de dos subreglas (`<espacio> <detalle>`) para generar ubicaciones en múltiples niveles.

#### Scenario: Expansión multinivel de lugar
- **WHEN** se valida y expande la gramática
- **THEN** `lugar` resuelve correctamente `<espacio>` y `<detalle>` sin etiquetas pendientes ni dependencias circulares

### Requirement: Temáticas intercambiables con estructura unificada
El sistema SHALL ofrecer al menos las temáticas de mensajes de error absurdos, partes meteorológicos y versos, además de la temática base, todas con las mismas claves de regla y seleccionables desde la interfaz.

#### Scenario: Cambio de temática desde la interfaz
- **WHEN** el usuario selecciona una temática en `#select-tematica`
- **THEN** el sistema actualiza la gramática activa, la valida con `testGrammar()` y genera una nueva frase acorde a esa temática
