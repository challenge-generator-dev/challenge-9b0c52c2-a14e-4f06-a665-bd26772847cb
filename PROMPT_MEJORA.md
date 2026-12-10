# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/infrastructure/http/controllers/ProductController.ts` — La fase "Configuración del servidor y definición de endpoints" se implementa aqui: este archivo es el ejercicio.
- `src/infrastructure/persistence/InMemoryProductRepository.ts` — La logica del reto vive aqui: la seleccion por fase solo encontraba pegamento.

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L1

### Brecha de conocimiento
Construir endpoints REST con validacion y manejo de errores

### Misión / candidato
Exponer el catalogo de productos

### Reto
- Tema: Construccion de APIs REST con Express
- Seniority: advanced-l1
- Tipo: practical
- Título: Exposición del catálogo de productos
- Tiempo estimado: 4 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración del servidor y definición de endpoints — objetivo: Configurar el servidor Express y definir los endpoints para el catálogo de productos. — entregable (NO resolver): Servidor Express configurado con endpoints para el catálogo de productos.
- Fase 2: Validación de entradas y manejo de errores — objetivo: Implementar la validación de entradas con Zod 3 y manejar los errores de forma centralizada. — entregable (NO resolver): Validación de entradas con Zod 3 y manejo centralizado de errores implementado.
- Fase 3: Pruebas de aceptación con Jest — objetivo: Escribir pruebas de aceptación con Jest que cubran los casos de error 400 y 404. — entregable (NO resolver): Pruebas de aceptación con Jest que cubren los casos de error 400 y 404.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: src/app.spec.ts ===
import type { Application } from 'express';
import request from 'supertest';
import * as appModule from './app';

const appExports = appModule as unknown as {
  default?: Application;
  app?: Application;
};

const app = appExports.default ?? appExports.app;

if (!app) {
  throw new Error('The Express application must be exported from src/app.ts');
}

describe('Express application', () => {
  it('handles HTTP requests and returns 404 for unregistered routes', async () => {
    const response = await request(app).get('/__unregistered_smoke_test_route__');

    expect(response.status).toBe(404);
  });

  it('exposes a health endpoint that answers 200', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
  });

  it('returns 404 with the standard error body for unknown routes', async () => {
    const response = await request(app).get('/api/unknown-resource');

    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty('error');
    expect(response.body.error).toHaveProperty('code');
    expect(response.body.error).toHaveProperty('message');
  });

  it('does not leak the x-powered-by header', async () => {
    const response = await request(app).get('/health');

    expect(response.headers['x-powered-by']).toBeUndefined();
  });
});

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@types/supertest": "7.2.1",
    "express": "4.22.3",
    "supertest": "7.3.2",
    "zod": "3.25.76"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/domain/Product.ts ===
export interface ProductProps {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly stock: number;
}

export interface ProductUpdateInput {
  readonly name: string;
  readonly price: number;
  readonly stock: number;
}

export const normalizeProductName = (name: string): string =>
  name.trim().toLowerCase();

/**
 * La entidad concentra las invariantes que deben cumplirse tanto al crear
 * como al reemplazar un producto, independientemente del adaptador HTTP.
 */
export class Product {
  public readonly id: string;
  public name: string;
  public price: number;
  public stock: number;

  public constructor(props: ProductProps);
  public constructor(id: string, name: string, price: number, stock: number);
  public constructor(
    propsOrId: ProductProps | string,
    name?: string,
    price?: number,
    stock?: number,
  ) {
    const props: ProductProps =
      typeof propsOrId === 'string'
        ? {
            id: propsOrId,
            name: name ?? '',
            price: price ?? Number.NaN,
            stock: stock ?? Number.NaN,
          }
        : propsOrId;

    Product.validate(props.id, props.name, props.price, props.stock);

    this.id = props.id.trim();
    this.name = props.name.trim();
    this.price = props.price;
    this.stock = props.stock;
  }

  public static create(props: ProductProps): Product;
  public static create(
    id: string,
    name: string,
    price: number,
    stock: number,
  ): Product;
  public static create(
    propsOrId: ProductProps | string,
    name?: string,
    price?: number,
    stock?: number,
  ): Product {
    if (typeof propsOrId === 'string') {
      return new Product(
        propsOrId,
        name ?? '',
        price ?? Number.NaN,
        stock ?? Number.NaN,
      );
    }

    return new Product(propsOrId);
  }

  public static fromPrimitives(props: ProductProps): Product {
    return new Product(props);
  }

