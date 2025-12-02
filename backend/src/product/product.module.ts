// src/product/product.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { Product } from '../product.entity'; // <-- Import the entity

@Module({
  imports: [
    // 1. Register the Product Entity with TypeORM
    // This allows the ProductService to inject the repository.
    TypeOrmModule.forFeature([Product]),
  ],
  controllers: [ProductController], // <-- Register the Controller
  providers: [ProductService], // <-- Register the Service
})
export class ProductModule {}
