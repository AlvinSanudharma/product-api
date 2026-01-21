import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductService {
  public getProducts(): string[] {
    return ['Apple', 'Banana', 'Cherry'];
  }

  public createProduct(data: CreateProductDto): string {
    return `Product ${data.name} created successfully`;
  }
}
