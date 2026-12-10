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