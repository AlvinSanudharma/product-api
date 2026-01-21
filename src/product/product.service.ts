import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
  public getProducts(): string[] {
    return ['Apple', 'Banana', 'Cherry'];
  }
}
