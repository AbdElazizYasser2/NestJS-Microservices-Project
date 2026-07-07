import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

export interface Product {
  id: number;
  name: string;
  price: number;
}

@Injectable()
export class AppService {
  private products: Product[] = [];
  private nextId = 1;

  getAllProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product {
    const product = this.products.find((p) => p.id === id);
    if (!product) {
      throw new RpcException(`Product with id ${id} not found`);
    }
    return product;
  }

  createProduct(dto: Omit<CreateProductDto, 'id'>): Product {
    const product: Product = {
      id: this.nextId++,
      ...dto,
    };
    return product;
  }

  updateProduct(id: number, dto: UpdateProductDto): Product {
    const product = this.getProductById(id);
    Object.assign(product, dto);
    return product;
  }

  deleteProduct(id: number): { message: string } {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new RpcException(`Product with id ${id} not found`);
    }
    this.products.splice(index, 1);
    return { message: `Product with id ${id} deleted successfully` };
  }
}
