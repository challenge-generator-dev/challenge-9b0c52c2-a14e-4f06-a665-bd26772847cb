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