import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './schemas/product.schema';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService implements OnModuleInit {
  constructor(
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  async onModuleInit() {
    await this.seedProducts();
  }

  async create(createProductDto: CreateProductDto): Promise<Product> {
    return this.productModel.create(createProductDto);
  }

  async findAll(): Promise<Product[]> {
    return this.productModel.find().exec();
  }

  async findById(id: string): Promise<Product> {
    const product = await this.productModel.findById(id).exec();
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
    const product = await this.productModel
      .findByIdAndUpdate(id, updateProductDto, { new: true })
      .exec();
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  async delete(id: string): Promise<void> {
    const result = await this.productModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
  }

  private async seedProducts(): Promise<void> {
    const count = await this.productModel.countDocuments().exec();
    if (count > 0) {
      console.log(`📦 Products already seeded (${count} found)`);
      return;
    }

    const seedData: CreateProductDto[] = [
      {
        name: 'Laptop Pro',
        description: 'High-performance laptop with 16GB RAM, 512GB SSD, and a stunning 15.6" Retina display. Perfect for developers and creatives.',
        price: 1299.99,
        image: 'https://placehold.co/400x400?text=Laptop+Pro',
        category: 'Electronics',
        stock: 25,
      },
      {
        name: 'Wireless Headphones',
        description: 'Premium noise-cancelling wireless headphones with 30-hour battery life and Hi-Res Audio support.',
        price: 199.99,
        image: 'https://placehold.co/400x400?text=Wireless+Headphones',
        category: 'Electronics',
        stock: 50,
      },
      {
        name: 'Smart Watch',
        description: 'Feature-packed smartwatch with heart rate monitor, GPS, and 5-day battery life. Water resistant to 50m.',
        price: 349.99,
        image: 'https://placehold.co/400x400?text=Smart+Watch',
        category: 'Electronics',
        stock: 40,
      },
      {
        name: 'Classic T-Shirt',
        description: '100% organic cotton t-shirt with a relaxed fit. Available in multiple colors. Soft, breathable, and durable.',
        price: 29.99,
        image: 'https://placehold.co/400x400?text=Classic+T-Shirt',
        category: 'Clothing',
        stock: 200,
      },
      {
        name: 'Running Shoes',
        description: 'Lightweight running shoes with responsive cushioning and breathable mesh upper. Great for daily training.',
        price: 119.99,
        image: 'https://placehold.co/400x400?text=Running+Shoes',
        category: 'Clothing',
        stock: 75,
      },
      {
        name: 'Coffee Maker',
        description: 'Programmable 12-cup coffee maker with built-in grinder, thermal carafe, and auto-brew timer.',
        price: 89.99,
        image: 'https://placehold.co/400x400?text=Coffee+Maker',
        category: 'Home',
        stock: 35,
      },
      {
        name: 'Desk Lamp',
        description: 'LED desk lamp with adjustable brightness, color temperature control, and USB charging port. Eye-care technology.',
        price: 49.99,
        image: 'https://placehold.co/400x400?text=Desk+Lamp',
        category: 'Home',
        stock: 60,
      },
      {
        name: 'TypeScript Handbook',
        description: 'Comprehensive guide to TypeScript from basics to advanced patterns. Includes real-world project examples and best practices.',
        price: 39.99,
        image: 'https://placehold.co/400x400?text=TypeScript+Handbook',
        category: 'Books',
        stock: 100,
      },
      {
        name: 'Clean Code',
        description: 'A handbook of agile software craftsmanship by Robert C. Martin. Essential reading for every developer.',
        price: 34.99,
        image: 'https://placehold.co/400x400?text=Clean+Code',
        category: 'Books',
        stock: 120,
      },
      {
        name: 'Mechanical Keyboard',
        description: 'RGB mechanical keyboard with Cherry MX switches, aluminum frame, and programmable macros. N-key rollover.',
        price: 149.99,
        image: 'https://placehold.co/400x400?text=Mechanical+Keyboard',
        category: 'Tech',
        stock: 45,
      },
    ];

    await this.productModel.insertMany(seedData);
    console.log('🌱 Seeded 10 products successfully');
  }
}
