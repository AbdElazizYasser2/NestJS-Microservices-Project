import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class AppService {
  constructor(
    @Inject('USER_SERVICE') private readonly userService: ClientProxy,
    @Inject('PRODUCT_SERVICE') private readonly productService: ClientProxy,
  ) {}

  // Users
  getAllUsers() {
    return this.userService.send({ cmd: 'GET_ALL_USERS' }, {});
  }

  getUserById(id: number) {
    return this.userService.send({ cmd: 'GET_USER_BY_ID' }, { id });
  }

  createUser(user: { name: string; email: string }) {
    return this.userService.send({ cmd: 'CREATE_USER' }, user);
  }

  updateUser(id: number, data: { name?: string; email?: string }) {
    return this.userService.send({ cmd: 'UPDATE_USER' }, { id, data });
  }

  deleteUser(id: number) {
    return this.userService.send({ cmd: 'DELETE_USER' }, { id });
  }

  // Products
  getAllProducts() {
    return this.productService.send({ cmd: 'GET_ALL_PRODUCTS' }, {});
  }

  getProductById(id: number) {
    return this.productService.send({ cmd: 'GET_PRODUCT_BY_ID' }, { id });
  }

  createProduct(product: { name: string; price: number }) {
    return this.productService.send({ cmd: 'CREATE_PRODUCT' }, product);
  }

  updateProduct(id: number, data: { name?: string; price?: number }) {
    return this.productService.send({ cmd: 'UPDATE_PRODUCT' }, { id, data });
  }

  deleteProduct(id: number) {
    return this.productService.send({ cmd: 'DELETE_PRODUCT' }, { id });
  }
}
