const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');

dotenv.config();

// Sample Users
const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin'
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'user123',
    role: 'user'
  }
];

// Sample Products
const products = [
  {
    name: 'MacBook Pro 16"',
    description: 'Powerful laptop with M2 Pro chip, 16GB RAM, and 512GB SSD. Perfect for developers and creative professionals.',
    price: 2499.99,
    category: 'Electronics',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500'
  },
  {
    name: 'iPhone 15 Pro',
    description: 'Latest iPhone with A17 Pro chip, titanium design, and advanced camera system.',
    price: 999.99,
    category: 'Electronics',
    stock: 25,
    image: 'https://images.unsplash.com/photo-1592286927505-2fd5fe1d3885?w=500'
  },
  {
    name: 'Sony WH-1000XM5',
    description: 'Premium noise-cancelling wireless headphones with exceptional sound quality.',
    price: 399.99,
    category: 'Electronics',
    stock: 30,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500'
  },
  {
    name: 'Nike Air Max 270',
    description: 'Comfortable running shoes with Air Max cushioning technology.',
    price: 150.00,
    category: 'Clothing',
    stock: 50,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'
  },
  {
    name: 'Levi\'s 501 Jeans',
    description: 'Classic straight-fit jeans. 100% cotton denim.',
    price: 89.99,
    category: 'Clothing',
    stock: 40,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500'
  },
  {
    name: 'Adidas Hoodie',
    description: 'Comfortable cotton hoodie with kangaroo pocket.',
    price: 65.00,
    category: 'Clothing',
    stock: 35,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500'
  },
  {
    name: 'Organic Coffee Beans',
    description: 'Premium arabica coffee beans, medium roast. 1kg pack.',
    price: 24.99,
    category: 'Food',
    stock: 100,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500'
  },
  {
    name: 'Dark Chocolate Bar',
    description: 'Belgian dark chocolate 70% cocoa. 100g bar.',
    price: 8.99,
    category: 'Food',
    stock: 200,
    image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=500'
  },
  {
    name: 'The Great Gatsby',
    description: 'Classic novel by F. Scott Fitzgerald. Paperback edition.',
    price: 12.99,
    category: 'Books',
    stock: 45,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500'
  },
  {
    name: 'Clean Code',
    description: 'A Handbook of Agile Software Craftsmanship by Robert C. Martin.',
    price: 42.99,
    category: 'Books',
    stock: 30,
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500'
  },
  {
    name: 'IKEA Desk Lamp',
    description: 'Modern LED desk lamp with adjustable arm and brightness.',
    price: 29.99,
    category: 'Home',
    stock: 60,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500'
  },
  {
    name: 'Throw Pillow Set',
    description: 'Set of 2 decorative throw pillows. 18x18 inches.',
    price: 34.99,
    category: 'Home',
    stock: 40,
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500'
  },
  {
    name: 'Yoga Mat',
    description: 'Non-slip yoga mat with carrying strap. 6mm thick.',
    price: 35.00,
    category: 'Sports',
    stock: 55,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500'
  },
  {
    name: 'Basketball',
    description: 'Official size basketball. Indoor/outdoor use.',
    price: 29.99,
    category: 'Sports',
    stock: 75,
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=500'
  },
  {
    name: 'Dumbbell Set',
    description: 'Adjustable dumbbell set 5-25 lbs. Space-saving design.',
    price: 149.99,
    category: 'Sports',
    stock: 20,
    image: 'https://images.unsplash.com/photo-1591940742878-13aba4b4d6ce?w=500'
  }
];

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const importData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    await Product.deleteMany();
    console.log('Data Destroyed!');

    // Insert users
    const createdUsers = await User.insertMany(users);
    console.log(`${createdUsers.length} users created!`);

    // Insert products
    const createdProducts = await Product.insertMany(products);
    console.log(`${createdProducts.length} products created!`);

    console.log('\n✅ Data Imported Successfully!');
    console.log('\nSample Login Credentials:');
    console.log('--------------------------------');
    console.log('Admin:');
    console.log('  Email: admin@example.com');
    console.log('  Password: admin123');
    console.log('\nUser:');
    console.log('  Email: john@example.com');
    console.log('  Password: user123');
    console.log('--------------------------------\n');

    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Product.deleteMany();

    console.log('✅ Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

// Run based on command line argument
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
