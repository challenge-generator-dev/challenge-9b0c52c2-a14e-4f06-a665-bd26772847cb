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