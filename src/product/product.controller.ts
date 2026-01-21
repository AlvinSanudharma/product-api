import { Body, Controller, Get, Post } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get('lists')
  getProductList(): string[] {
    return this.productService.getProducts();
  }

  @Post()
  createProduct(@Body() data: CreateProductDto): string {
    return this.productService.createProduct(data);
  }
}
