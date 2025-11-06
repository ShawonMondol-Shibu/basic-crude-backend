import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  products() {
    return this.productService.product();
  }

  @Get(':id')
  oneProduct(@Param('id') id: string) {
    return this.productService.oneProduct(+id);
  }

  @Post()
  createProduct(
    @Body() product: { title: string; description: string; image: string },
  ) {
    return this.productService.createProduct(product);
  }

  @Patch(':id')
  updateProduct(
    @Param('id') id: string,
    @Body()
    productUpdate: { title?: string; description?: string; image?: string },
  ) {
    return this.productService.updateProduct(+id, productUpdate);
  }

  @Delete(':id')
  deleteProduct(@Param('id') id: string) {
    return this.productService.deletedProduct(+id);
  }
}
