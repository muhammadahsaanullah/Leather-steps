// src/product/product.controller.ts

import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { Product } from '../product.entity';
import { CreateProductDto } from './dto/create-product.dto';

@Controller('products')
@UsePipes(new ValidationPipe({ whitelist: true })) // Apply validation globally to this controller
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  // GET /products - Read All (For Shop and Admin)
  @Get()
  findAll(): Promise<Product[]> {
    return this.productService.findAll();
  }

  // GET /products/:id - Read One (For Product Detail Page)
  @Get(':id')
  findOne(@Param('id') id: string): Promise<Product> {
    return this.productService.findOne(+id);
  }

  // POST /products - Create (Admin Panel ONLY)
  @Post()
  create(@Body() createProductDto: CreateProductDto): Promise<Product> {
    // In a real application, you would add an AuthGuard here
    // to restrict this endpoint to logged-in Admins only.
    return this.productService.create(createProductDto);
  }

  // PUT /products/:id - Update (Admin Panel ONLY)
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateData: Partial<Product>,
  ): Promise<Product> {
    // AuthGuard needed here
    return this.productService.update(+id, updateData);
  }

  // DELETE /products/:id - Delete (Admin Panel ONLY)
  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    // AuthGuard needed here
    return this.productService.remove(+id);
  }
}