  public get normalizedName(): string {
    return normalizeProductName(this.name);
  }

  public update(details: ProductUpdateInput): void;
  public update(name: string, price: number, stock: number): void;
  public update(
    detailsOrName: ProductUpdateInput | string,
    price?: number,
    stock?: number,
  ): void {
    const details: ProductUpdateInput =
      typeof detailsOrName === 'string'
        ? {
            name: detailsOrName,
            price: price ?? Number.NaN,
            stock: stock ?? Number.NaN,
          }
        : detailsOrName;

    Product.validate(this.id, details.name, details.price, details.stock);

    this.name = details.name.trim();
    this.price = details.price;
    this.stock = details.stock;
  }

  public replaceWith(details: ProductUpdateInput): void {
    this.update(details);
  }

  public hasSameNameAs(name: string): boolean {
    return this.normalizedName === normalizeProductName(name);
  }

  public toPrimitives(): ProductProps {
    return {
      id: this.id,
      name: this.name,
      price: this.price,
      stock: this.stock,
    };
  }

  public toJSON(): ProductProps {
    return this.toPrimitives();
  }

  private static validate(
    id: string,
    name: string,
    price: number,
    stock: number,
  ): void {
    if (typeof id !== 'string' || id.trim().length === 0) {
      throw new TypeError('The product id must be a non-empty string.');
    }

    if (typeof name !== 'string' || name.trim().length === 0) {
      throw new TypeError('The product name must be a non-empty string.');
    }

    if (typeof price !== 'number' || !Number.isFinite(price) || price <= 0) {
      throw new RangeError('The product price must be a finite number greater than zero.');
    }

    if (
      typeof stock !== 'number' ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      throw new RangeError('The product stock must be an integer greater than or equal to zero.');
    }
  }
}

// === ARCHIVO: src/domain/ProductRepository.ts ===
import type { Product } from './Product';

/**
 * Puerto de persistencia: la aplicacion depende de este contrato y nunca de
 * un Map, un driver o una base de datos concreta.
 */
export interface ProductRepository {
  findAll(): Promise<Product[]>;

  findById(id: string): Promise<Product | null>;

  findByName(name: string): Promise<Product | null>;

  /**
   * Persiste un producto nuevo o reemplaza el estado del producto que tenga
   * el mismo identificador. Devuelve la instancia finalmente almacenada.
   */
  save(product: Product): Promise<Product>;

  /**
   * Elimina el producto indicado. La existencia se comprueba en el caso de
   * uso para que la ausencia pueda convertirse en un error de negocio 404.
   */
  delete(id: string): Promise<void>;
}

// === ARCHIVO: src/application/dto/ProductDtos.ts ===
import type { Product, ProductProps } from '../../domain/Product';

export interface CreateProductRequest {
  name: string;
  price: number;
  stock: number;
}

export interface UpdateProductRequest {
  name: string;
  price: number;
  stock: number;
}

export interface ProductRouteParams {
  id: string;
}

export interface ProductResponse {
  id: string;
  name: string;
  price: number;
  stock: number;
}

export interface ApiErrorBody {
  code: string;
  message: string;
  details?: string[];
}

export interface ErrorResponse {
  error: ApiErrorBody;
}

export type NoContentResponse = void;

export type CreateProductDTO = CreateProductRequest;
export type UpdateProductDTO = UpdateProductRequest;
export type ProductDTO = ProductResponse;

export const toProductResponse = (
  product: Product | ProductProps,
): ProductResponse => ({
  id: product.id,
  name: product.name,
  price: product.price,
  stock: product.stock,
});

export const toProductResponseList = (
  products: ReadonlyArray<Product | ProductProps>,
): ProductResponse[] => products.map((product) => toProductResponse(product));

// === ARCHIVO: src/application/errors/ProductValidationException.ts ===
/**
 * Error de aplicacion para entradas que no satisfacen las reglas del
 * catalogo. El adaptador HTTP lo traduce a una respuesta 400 uniforme.
 */
export class ProductValidationException extends Error {
  public readonly code = 'VALIDATION_ERROR';
  public readonly statusCode = 400;
  public readonly status = 400;
  public readonly details: string[];

