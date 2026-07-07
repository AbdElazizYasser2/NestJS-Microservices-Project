import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';

import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  // Users
  @Get('users')
  getAllUsers() {
    return this.appService.getAllUsers();
  }

  @Get('users/:id')
  getUserById(@Param('id', ParseIntPipe) id: number) {
    return this.appService.getUserById(id);
  }

  @Post('users')
  createUser(@Body() user: { name: string; email: string }) {
    return this.appService.createUser(user);
  }

  @Patch('users/:id')
  updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: { name?: string; email?: string },
  ) {
    return this.appService.updateUser(id, data);
  }

  @Delete('users/:id')
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    return this.appService.deleteUser(id);
  }

  // Products
  @Get('products')
  getAllProducts() {
    return this.appService.getAllProducts();
  }

  @Get('products/:id')
  getProductById(@Param('id', ParseIntPipe) id: number) {
    return this.appService.getProductById(id);
  }

  @Post('products')
  createProduct(@Body() product: { name: string; price: number }) {
    return this.appService.createProduct(product);
  }

  @Patch('products/:id')
  updateProduct(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: { name?: string; price?: number },
  ) {
    return this.appService.updateProduct(id, data);
  }

  @Delete('products/:id')
  deleteProduct(@Param('id', ParseIntPipe) id: number) {
    return this.appService.deleteProduct(id);
  }
}
