import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Product } from '../models/Product.js';

dotenv.config();

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    const products = [
      {
        name: 'Nike Air Force 1',
        brand: 'Nike',
        category: 'Men',
        price: 120,
        description: 'Classic Nike Air Force 1 with iconic style and timeless design. Perfect for casual wear.',
        image: '/nike-air-force-1.webp',
        images: ['/nike-air-force-1.webp'],
        sizes: [7, 8, 9, 10, 11, 12, 13],
        stock: 25,
        rating: 4.8,
        reviews: 256
      },
      {
        name: 'Adidas Ultraboost 22',
        brand: 'Adidas',
        category: 'Running',
        price: 200,
        description: 'High-performance running shoe with boost technology for maximum energy return.',
        image: '/adidas-ultraboost-22.webp',
        images: ['/adidas-ultraboost-22.webp'],
        sizes: [6, 7, 8, 9, 10, 11, 12],
        stock: 20,
        rating: 4.7,
        reviews: 182
      },
      {
        name: 'Nike React Infinity Run',
        brand: 'Nike',
        category: 'Running',
        price: 160,
        description: 'Smooth, responsive running shoe designed for distance runners.',
        image: '/nike-react-infinity-run.webp',
        images: ['/nike-react-infinity-run.webp'],
        sizes: [6, 7, 8, 9, 10, 11, 12],
        stock: 18,
        rating: 4.6,
        reviews: 145
      },
      {
        name: 'Adidas Stan Smith',
        brand: 'Adidas',
        category: 'Women',
        price: 90,
        description: 'Classic minimalist design perfect for everyday wear.',
        image: '/adidas-stan-smith.webp',
        images: ['/adidas-stan-smith.webp'],
        sizes: [5, 6, 7, 8, 9, 10, 11],
        stock: 30,
        rating: 4.5,
        reviews: 320
      },
      {
        name: 'Nike Cortez',
        brand: 'Nike',
        category: 'Men',
        price: 110,
        description: 'Retro classic with modern comfort. A true sneaker icon.',
        image: '/nike-cortez.webp',
        images: ['/nike-cortez.webp'],
        sizes: [7, 8, 9, 10, 11, 12, 13],
        stock: 22,
        rating: 4.7,
        reviews: 210
      },
      {
        name: 'Puma RS-X',
        brand: 'Puma',
        category: 'Sports',
        price: 95,
        description: 'Bold retro design with modern comfort and style.',
        image: '/puma-rs-x.webp',
        images: ['/puma-rs-x.webp'],
        sizes: [6, 7, 8, 9, 10, 11, 12],
        stock: 28,
        rating: 4.4,
        reviews: 175
      },
      {
        name: 'New Balance 990v5',
        brand: 'New Balance',
        category: 'Running',
        price: 185,
        description: 'Premium running shoe with excellent support and durability.',
        image: '/new-balance-990v5.webp',
        images: ['/new-balance-990v5.webp'],
        sizes: [6, 7, 8, 9, 10, 11, 12],
        stock: 15,
        rating: 4.8,
        reviews: 98
      },
      {
        name: 'Converse Chuck Taylor All Star',
        brand: 'Converse',
        category: 'Women',
        price: 65,
        description: 'Iconic canvas sneaker with timeless appeal.',
        image: 'https://th.bing.com/th/id/OIP.sU7ZwF4Jr5S6IyAlPgpMxgHaFK?w=288&h=200&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        images: ['https://th.bing.com/th/id/OIP.sU7ZwF4Jr5S6IyAlPgpMxgHaFK?w=288&h=200&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3'],
        sizes: [5, 6, 7, 8, 9, 10, 11],
        stock: 35,
        rating: 4.3,
        reviews: 450
      },
      {
        name: 'Nike Air Max 90',
        brand: 'Nike',
        category: 'Sports',
        price: 140,
        description: 'Legendary Air Max with visible cushioning and bold design.',
        image: 'https://th.bing.com/th/id/OIP.dpzg3qnfocw7AJjYQOkj9gHaHa?w=185&h=185&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        images: ['https://th.bing.com/th/id/OIP.dpzg3qnfocw7AJjYQOkj9gHaHa?w=185&h=185&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3'],
        sizes: [7, 8, 9, 10, 11, 12, 13],
        stock: 20,
        rating: 4.7,
        reviews: 380
      },
      {
        name: 'Adidas Superstar',
        brand: 'Adidas',
        category: 'Men',
        price: 85,
        description: 'Iconic shell-toe design with timeless street style.',
        image: '/adidas-superstar.webp',
        images: ['/adidas-superstar.webp'],
        sizes: [7, 8, 9, 10, 11, 12, 13],
        stock: 32,
        rating: 4.5,
        reviews: 512
      }
    ];

    await Product.insertMany(products);
    console.log(`Successfully seeded ${products.length} products`);
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seedProducts();
