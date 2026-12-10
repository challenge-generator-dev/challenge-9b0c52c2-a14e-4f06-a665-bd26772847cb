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