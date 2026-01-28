import { Injectable, NotFoundException } from '@nestjs/common';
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

  public async getProducts(): Promise<Product[]> {
    return await this.repository.find();
  }

  public async getProductById(id: number): Promise<Product> {
    const product = await this.repository.findOne({
      where: {
        id,
      },
    });

    if (!product) {
      throw new NotFoundException();
    }

    return product;
  }

  public async createProduct(data: CreateProductDto): Promise<Product> {
    const product = this.repository.create(data);

    return await this.repository.save(product);
  }
}
