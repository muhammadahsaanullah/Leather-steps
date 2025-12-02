// src/product/product.entity.ts

import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('products') // Maps to a table named 'products' in Postgres
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column('decimal')
  price: number; // Use decimal for currency to prevent floating point errors

  @Column({ length: 50 })
  category: string; // e.g., Formal, Boots, Casual

  @Column()
  image: string; // URL for the product image

  @Column('text')
  description: string;
}
