import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

import { AppService } from './app.service';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductIdDto } from './dto/product-id.dto';
import { UpdateProductPayloadDto } from './dto/update-product-payload.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @MessagePattern({ cmd: 'GET_ALL_PRODUCTS' })
  getAllProducts() {
    return this.appService.getAllProducts();
  }

  @MessagePattern({ cmd: 'GET_PRODUCT_BY_ID' })
  getProductById(@Payload() payload: ProductIdDto) {
    return this.appService.getProductById(payload.id);
  }

  @MessagePattern({ cmd: 'CREATE_PRODUCT' })
  createProduct(@Payload() product: CreateProductDto) {
    return this.appService.createProduct(product);
  }

  @MessagePattern({ cmd: 'UPDATE_PRODUCT' })
  updateProduct(@Payload() payload: UpdateProductPayloadDto) {
    return this.appService.updateProduct(payload.id, payload.data);
  }

  @MessagePattern({ cmd: 'DELETE_PRODUCT' })
  deleteProduct(@Payload() payload: ProductIdDto) {
    return this.appService.deleteProduct(payload.id);
  }
}
