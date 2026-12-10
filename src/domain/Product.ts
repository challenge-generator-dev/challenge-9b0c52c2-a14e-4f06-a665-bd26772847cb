export interface ProductProps {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly stock: number;
}

export interface ProductUpdateInput {
  readonly name: string;
  readonly price: number;
  readonly stock: number;
}

export const normalizeProductName = (name: string): string =>
  name.trim().toLowerCase();

/**
 * La entidad concentra las invariantes que deben cumplirse tanto al crear
 * como al reemplazar un producto, independientemente del adaptador HTTP.
 */
export class Product {
  public readonly id: string;
  public name: string;
  public price: number;
  public stock: number;

  public constructor(props: ProductProps);
  public constructor(id: string, name: string, price: number, stock: number);
  public constructor(
    propsOrId: ProductProps | string,
    name?: string,
    price?: number,
    stock?: number,
  ) {
    const props: ProductProps =
      typeof propsOrId === 'string'
        ? {
            id: propsOrId,
            name: name ?? '',
            price: price ?? Number.NaN,
            stock: stock ?? Number.NaN,
          }
        : propsOrId;

    Product.validate(props.id, props.name, props.price, props.stock);

    this.id = props.id.trim();
    this.name = props.name.trim();
    this.price = props.price;
    this.stock = props.stock;
  }

  public static create(props: ProductProps): Product;
  public static create(
    id: string,
    name: string,
    price: number,
    stock: number,
  ): Product;
  public static create(
    propsOrId: ProductProps | string,
    name?: string,
    price?: number,
    stock?: number,
  ): Product {
    if (typeof propsOrId === 'string') {
      return new Product(
        propsOrId,
        name ?? '',
        price ?? Number.NaN,
        stock ?? Number.NaN,
      );
    }

    return new Product(propsOrId);
  }

  public static fromPrimitives(props: ProductProps): Product {
    return new Product(props);
  }

  public get normalizedName(): string {
    return normalizeProductName(this.name);
  }

  public update(details: ProductUpdateInput): void;
  public update(name: string, price: number, stock: number): void;
  public update(
    detailsOrName: ProductUpdateInput | string,
    price?: number,
    stock?: number,
  ): void {
    const details: ProductUpdateInput =
      typeof detailsOrName === 'string'
        ? {
            name: detailsOrName,
            price: price ?? Number.NaN,
            stock: stock ?? Number.NaN,
          }
        : detailsOrName;

    Product.validate(this.id, details.name, details.price, details.stock);

    this.name = details.name.trim();
    this.price = details.price;
    this.stock = details.stock;
  }

  public replaceWith(details: ProductUpdateInput): void {
    this.update(details);
  }

  public hasSameNameAs(name: string): boolean {
    return this.normalizedName === normalizeProductName(name);
  }

  public toPrimitives(): ProductProps {
    return {
      id: this.id,
      name: this.name,
      price: this.price,
      stock: this.stock,
    };
  }

  public toJSON(): ProductProps {
    return this.toPrimitives();
  }

  private static validate(
    id: string,
    name: string,
    price: number,
    stock: number,
  ): void {
    if (typeof id !== 'string' || id.trim().length === 0) {
      throw new TypeError('The product id must be a non-empty string.');
    }

    if (typeof name !== 'string' || name.trim().length === 0) {
      throw new TypeError('The product name must be a non-empty string.');
    }

    if (typeof price !== 'number' || !Number.isFinite(price) || price <= 0) {
      throw new RangeError('The product price must be a finite number greater than zero.');
    }

    if (
      typeof stock !== 'number' ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      throw new RangeError('The product stock must be an integer greater than or equal to zero.');
    }
  }
}