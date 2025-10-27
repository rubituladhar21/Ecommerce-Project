import dotenv from 'dotenv';
import mongoose from 'mongoose';
import productModel from './models/productModel.js';

// Load environment variables
dotenv.config();

// Sample products data
const sampleProducts = [
  {
    name: 'Women Round Neck Cotton Top',
    description: 'A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.',
    price: 100,
    image: ['https://via.placeholder.com/400x500/FF6B6B/FFFFFF?text=Product+1'],
    category: 'Women',
    subCategory: 'Topwear',
    sizes: ['S', 'M', 'L'],
    date: Date.now(),
    bestseller: true,
  },
  {
    name: 'Men Round Neck Pure Cotton T-shirt',
    description: 'A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.',
    price: 200,
    image: ['https://via.placeholder.com/400x500/4ECDC4/FFFFFF?text=Product+2'],
    category: 'Men',
    subCategory: 'Topwear',
    sizes: ['M', 'L', 'XL'],
    date: Date.now(),
    bestseller: true,
  },
  {
    name: 'Girls Round Neck Cotton Top',
    description: 'A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.',
    price: 220,
    image: ['https://via.placeholder.com/400x500/95E1D3/FFFFFF?text=Product+3'],
    category: 'Kids',
    subCategory: 'Topwear',
    sizes: ['S', 'L', 'XL'],
    date: Date.now(),
    bestseller: true,
  },
  {
    name: 'Men Casual T-shirt',
    description: 'A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.',
    price: 110,
    image: ['https://via.placeholder.com/400x500/F38181/FFFFFF?text=Product+4'],
    category: 'Men',
    subCategory: 'Topwear',
    sizes: ['S', 'M', 'XXL'],
    date: Date.now(),
    bestseller: true,
  },
  {
    name: 'Women Stylish Top',
    description: 'A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.',
    price: 130,
    image: ['https://via.placeholder.com/400x500/AA96DA/FFFFFF?text=Product+5'],
    category: 'Women',
    subCategory: 'Topwear',
    sizes: ['M', 'L', 'XL'],
    date: Date.now(),
    bestseller: true,
  },
  {
    name: 'Kids Cotton Top',
    description: 'A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment.',
    price: 140,
    image: ['https://via.placeholder.com/400x500/FCBAD3/FFFFFF?text=Product+6'],
    category: 'Kids',
    subCategory: 'Topwear',
    sizes: ['S', 'L', 'XL'],
    date: Date.now(),
    bestseller: true,
  },
  {
    name: 'Men Tapered Fit Flat-Front Trousers',
    description: 'Comfortable and stylish trousers perfect for casual and formal occasions.',
    price: 190,
    image: ['https://via.placeholder.com/400x500/A8D8EA/FFFFFF?text=Product+7'],
    category: 'Men',
    subCategory: 'Bottomwear',
    sizes: ['S', 'L', 'XL'],
    date: Date.now(),
    bestseller: false,
  },
  {
    name: 'Men Premium Cotton T-shirt',
    description: 'High-quality cotton t-shirt with perfect fit and comfort.',
    price: 140,
    image: ['https://via.placeholder.com/400x500/FFD93D/FFFFFF?text=Product+8'],
    category: 'Men',
    subCategory: 'Topwear',
    sizes: ['S', 'M', 'L', 'XL'],
    date: Date.now(),
    bestseller: false,
  },
  {
    name: 'Girls Casual Top',
    description: 'Comfortable and colorful top for everyday wear.',
    price: 100,
    image: ['https://via.placeholder.com/400x500/6BCB77/FFFFFF?text=Product+9'],
    category: 'Kids',
    subCategory: 'Topwear',
    sizes: ['M', 'L', 'XL'],
    date: Date.now(),
    bestseller: false,
  },
  {
    name: 'Men Formal Trousers',
    description: 'Perfect formal trousers for office and business meetings.',
    price: 110,
    image: ['https://via.placeholder.com/400x500/4D96FF/FFFFFF?text=Product+10'],
    category: 'Men',
    subCategory: 'Bottomwear',
    sizes: ['S', 'L', 'XL'],
    date: Date.now(),
    bestseller: false,
  },
  {
    name: 'Women Palazzo Pants with Waist Belt',
    description: 'Trendy palazzo pants with adjustable waist belt for comfort.',
    price: 190,
    image: ['https://via.placeholder.com/400x500/E05297/FFFFFF?text=Product+11'],
    category: 'Women',
    subCategory: 'Bottomwear',
    sizes: ['S', 'M', 'L', 'XL'],
    date: Date.now(),
    bestseller: false,
  },
  {
    name: 'Women Zip-Front Relaxed Fit Jacket',
    description: 'Stylish winter jacket with zip-front and relaxed fit.',
    price: 170,
    image: ['https://via.placeholder.com/400x500/B983FF/FFFFFF?text=Product+12'],
    category: 'Women',
    subCategory: 'Winterwear',
    sizes: ['S', 'M', 'L', 'XL'],
    date: Date.now(),
    bestseller: false,
  },
];

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected successfully!');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

// Seed the database
const seedDatabase = async () => {
  try {
    await connectDB();
    
    // Clear existing products
    await productModel.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    await productModel.insertMany(sampleProducts);
    console.log(`Successfully added ${sampleProducts.length} products to the database!`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase();
