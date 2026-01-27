import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entity/product.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly repository: Repository<Product>,
  ) {}

  public getProducts(): string[] {
    return ['Apple', 'Banana', 'Cherry'];
  }

  public createProduct(data: CreateProductDto): string {
    return `Product ${data.name} created successfully`;
  }
}
