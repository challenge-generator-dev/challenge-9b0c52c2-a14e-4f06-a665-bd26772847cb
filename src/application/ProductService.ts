import { randomUUID } from 'crypto';

import { Product } from '../domain/Product';
import type { ProductRepository } from '../domain/ProductRepository';
import type {
  CreateProductDTO,
  UpdateProductDTO,
} from './dto/ProductDtos';
import { DuplicateProductException } from './errors/DuplicateProductException';
import { ProductNotFoundException } from './errors/ProductNotFoundException';
import { ProductValidationException } from './errors/ProductValidationException';

type ProductInput = CreateProductDTO | UpdateProductDTO;

interface ValidatedProductInput {
  name: string;
  price: number;
  stock: number;
}

export class ProductService {
  private readonly productRepository: ProductRepository;

  public constructor(productRepository: ProductRepository) {
    this.productRepository = productRepository;
  }

  public async listProducts(): Promise<Product[]> {
    return this.productRepository.findAll();
  }

  public async getProductById(id: string): Promise<Product> {
    const product = await this.productRepository.findById(id);

    if (!product) {
      throw new ProductNotFoundException(id);
    }

    return product;
  }

  public async createProduct(input: CreateProductDTO): Promise<Product> {
    const validatedInput = this.validateProductInput(input);

    await this.ensureNameIsAvailable(validatedInput.name);

    const product = Product.create({
      id: randomUUID(),
      name: validatedInput.name,
      price: validatedInput.price,
      stock: validatedInput.stock,
    });

    return this.productRepository.save(product);
  }

  public async replaceProduct(
    id: string,
    input: UpdateProductDTO,
  ): Promise<Product> {
    const product = await this.getProductById(id);
    const validatedInput = this.validateProductInput(input);

    await this.ensureNameIsAvailable(validatedInput.name, product.id);

    product.replaceWith({
      name: validatedInput.name,
      price: validatedInput.price,
      stock: validatedInput.stock,
    });

    return this.productRepository.save(product);
  }

  public async updateProduct(
    id: string,
    input: UpdateProductDTO,
  ): Promise<Product> {
    return this.replaceProduct(id, input);
  }

  public async deleteProduct(id: string): Promise<void> {
    await this.getProductById(id);
    await this.productRepository.delete(id);
  }

  private validateProductInput(input: ProductInput): ValidatedProductInput {
    if (!input || typeof input !== 'object') {
      throw new ProductValidationException(
        'Los datos del producto no son válidos.',
        ['El cuerpo de la petición debe ser un objeto JSON válido.'],
      );
    }

    const candidate = input as unknown as Record<string, unknown>;
    const name = candidate.name;
    const price = candidate.price;
    const stock = candidate.stock;
    const details: string[] = [];

    if (typeof name !== 'string' || name.trim().length === 0) {
      details.push('name debe ser un texto no vacío.');
    }

    if (
      typeof price !== 'number' ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      details.push('price debe ser un número finito mayor que cero.');
    }

    if (
      typeof stock !== 'number' ||
      !Number.isFinite(stock) ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      details.push('stock debe ser un número entero mayor o igual que cero.');
    }

    if (details.length > 0) {
      throw new ProductValidationException(
        'Los datos del producto no son válidos.',
        details,
      );
    }

    return {
      name: (name as string).trim(),
      price: price as number,
      stock: stock as number,
    };
  }

  private async ensureNameIsAvailable(
    name: string,
    excludedProductId?: string,
  ): Promise<void> {
    const normalizedName = this.normalizeName(name);
    const products = await this.productRepository.findAll();

    const duplicate = products.find(
      (product) =>
        product.id !== excludedProductId &&
        this.normalizeName(product.name) === normalizedName,
    );

    if (duplicate) {
      throw new DuplicateProductException(name);
    }
  }

  private normalizeName(name: string): string {
    return name.trim().toLowerCase();
  }
}