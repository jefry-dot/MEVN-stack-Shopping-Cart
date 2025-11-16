# MEVN Stack Shopping Cart

Full-stack shopping cart application built with MongoDB, Express.js, Vue.js, and Node.js.

## Features

### User Features
- User authentication (Register/Login)
- Browse products with filtering and search
- Product details view
- Shopping cart management
- Checkout process
- Order history
- User profile management

### Product Features
- Product categories
- Product search
- Stock management
- Product images
- Pricing and tax calculation

### Order Features
- Order creation
- Order tracking
- Payment status
- Shipping address management
- Order history

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **Vue.js 3** - Frontend framework
- **Vue Router** - Routing
- **Pinia** - State management
- **Axios** - HTTP client
- **Bootstrap 5** - UI framework
- **Vite** - Build tool

## Project Structure

```
MEVN-stack-Shopping-Cart/
├── server/                 # Backend
│   ├── config/            # Database config
│   ├── models/            # Mongoose models
│   ├── controllers/       # Route controllers
│   ├── routes/            # API routes
│   ├── middleware/        # Auth middleware
│   ├── server.js          # Entry point
│   └── package.json
│
├── client/                # Frontend
│   ├── src/
│   │   ├── components/   # Vue components
│   │   ├── views/        # Page views
│   │   ├── store/        # Pinia stores
│   │   ├── router/       # Vue Router
│   │   ├── services/     # API services
│   │   ├── App.vue       # Root component
│   │   └── main.js       # Entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
# Create .env file (already created, but you can modify)
# Update the following values:
PORT=5000
MONGO_URI=mongodb://localhost:27017/mevn-shopping-cart
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

4. Start MongoDB:
```bash
# Make sure MongoDB is running on your system
mongod
```

5. Seed the database with sample data:
```bash
# Add sample users and products
npm run seed

# To remove all data
npm run seed:destroy
```

This will create:
- 2 users (1 admin, 1 regular user)
- 15 sample products

**Login Credentials:**
- Admin: admin@example.com / admin123
- User: john@example.com / user123

6. Start the server:
```bash
# Development mode with auto-restart
npm run dev

# OR Production mode
npm start
```

Server will run on http://localhost:5000

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Client will run on http://localhost:3000

### Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Documentation: http://localhost:5000 (shows welcome message)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/profile` - Update user profile (Protected)

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Orders
- `POST /api/orders` - Create new order (Protected)
- `GET /api/orders/myorders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get order by ID (Protected)
- `PUT /api/orders/:id/pay` - Update order to paid (Protected)
- `GET /api/orders` - Get all orders (Admin only)
- `PUT /api/orders/:id/status` - Update order status (Admin only)

## Usage

### Creating Admin User
To create an admin user, you need to manually update the user's role in MongoDB:

```javascript
// In MongoDB shell or Compass
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

### Adding Sample Products
You can add products through the API using admin credentials or directly in MongoDB:

```javascript
// Example product
{
  "name": "Laptop",
  "description": "High-performance laptop",
  "price": 999.99,
  "category": "Electronics",
  "stock": 10,
  "image": "https://via.placeholder.com/300"
}
```

## Development

### Running Tests
```bash
# Backend tests (when implemented)
cd server
npm test

# Frontend tests (when implemented)
cd client
npm test
```

### Building for Production

Backend:
```bash
cd server
npm start
```

Frontend:
```bash
cd client
npm run build
```

## Contributing
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License
MIT License

## Contact
For questions or support, please open an issue in the repository.

## Acknowledgments
- MongoDB documentation
- Express.js documentation
- Vue.js documentation
- Bootstrap documentation