  public constructor(message: string, details?: string[]);
  public constructor(details: string[]);
  public constructor(
    messageOrDetails: string | string[],
    details: string[] = [],
  ) {
    const message =
      typeof messageOrDetails === 'string'
        ? messageOrDetails
        : 'The product data is invalid.';

    super(message);

    this.name = 'ProductValidationException';
    this.details = Array.isArray(messageOrDetails)
      ? [...messageOrDetails]
      : [...details];

    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ProductValidationException);
    }
  }

  public hasDetails(): boolean {
    return this.details.length > 0;
  }

  public toErrorBody(): {
    code: string;
    message: string;
    details?: string[];
  } {
    return {
      code: this.code,
      message: this.message,
      ...(this.details.length > 0 ? { details: [...this.details] } : {}),
    };
  }
}

// === ARCHIVO: src/application/errors/ProductNotFoundException.ts ===
/**
 * Se lanza cuando una operacion apunta a un identificador que no existe en
 * el catalogo. Conserva el id para logging interno sin exponerlo en stacks.
 */
export class ProductNotFoundException extends Error {
  public readonly code = 'PRODUCT_NOT_FOUND';
  public readonly statusCode = 404;
  public readonly status = 404;
  public readonly resource = 'Product';
  public readonly productId: string;

  public constructor(productId: string) {
    super(`Product with id "${productId}" was not found.`);

    this.name = 'ProductNotFoundException';
    this.productId = productId;

    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ProductNotFoundException);
    }
  }

  public toErrorBody(): {
    code: string;
    message: string;
  } {
    return {
      code: this.code,
      message: this.message,
    };
  }
}

// === ARCHIVO: src/application/errors/DuplicateProductException.ts ===
import { normalizeProductName } from '../../domain/Product';

/**
 * Conflicto de negocio producido al registrar o renombrar un producto con
 * un nombre que ya pertenece a otro elemento del catalogo.
 */
export class DuplicateProductException extends Error {
  public readonly code = 'DUPLICATE_PRODUCT';
  public readonly statusCode = 409;
  public readonly status = 409;
  public readonly productName: string;
  public readonly normalizedName: string;

  public constructor(productName: string) {
    super(`A product named "${productName.trim()}" already exists.`);

    this.name = 'DuplicateProductException';
    this.productName = productName.trim();
    this.normalizedName = normalizeProductName(productName);

    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, DuplicateProductException);
    }
  }

  public toErrorBody(): {
    code: string;
    message: string;
  } {
    return {
      code: this.code,
      message: this.message,
    };
  }
}

// === ARCHIVO: src/infrastructure/persistence/InMemoryProductRepository.ts ===
import { Product } from '../../domain/Product';
import { ProductRepository } from '../../domain/ProductRepository';

/**
 * Adaptador de persistencia del catálogo.
 *
 * TODO(reto): mantener una colección privada de productos y conservar en ella
 * las instancias recibidas al guardar.
 */
export class InMemoryProductRepository implements ProductRepository {
  /**
   * TODO(reto): retornar todos los productos conservados por el repositorio.
   */
  public async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): implementar findAll en InMemoryProductRepository');
  }

  /**
   * TODO(reto): localizar un producto por su identificador exacto.
   */
  public async findById(id: string): Promise<Product | null> {
    throw new Error(
      `TODO(reto): implementar findById en InMemoryProductRepository para ${id}`,
    );
  }

  /**
   * TODO(reto): comparar los nombres normalizados al localizar un producto.
   */
  public async findByName(name: string): Promise<Product | null> {
    throw new Error(
      `TODO(reto): implementar findByName en InMemoryProductRepository para ${name}`,
    );
  }

  /**
   * TODO(reto): persistir el producto, diferenciando creación de actualización.
   */
  public async save(product: Product): Promise<Product> {
    throw new Error(
      `TODO(reto): implementar save en InMemoryProductRepository para ${product.id}`,
    );
  }

  /**
   * TODO(reto): eliminar el producto asociado al identificador recibido.
   */
  public async delete(id: string): Promise<void> {
    throw new Error(
      `TODO(reto): implementar delete en InMemoryProductRepository para ${id}`,
    );
  }
}

// === ARCHIVO: src/infrastructure/http/validation/productValidation.ts ===
import { z } from 'zod';
import {
  ApiErrorBody,
  CreateProductDTO,
  CreateProductRequest,
  ErrorResponse,
  ProductRouteParams,
  UpdateProductDTO,
  UpdateProductRequest,
} from '../../../application/dto/ProductDtos';
import { ProductValidationException } from '../../../application/errors/ProductValidationException';

const INVALID_PRODUCT_BODY_MESSAGE = 'El cuerpo del producto no es válido.';
const INVALID_PRODUCT_ID_MESSAGE = 'El identificador del producto no es válido.';

