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