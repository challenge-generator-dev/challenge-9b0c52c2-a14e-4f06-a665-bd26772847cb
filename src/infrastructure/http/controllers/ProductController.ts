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