const productSchema = z
  .object({
    name: z
      .string({
        required_error: 'name es obligatorio.',
        invalid_type_error: 'name debe ser una cadena de texto.',
      })
      .trim()
      .min(1, 'name no puede estar vacío.'),
    price: z
      .number({
        required_error: 'price es obligatorio.',
        invalid_type_error: 'price debe ser un número.',
      })
      .finite('price debe ser un número finito.')
      .positive('price debe ser mayor que cero.'),
    stock: z
      .number({
        required_error: 'stock es obligatorio.',
        invalid_type_error: 'stock debe ser un número.',
      })
      .finite('stock debe ser un número finito.')
      .int('stock debe ser un número entero.')
      .nonnegative('stock debe ser mayor o igual que cero.'),
  })
  .strict();

const idSchema = z
  .string({
    required_error: 'El identificador del producto es obligatorio.',
    invalid_type_error: INVALID_PRODUCT_ID_MESSAGE,
  })
  .trim()
  .min(1, 'El identificador del producto no puede estar vacío.');

const productIdParamsSchema = z
  .object({
    id: idSchema,
  })
  .strict();

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const formatIssuePath = (path: ReadonlyArray<string | number>): string =>
  path.length === 0 ? 'body' : path.join('.');

const toValidationDetails = (issues: z.ZodIssue[]): string[] =>
  issues.map((issue) => `${formatIssuePath(issue.path)}: ${issue.message}`);

const parseProductPayload = <T extends CreateProductRequest | UpdateProductRequest>(
  body: unknown,
): T => {
  const parsed = productSchema.safeParse(body);

  if (!parsed.success) {
    throw new ProductValidationException(
      INVALID_PRODUCT_BODY_MESSAGE,
      toValidationDetails(parsed.error.issues),
    );
  }

  return parsed.data as T;
};

const toValidationErrorResponse = (error: ProductValidationException): ErrorResponse => ({
  error: error.toErrorBody() as ApiErrorBody,
});

export const validateCreateProductBody = (
  body: unknown,
): CreateProductDTO => parseProductPayload<CreateProductRequest>(body);

export const validateUpdateProductBody = (
  body: unknown,
): UpdateProductDTO => parseProductPayload<UpdateProductRequest>(body);

export const validateProductIdParams = (
  params: unknown,
): ProductRouteParams => {
  const parsed = productIdParamsSchema.safeParse(params);

  if (!parsed.success) {
    throw new ProductValidationException(
      INVALID_PRODUCT_ID_MESSAGE,
      toValidationDetails(parsed.error.issues),
    );
  }

  return parsed.data;
};

export const validateCreateProductRequest = (body: unknown): CreateProductDTO =>
  validateCreateProductBody(body);

export const validateUpdateProductRequest = (body: unknown): UpdateProductDTO =>
  validateUpdateProductBody(body);

export const createProductSchema = productSchema;
export const updateProductSchema = productSchema;
export { productIdParamsSchema };

export const normalizeProductName = (name: string): string =>
  name.trim().toLowerCase();

export const isValidProductBody = (body: unknown): boolean =>
  productSchema.safeParse(body).success;

export const isProductValidationException = (
  error: unknown,
): error is ProductValidationException => error instanceof ProductValidationException;

export const toProductValidationErrorResponse = (
  error: ProductValidationException,
): ErrorResponse => toValidationErrorResponse(error);

export const readJsonBody = (body: unknown): Record<string, unknown> => {
  if (!isRecord(body)) {
    throw new ProductValidationException(INVALID_PRODUCT_BODY_MESSAGE, [
      'body: se esperaba un objeto JSON con name, price y stock.',
    ]);
  }

  return body;
};

// === ARCHIVO: src/infrastructure/http/controllers/ProductController.ts ===
import { Request, Response } from 'express';
import {
  CreateProductDTO,
  ErrorResponse,
  NoContentResponse,
  ProductDTO,
  ProductResponse,
  toProductResponse,
  toProductResponseList,
  UpdateProductDTO,
} from '../../../application/dto/ProductDtos';
import { ProductService } from '../../../application/ProductService';
import {
  validateCreateProductBody,
  validateProductIdParams,
  validateUpdateProductBody,
} from '../validation/productValidation';

/**
 * Adaptador HTTP del catálogo de productos.
 *
 * TODO(reto): inyectar el ProductService y delegar en él cada operación,
 * respetando las validaciones y los códigos HTTP del contrato.
 */
export class ProductController {
  private readonly productService: ProductService;

  public constructor(productService: ProductService) {
    this.productService = productService;
  }

