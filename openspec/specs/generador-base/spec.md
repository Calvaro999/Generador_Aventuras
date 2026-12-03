# generador-base Specification

## Purpose
Permite generar frases aleatorias en español a partir de una gramática libre de contexto mediante Aventura.js y mostrarlas en la interfaz web y en la consola del navegador.

## Requirements

### Requirement: Carga ordenada de scripts en la página
La página HTML SHALL cargar `aventura.js` antes que `gramatica.js` para garantizar que la clase global `Aventura` esté disponible al inicializar el generador.

#### Scenario: Inicialización al cargar la página
- **WHEN** el navegador carga `index.html`
- **THEN** `aventura.js` se ejecuta antes que `gramatica.js` y se genera una primera frase automáticamente

### Requirement: Generación de frases desde la gramática inicial
El sistema SHALL definir las reglas `inicio`, `sujeto`, `accion` y `lugar`, validar la gramática y expandir la regla `inicio` para producir una frase completa sin etiquetas sin resolver.

#### Scenario: Generación mediante el botón de la interfaz
- **WHEN** el usuario pulsa el botón "Generar frase" (`#btn-generar`)
- **THEN** el sistema genera una nueva frase aleatoria, la imprime en `console.log` y actualiza el contenido de `#resultado`

### Requirement: Validación de integridad gramatical
El sistema SHALL ejecutar la comprobación de integridad de la gramática antes de expandirla para detectar referencias rotas o dependencias circulares.

#### Scenario: Gramática válida sin errores
- **WHEN** se ejecuta `testGrammar()` sobre la gramática inicial
- **THEN** el informe `grammarReport.passed` es `true` y no existen errores ni etiquetas huérfanas
