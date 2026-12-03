# Generador con Aventura.js

Práctica completa de generación automática de texto mediante **gramáticas libres de contexto** con la librería [Aventura.js](https://github.com/srsergiorodriguez/aventura), desarrollada de forma modular con **OpenSpec** y flujo de ramas y commits en **GitHub**.

## Estructura del proyecto

```text
generador-aventuras/
├── aventura.js                  # Librería Aventura.js (dist/aventura.js)
├── gramatica.js                 # Definición de gramáticas, temáticas y generación
├── index.html                   # Interfaz web y carga ordenada de scripts
├── styles.css                   # Estilos responsivos y accesibles
├── tests/
│   └── gramatica.test.js        # Suite de pruebas automatizadas en Node.js
└── openspec/
    ├── specs/                   # Especificaciones consolidadas por módulo
    └── changes/archive/         # Historial de cambios OpenSpec archivados
```

## Funcionalidad implementada

- **Pasos 1–5 (Base del generador):**
  - Carga ordenada de `aventura.js` antes de `gramatica.js`.
  - Instanciación de `new Aventura("es")`, carga con `setGrammar(...)`, validación con `testGrammar()` y expansión desde `inicio` con `expandGrammar("inicio")`.
  - Generación inicial al cargar la página, botón **Generar frase** (`#btn-generar`), actualización de `#resultado` y registro en `console.log`.
- **Paso 6 (Retos):**
  - **Reto 1 (Nuevas reglas):** Regla `adjetivo` integrada en `inicio` junto a `<sujeto>`.
  - **Reto 2 (Subestructuras):** Regla `lugar` dividida en dos niveles (`<espacio> <detalle>`).
  - **Reto 3 (Cambio de temática):** Selector `#select-tematica` con cuatro temáticas que comparten exactamente la misma estructura gramatical:
    - *Taller (Retos 1 y 2)*
    - *Mensajes de error absurdos*
    - *Partes meteorológicos*
    - *Versos*

## Ejecución en el navegador

1. Abre `index.html` con **Live Server** (o cualquier servidor estático local).
2. Selecciona una temática en el desplegable y pulsa **Generar frase**.
3. Abre las herramientas de desarrollador (**F12 → Console**) para inspeccionar las frases generadas y los informes de validación.

## Pruebas automatizadas

Requiere **Node.js** (sin dependencias externas):

```bash
node tests/gramatica.test.js
```

## Flujo de trabajo OpenSpec y Git

Cada módulo se desarrolló siguiendo el ciclo `openspec new change` → `specs / design / tasks` → implementación en rama `feat/<modulo>` → validación → `openspec archive` → merge en `main`:

1. `feat/base-generador-aventura` (`base-generador-aventura`)
2. `feat/retos-gramatica-avanzada` (`retos-gramatica-avanzada`)
3. `feat/calidad-tests-y-documentacion` (`calidad-tests-y-documentacion`)