  /**
   * TODO(reto): listar el catálogo completo.
   */
  public listProducts = async (_request: Request, response: Response): Promise<void> => {
    void this.productService;
    void toProductResponseList;
    throw new Error('TODO(reto): implementar ProductController.listProducts');
  };

  /**
   * TODO(reto): resolver un producto a partir de params.id.
   */
  public getProductById = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    void this.productService;
    void validateProductIdParams;
    void toProductResponse;
    throw new Error('TODO(reto): implementar ProductController.getProductById');
  };

  /**
   * TODO(reto): validar el body y crear un producto.
   */
  public createProduct = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    void this.productService;
    void validateCreateProductBody;
    void toProductResponse;
    throw new Error('TODO(reto): implementar ProductController.createProduct');
  };

  /**
   * TODO(reto): reemplazar por completo el producto identificado por params.id.
   */
  public replaceProduct = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    void this.productService;
    void validateProductIdParams;
    void validateUpdateProductBody;
    void toProductResponse;
    throw new Error('TODO(reto): implementar ProductController.replaceProduct');
  };

  /**
   * TODO(reto): eliminar el producto y responder sin cuerpo.
   */
  public deleteProduct = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    void this.productService;
    void validateProductIdParams;
    throw new Error('TODO(reto): implementar ProductController.deleteProduct');
  };

  public readonly handlers: ProductControllerHandlers = {
    listProducts: this.listProducts,
    getProductById: this.getProductById,
    createProduct: this.createProduct,
    replaceProduct: this.replaceProduct,
    deleteProduct: this.deleteProduct,
  };

  private readonly contractTypes?: ProductControllerContractTypes;
}

export type ProductControllerMethod = (
  request: Request,
  response: Response,
) => Promise<void>;

export interface ProductControllerHandlers {
  listProducts: ProductControllerMethod;
  getProductById: ProductControllerMethod;
  createProduct: ProductControllerMethod;
  replaceProduct: ProductControllerMethod;
  deleteProduct: ProductControllerMethod;
}

export interface ProductControllerContractTypes {
  createRequest?: CreateProductDTO;
  updateRequest?: UpdateProductDTO;
  response?: ProductResponse | ProductDTO;
  errorResponse?: ErrorResponse;
  noContent?: NoContentResponse;
}

// === ARCHIVO: src/infrastructure/http/middleware/asyncHandler.ts ===
import type { NextFunction, Request, RequestHandler, Response } from 'express';

/**
 * Firma que deben cumplir los controladores asíncronos de la capa HTTP.
 * Reciben el request, el response y la función next de Express y siempre
 * devuelven una promesa, ya sea porque consultan el repositorio o porque
 * delegan en un caso de uso.
 */
export type AsyncRouteHandler = (
  request: Request,
  response: Response,
  next: NextFunction,
) => Promise<unknown>;

/**
 * Envuelve un controlador asíncrono para Express 4.
 *
 * Express 4 no observa las promesas que devuelven los handlers: si un
 * controlador lanza una excepción o rechaza su promesa, el error se perdería
 * y la petición quedaría colgada. Este adaptador resuelve la promesa del
 * handler y reenvía cualquier rechazo a next(error), de modo que el único
 * middleware de errores del proyecto pueda traducirlo a una respuesta HTTP.
 *
 * Los controladores no necesitan try/catch: pueden lanzar las excepciones de
 * aplicación y dejar que este wrapper haga la propagación.
 */
export const asyncHandler = (handler: AsyncRouteHandler): RequestHandler => {
  return (request: Request, response: Response, next: NextFunction): void => {
    Promise.resolve(handler(request, response, next)).catch((error: unknown) => {
      next(error);
    });
  };
};

export default asyncHandler;

// === ARCHIVO: src/infrastructure/http/routes/productRoutes.ts ===
import { Router } from 'express';
import { ProductService } from '../../../application/ProductService';
import { InMemoryProductRepository } from '../../persistence/InMemoryProductRepository';
import { ProductController } from '../controllers/ProductController';
import { asyncHandler } from '../middleware/asyncHandler';

export const PRODUCTS_BASE_PATH = '/api/products';
export const PRODUCT_BY_ID_PATH = `${PRODUCTS_BASE_PATH}/:id`;

/**
 * Construye el router del catálogo de productos.
 *
 * Aquí se ensambla la cadena de dependencias del recurso: el adaptador de
 * persistencia en memoria implementa el puerto del dominio, el servicio de
 * aplicación recibe ese puerto por constructor y el controlador recibe el
 * servicio. Ninguna capa de negocio conoce Express; este archivo es el único
 * punto donde se cablean las piezas concretas.
 *
 * Todos los handlers se envuelven con asyncHandler para que los rechazos de
 * los controladores asíncronos lleguen al middleware central de errores.
 */
