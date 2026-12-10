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