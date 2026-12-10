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