export const buildProductRouter = (): Router => {
  const router = Router();

  const productRepository = new InMemoryProductRepository();
  const productService = new ProductService(productRepository);
  const productController = new ProductController(productService);

  const listProducts = asyncHandler(
    productController.listProducts.bind(productController),
  );
  const getProductById = asyncHandler(
    productController.getProductById.bind(productController),
  );
  const createProduct = asyncHandler(
    productController.createProduct.bind(productController),
  );
  const replaceProduct = asyncHandler(
    productController.replaceProduct.bind(productController),
  );
  const deleteProduct = asyncHandler(
    productController.deleteProduct.bind(productController),
  );

  router.get(PRODUCTS_BASE_PATH, listProducts);
  router.get(PRODUCT_BY_ID_PATH, getProductById);
  router.post(PRODUCTS_BASE_PATH, createProduct);
  router.put(PRODUCT_BY_ID_PATH, replaceProduct);
  router.delete(PRODUCT_BY_ID_PATH, deleteProduct);

  return router;
};

export const productRouter = buildProductRouter();
export const productRoutes = productRouter;

export default productRouter;

// === ARCHIVO: src/infrastructure/http/middleware/errorMiddleware.ts ===
import type { NextFunction, Request, Response } from 'express';
import type { ApiErrorBody, ErrorResponse } from '../../../application/dto/ProductDtos';
import { DuplicateProductException } from '../../../application/errors/DuplicateProductException';
import { ProductNotFoundException } from '../../../application/errors/ProductNotFoundException';
import { ProductValidationException } from '../../../application/errors/ProductValidationException';

type KnownProductError =
  | ProductValidationException
  | ProductNotFoundException
  | DuplicateProductException;

/**
 * Identifica las excepciones de aplicación que tienen una traducción HTTP
 * conocida. Cualquier otro error se trata como fallo interno.
 */
const isKnownProductError = (error: unknown): error is KnownProductError =>
  error instanceof ProductValidationException ||
  error instanceof ProductNotFoundException ||
  error instanceof DuplicateProductException;

/**
 * Construye el cuerpo de error público a partir de la excepción.
 * Solo las validaciones aportan details; nunca se exponen stacks ni datos
 * internos de infraestructura.
 */
const toErrorBody = (error: KnownProductError): ApiErrorBody => {
  const body: ApiErrorBody = {
    code: error.code,
    message: error.message,
  };

  if (error instanceof ProductValidationException && error.details.length > 0) {
    body.details = [...error.details];
  }

  return body;
};

/**
 * Middleware central de errores de la API.
 *
 * Debe registrarse después de las rutas y conservar los cuatro parámetros:
 * Express lo reconoce como manejador de errores por su aridad. Traduce las
 * excepciones de aplicación a su status HTTP y mantiene siempre el contrato
 * { error: { code, message, details? } }.
 */
export const errorMiddleware = (
  error: unknown,
  _request: Request,
  response: Response,
  next: NextFunction,
): void => {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (isKnownProductError(error)) {
    const payload: ErrorResponse = { error: toErrorBody(error) };
    response.status(error.statusCode).json(payload);
    return;
  }

  console.error('[errorMiddleware] Unhandled error:', error);

  const payload: ErrorResponse = {
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Ocurrió un error interno al procesar la solicitud.',
    },
  };
  response.status(500).json(payload);
};

/**
 * Respuesta uniforme para rutas inexistentes, con el mismo contrato de error
 * que el resto de la API.
 */
export const notFoundMiddleware = (request: Request, response: Response): void => {
  const payload: ErrorResponse = {
    error: {
      code: 'ROUTE_NOT_FOUND',
      message: `No existe la ruta ${request.method} ${request.originalUrl}.`,
    },
  };
  response.status(404).json(payload);
};

export default errorMiddleware;

// === ARCHIVO: src/app.ts ===
import express, { type Express, type NextFunction, type Request, type Response } from 'express';
import type { ErrorResponse } from './application/dto/ProductDtos';
import { ProductService } from './application/ProductService';
import { ProductController } from './infrastructure/http/controllers/ProductController';
import { errorMiddleware } from './infrastructure/http/middleware/errorMiddleware';
import { InMemoryProductRepository } from './infrastructure/persistence/InMemoryProductRepository';

