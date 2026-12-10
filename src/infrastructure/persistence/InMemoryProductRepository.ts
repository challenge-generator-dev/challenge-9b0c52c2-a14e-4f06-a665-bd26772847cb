import { Product } from '../../domain/Product';
import { ProductRepository } from '../../domain/ProductRepository';

/**
 * Adaptador de persistencia del catálogo.
 *
 * TODO(reto): mantener una colección privada de productos y conservar en ella
 * las instancias recibidas al guardar.
 */
export class InMemoryProductRepository implements ProductRepository {
  /**
   * TODO(reto): retornar todos los productos conservados por el repositorio.
   */
  public async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): implementar findAll en InMemoryProductRepository');
  }

  /**
   * TODO(reto): localizar un producto por su identificador exacto.
   */
  public async findById(id: string): Promise<Product | null> {
    throw new Error(
      `TODO(reto): implementar findById en InMemoryProductRepository para ${id}`,
    );
  }

  /**
   * TODO(reto): comparar los nombres normalizados al localizar un producto.
   */
  public async findByName(name: string): Promise<Product | null> {
    throw new Error(
      `TODO(reto): implementar findByName en InMemoryProductRepository para ${name}`,
    );
  }

  /**
   * TODO(reto): persistir el producto, diferenciando creación de actualización.
   */
  public async save(product: Product): Promise<Product> {
    throw new Error(
      `TODO(reto): implementar save en InMemoryProductRepository para ${product.id}`,
    );
  }

  /**
   * TODO(reto): eliminar el producto asociado al identificador recibido.
   */
  public async delete(id: string): Promise<void> {
    throw new Error(
      `TODO(reto): implementar delete en InMemoryProductRepository para ${id}`,
    );
  }
}