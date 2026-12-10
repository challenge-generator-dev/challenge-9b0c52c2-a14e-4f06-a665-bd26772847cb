# Exposición del catálogo de productos

El sistema debe exponer un catálogo de productos a través de endpoints REST. Los productos tienen un nombre, precio y stock. Se deben validar las entradas y manejar los errores de forma centralizada. El body de las requests se validará con Zod 3. Los datos se almacenarán en memoria detrás de un repositorio. Las pruebas de aceptación con Jest deben cubrir los casos de error 400 y 404.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construccion de APIs REST con Express |
| **Nivel** | advanced-l1 |
| **Tipo** | practical |
| **Tiempo estimado** | 4 horas |

## Stack

- **Lenguaje:** TypeScript
- **Framework:** Express 4
- **Version:** Node.js 22 con TypeScript 5.7

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `npm install --no-audit --no-fund && npm run build` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `npm install --no-audit --no-fund && npm run build`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración del servidor y definición de endpoints

**Objetivo:** Configurar el servidor Express y definir los endpoints para el catálogo de productos.

**Tiempo estimado:** 1 hora

**Instrucciones:**

- Configura el servidor Express.
- Define los endpoints para obtener el catálogo de productos y para añadir un nuevo producto.
- Asegúrate de que los endpoints respondan con un código de estado 200 cuando se realice una petición válida.

**Entregable:** Servidor Express configurado con endpoints para el catálogo de productos.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que los datos se almacenarán en memoria.
- Piensa en cómo estructurar los endpoints para que sean intuitivos y sigan las buenas prácticas de REST.

</details>

### Fase 2: Validación de entradas y manejo de errores

**Objetivo:** Implementar la validación de entradas con Zod 3 y manejar los errores de forma centralizada.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Utiliza Zod 3 para validar el body de las requests.
- Implementa un manejo centralizado de errores que cubra los casos de error 400 y 404.
- Asegúrate de que las validaciones y el manejo de errores se realicen de forma eficiente y que los errores se comuniquen de manera clara al cliente.

**Entregable:** Validación de entradas con Zod 3 y manejo centralizado de errores implementado.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que las pruebas de aceptación con Jest deben cubrir los casos de error 400 y 404.
- Piensa en cómo puedes hacer que el manejo de errores sea intuitivo y útil para el cliente.

</details>

### Fase 3: Pruebas de aceptación con Jest

**Objetivo:** Escribir pruebas de aceptación con Jest que cubran los casos de error 400 y 404.

**Tiempo estimado:** 1 hora

**Instrucciones:**

- Escribe pruebas de aceptación con Jest para los endpoints del catálogo de productos.
- Asegúrate de que las pruebas cubran los casos de error 400 y 404.
- Verifica que las pruebas sean robustas y que cubran todos los escenarios posibles.

**Entregable:** Pruebas de aceptación con Jest que cubren los casos de error 400 y 404.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que las pruebas deben ser robustas y cubrir todos los escenarios posibles.
- Piensa en cómo puedes hacer que las pruebas sean eficientes y fáciles de mantener.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué es un endpoint REST y cuál es su propósito en este reto?
- **paraQueSirve**: ¿Para qué sirve la validación de entradas en este reto y cómo se implementa?
- **comoSeUsa**: ¿Cómo se usa Zod 3 para validar el body de las requests en este reto?
- **erroresComunes**: ¿Cuáles son los errores comunes que se deben manejar en este reto y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones implica el manejo centralizado de errores en este reto?

## Criterios de Evaluacion

- Configuración del servidor Express y definición de endpoints.
- Implementación de la validación de entradas con Zod 3.
- Manejo centralizado de errores que cubra los casos de error 400 y 404.
- Escrituras de pruebas de aceptación con Jest que cubran los casos de error 400 y 404.

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
npm install --no-audit --no-fund && npm run build
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
