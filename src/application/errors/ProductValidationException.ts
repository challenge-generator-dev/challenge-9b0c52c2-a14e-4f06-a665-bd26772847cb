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