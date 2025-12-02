// src/app.module.ts

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ProductModule } from './product.module';
import { Product } from '../product.entity';

@Module({
  imports: [
    // 1. Configuration Module (handles environment variables)
    ConfigModule.forRoot({
      isGlobal: true, // Makes config variables available across all modules
    }),

    // 2. TypeORM/PostgreSQL Connection (uses ConfigService for setup)
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        autoLoadEntities: true,
        synchronize: true,
      }),
      inject: [ConfigService],
    }),

    // 3. Product Feature Module (handles product-specific logic)
    // NOTE: TypeOrmModule.forFeature([Product]) belongs INSIDE ProductModule, NOT here.
    ProductModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
