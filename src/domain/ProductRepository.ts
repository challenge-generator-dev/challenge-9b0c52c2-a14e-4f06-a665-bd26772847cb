import type { Product } from './Product';

/**
 * Puerto de persistencia: la aplicacion depende de este contrato y nunca de
 * un Map, un driver o una base de datos concreta.
 */
export interface ProductRepository {
  findAll(): Promise<Product[]>;

  findById(id: string): Promise<Product | null>;

  findByName(name: string): Promise<Product | null>;

  /**
   * Persiste un producto nuevo o reemplaza el estado del producto que tenga
   * el mismo identificador. Devuelve la instancia finalmente almacenada.
   */
  save(product: Product): Promise<Product>;

  /**
   * Elimina el producto indicado. La existencia se comprueba en el caso de
   * uso para que la ausencia pueda convertirse en un error de negocio 404.
   */
  delete(id: string): Promise<void>;
}