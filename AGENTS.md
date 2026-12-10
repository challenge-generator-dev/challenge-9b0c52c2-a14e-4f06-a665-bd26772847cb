# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Exposición del catálogo de productos**.

| | |
|---|---|
| Tema | Construccion de APIs REST con Express |
| Nivel | advanced-l1 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript / Express 4 |
| Patron arquitectonico | Aplicación modular por capas con inversión de dependencias: dominio sin dependencias de infraestructura, casos de uso en aplicación y adaptadores HTTP y de persistencia en infraestructura |
| Tiempo estimado | 4 horas |

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @types/supertest 7.2.1
- express 4.22.3
- zod 3.25.76
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Corre `npm install --no-audit --no-fund && npm run build` y mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración del servidor y definición de endpoints**: Servidor Express configurado con endpoints para el catálogo de productos.
- **Fase 2 — Validación de entradas y manejo de errores**: Validación de entradas con Zod 3 y manejo centralizado de errores implementado.
- **Fase 3 — Pruebas de aceptación con Jest**: Pruebas de aceptación con Jest que cubren los casos de error 400 y 404.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/infrastructure/http/controllers/ProductController.ts` — La fase "Configuración del servidor y definición de endpoints" se implementa aqui: este archivo es el ejercicio.
- [ ] `src/infrastructure/persistence/InMemoryProductRepository.ts` — La logica del reto vive aqui: la seleccion por fase solo encontraba pegamento.

## Lo que falta y tenes que completar

No se detectaron huecos: estan los archivos declarados, el boilerplate del stack y ninguna referencia quedo colgando. Igual corre el comando de verificacion — que los archivos existan no garantiza que compilen.

### Presentes (19)

- `src/app.spec.ts`
- `package.json`
- `tsconfig.json`
- `src/domain/Product.ts`
- `src/domain/ProductRepository.ts`
- `src/application/dto/ProductDtos.ts`
- `src/application/errors/ProductValidationException.ts`
- `src/application/errors/ProductNotFoundException.ts`
- `src/application/errors/DuplicateProductException.ts`
- `src/infrastructure/persistence/InMemoryProductRepository.ts`
- `src/infrastructure/http/validation/productValidation.ts`
- `src/infrastructure/http/controllers/ProductController.ts`
- `src/infrastructure/http/middleware/asyncHandler.ts`
- `src/infrastructure/http/routes/productRoutes.ts`
- `src/infrastructure/http/middleware/errorMiddleware.ts`
- `src/app.ts`
- `src/server.ts`
- `src/main.ts`
- `src/application/ProductService.ts`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src/domain` (presente)
- `src/application` (presente)
- `src/application/dto` (presente)
- `src/application/errors` (presente)
- `src/infrastructure/persistence` (presente)
- `src/infrastructure/http/validation` (presente)
- `src/infrastructure/http/controllers` (presente)
- `src/infrastructure/http/routes` (presente)
- `src/infrastructure/http/middleware` (presente)
- `src/__tests__` (ausente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- El patron es **Aplicación modular por capas con inversión de dependencias: dominio sin dependencias de infraestructura, casos de uso en aplicación y adaptadores HTTP y de persistencia en infraestructura**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L1
- Brecha que el reto ataca: Construir endpoints REST con validacion y manejo de errores
- Mision: Exponer el catalogo de productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
