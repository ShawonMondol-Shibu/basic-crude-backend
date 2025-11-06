import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';

@Controller('product')
export class ProductController {
  @Get()
  products() {
    return [];
  }

  @Get(':id')
  oneProduct(@Param('id') id: string) {
    return { id };
  }

  @Post()
  createProduct(@Body() product: object) {
    return product;
  }

  @Patch(':id')
  updateProduct(@Param('id') id: string, @Body() productUpdate: object) {
    return { id, ...productUpdate };
  }

  @Delete(':id')
  deleteProduct(@Param('id') id: string) {
    return { id };
  }
}