const PRODUCTS_BASE_PATH = '/api/products';
const PRODUCT_BY_ID_PATH = '/api/products/:id';

/**
 * Construye el cuerpo de error uniforme para rutas que no existen en la API.
 * Mantiene el mismo contrato que el resto de errores del catálogo.
 */
const buildRouteNotFoundPayload = (request: Request): ErrorResponse => ({
  error: {
    code: 'ROUTE_NOT_FOUND',
    message: `No existe la ruta ${request.method} ${request.originalUrl}.`,
  },
});

/**
 * Handler de cierre para endpoints desconocidos. Se registra después de
 * las rutas de productos y antes del middleware central de errores.
 */
const routeNotFoundHandler = (request: Request, response: Response): void => {
  response.status(404).json(buildRouteNotFoundPayload(request));
};

/**
 * Envuelve un handler asíncrono para que sus rechazos lleguen al middleware
 * central de errores (Express 4 no captura promesas rechazadas por sí solo).
 */
const wrapAsync =
  (handler: (request: Request, response: Response) => unknown) =>
  (request: Request, response: Response, next: NextFunction): void => {
    Promise.resolve()
      .then(() => handler(request, response))
      .catch(next);
  };

/**
 * Crea una instancia nueva de la aplicación Express en cada invocación.
 *
 * Cada instancia construye su propio repositorio en memoria, por lo que el
 * estado queda aislado entre pruebas y entre arranques.
 */
export const createApp = (): Express => {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  app.get('/health', (_request: Request, response: Response) => {
    response.status(200).json({ status: 'ok' });
  });

  const productRepository = new InMemoryProductRepository();
  const productService = new ProductService(productRepository);
  const productController = new ProductController(productService);
  const productRouter = express.Router();

  productRouter.get(
    PRODUCTS_BASE_PATH,
    wrapAsync(productController.listProducts.bind(productController)),
  );
  productRouter.get(
    PRODUCT_BY_ID_PATH,
    wrapAsync(productController.getProductById.bind(productController)),
  );
  productRouter.post(
    PRODUCTS_BASE_PATH,
    wrapAsync(productController.createProduct.bind(productController)),
  );
  productRouter.put(
    PRODUCT_BY_ID_PATH,
    wrapAsync(productController.replaceProduct.bind(productController)),
  );
  productRouter.delete(
    PRODUCT_BY_ID_PATH,
    wrapAsync(productController.deleteProduct.bind(productController)),
  );

  app.use(productRouter);

  app.use(routeNotFoundHandler);
  app.use(errorMiddleware);

  return app;
};

export default createApp;

// === ARCHIVO: src/server.ts ===
import type { Server } from 'node:http';
import { createApp } from './app';

export const DEFAULT_PORT = 3000;

const MIN_PORT = 1;
const MAX_PORT = 65535;

/**
 * Resuelve el puerto del servidor a partir del entorno.
 *
 * Si PORT no está definido o no es un entero válido se usa el puerto por
 * defecto del contrato (3000), dejando traza en consola para diagnóstico.
 */
export const resolvePort = (
  rawPort: string | undefined = process.env.PORT,
): number => {
  if (rawPort === undefined || rawPort.trim() === '') {
    return DEFAULT_PORT;
  }

  const parsedPort = Number(rawPort);
  const isValidPort =
    Number.isInteger(parsedPort) &&
    parsedPort >= MIN_PORT &&
    parsedPort <= MAX_PORT;

  if (!isValidPort) {
    console.warn(
      `[server] PORT="${rawPort}" no es valido. Se usa el puerto ${DEFAULT_PORT}.`,
    );
    return DEFAULT_PORT;
  }

  return parsedPort;
};

/**
 * Arranca el servidor HTTP a partir de una instancia nueva de la app.
 *
 * Devuelve la instancia de Server para que el punto de entrada pueda
 * orquestar el cierre ordenado del proceso.
 */
export const startServer = (port: number = resolvePort()): Server => {
  const app = createApp();

  const server = app.listen(port, () => {
    console.log(
      `[server] API de productos escuchando en http://localhost:${port}`,
    );
  });

  server.on('error', (error: NodeJS.ErrnoException) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`[server] El puerto ${port} ya esta en uso.`);
    } else {
      console.error('[server] No se pudo iniciar el servidor HTTP:', error);
    }
    process.exitCode = 1;
  });

  return server;
};

// === ARCHIVO: src/main.ts ===
import { startServer } from './server';

