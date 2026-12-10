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