/**
 * Punto de entrada del proceso.
 *
 * Inicia el servidor HTTP y registra el cierre ordenado ante señales del
 * sistema operativo para no cortar requests en curso durante despliegues.
 */
const server = startServer();

let isShuttingDown = false;

const shutdown = (signal: NodeJS.Signals): void => {
  if (isShuttingDown) {
    return;
  }
  isShuttingDown = true;

  console.log(`[main] Senal ${signal} recibida. Cerrando el servidor HTTP...`);

  server.close((error?: Error) => {
    if (error) {
      console.error('[main] Error al cerrar el servidor HTTP:', error);
      process.exitCode = 1;
      return;
    }

    console.log('[main] Servidor HTTP cerrado correctamente.');
  });
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

// === ARCHIVO: src/application/ProductService.ts ===
import { randomUUID } from 'crypto';

import { Product } from '../domain/Product';
import type { ProductRepository } from '../domain/ProductRepository';
import type {
  CreateProductDTO,
  UpdateProductDTO,
} from './dto/ProductDtos';
import { DuplicateProductException } from './errors/DuplicateProductException';
import { ProductNotFoundException } from './errors/ProductNotFoundException';
import { ProductValidationException } from './errors/ProductValidationException';

type ProductInput = CreateProductDTO | UpdateProductDTO;

interface ValidatedProductInput {
  name: string;
  price: number;
  stock: number;
}

export class ProductService {
  private readonly productRepository: ProductRepository;

  public constructor(productRepository: ProductRepository) {
    this.productRepository = productRepository;
  }

  public async listProducts(): Promise<Product[]> {
    return this.productRepository.findAll();
  }

  public async getProductById(id: string): Promise<Product> {
    const product = await this.productRepository.findById(id);

    if (!product) {
      throw new ProductNotFoundException(id);
    }

    return product;
  }

  public async createProduct(input: CreateProductDTO): Promise<Product> {
    const validatedInput = this.validateProductInput(input);

    await this.ensureNameIsAvailable(validatedInput.name);

    const product = Product.create({
      id: randomUUID(),
      name: validatedInput.name,
      price: validatedInput.price,
      stock: validatedInput.stock,
    });

    return this.productRepository.save(product);
  }

  public async replaceProduct(
    id: string,
    input: UpdateProductDTO,
  ): Promise<Product> {
    const product = await this.getProductById(id);
    const validatedInput = this.validateProductInput(input);

    await this.ensureNameIsAvailable(validatedInput.name, product.id);

    product.replaceWith({
      name: validatedInput.name,
      price: validatedInput.price,
      stock: validatedInput.stock,
    });

    return this.productRepository.save(product);
  }

  public async updateProduct(
    id: string,
    input: UpdateProductDTO,
  ): Promise<Product> {
    return this.replaceProduct(id, input);
  }

  public async deleteProduct(id: string): Promise<void> {
    await this.getProductById(id);
    await this.productRepository.delete(id);
  }

  private validateProductInput(input: ProductInput): ValidatedProductInput {
    if (!input || typeof input !== 'object') {
      throw new ProductValidationException(
        'Los datos del producto no son válidos.',
        ['El cuerpo de la petición debe ser un objeto JSON válido.'],
      );
    }

    const candidate = input as unknown as Record<string, unknown>;
    const name = candidate.name;
    const price = candidate.price;
    const stock = candidate.stock;
    const details: string[] = [];

    if (typeof name !== 'string' || name.trim().length === 0) {
      details.push('name debe ser un texto no vacío.');
    }

    if (
      typeof price !== 'number' ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      details.push('price debe ser un número finito mayor que cero.');
    }

    if (
      typeof stock !== 'number' ||
      !Number.isFinite(stock) ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      details.push('stock debe ser un número entero mayor o igual que cero.');
    }

    if (details.length > 0) {
      throw new ProductValidationException(
        'Los datos del producto no son válidos.',
        details,
      );
    }

    return {
      name: (name as string).trim(),
      price: price as number,
      stock: stock as number,
    };
  }

  private async ensureNameIsAvailable(
    name: string,
    excludedProductId?: string,
  ): Promise<void> {
    const normalizedName = this.normalizeName(name);
    const products = await this.productRepository.findAll();

    const duplicate = products.find(
      (product) =>
        product.id !== excludedProductId &&
        this.normalizeName(product.name) === normalizedName,
    );

    if (duplicate) {
      throw new DuplicateProductException(name);
    }
  }

  private normalizeName(name: string): string {
    return name.trim().toLowerCase();
  }
}
```
