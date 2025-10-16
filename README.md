# Node.js MongoDB Backend (Modular Architecture)

A production-ready, modular backend application built with **Express**, **MongoDB**, **TypeScript**, and **Swagger**.

## 🏗️ Architecture

This project follows a **modular architecture** pattern where each feature is organized as a self-contained module with its own:

- **Interface**: Type definitions
- **Model**: MongoDB schema
- **Repository**: Database operations
- **Service**: Business logic
- **Controller**: Request handling
- **Routes**: API endpoints
- **Validation**: Input validation rules

```
src/
├── config/              # Configuration files
│   ├── env.config.ts    # Environment variables
│   ├── database.config.ts # MongoDB connection
│   └── swagger.config.ts  # Swagger documentation
├── modules/             # Feature modules
│   └── users/           # Example: Users module
│       ├── user.interface.ts
│       ├── user.model.ts
│       ├── user.repository.ts
│       ├── user.service.ts
│       ├── user.controller.ts
│       ├── user.routes.ts
│       └── user.validation.ts
├── shared/              # Shared utilities
│   ├── interfaces/      # Common interfaces
│   ├── middleware/      # Global middleware
│   └── utils/           # Utility functions
├── app.ts               # Express app setup
└── server.ts            # Server entry point
```

## ✨ Features

- ✅ **Modular Architecture**: Easy to scale and maintain
- ✅ **TypeScript**: Type-safe code
- ✅ **MongoDB + Mongoose**: NoSQL database with ODM
- ✅ **Express**: Fast, minimalist web framework
- ✅ **Swagger**: Auto-generated API documentation
- ✅ **Validation**: Request validation with express-validator
- ✅ **Error Handling**: Centralized error handling
- ✅ **Security**: Helmet, CORS protection
- ✅ **Logging**: Morgan HTTP request logger
- ✅ **Compression**: Response compression
- ✅ **Environment Variables**: dotenv configuration
- ✅ **Code Quality**: ESLint + Prettier
- ✅ **Hot Reload**: Nodemon for development

## 🚀 Getting Started

### Prerequisites

- Node.js >= 16.x
- MongoDB >= 5.x
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd nodejs-mongodb
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` file with your configuration:
```env
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/nodejs-mongodb
API_PREFIX=/api/v1
CORS_ORIGIN=http://localhost:3000
```

4. **Start MongoDB**
```bash
# If using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Or start your local MongoDB service
mongod
```

5. **Run the application**

Development mode (with hot reload):
```bash
npm run dev
```

Production mode:
```bash
npm run build
npm start
```

## 📚 API Documentation

Once the server is running, access the Swagger documentation at:

```
http://localhost:3000/api-docs
```

## 🔌 API Endpoints

### Health Check
- `GET /health` - Check server status

### Users Module
- `POST /api/v1/users` - Create a new user
- `GET /api/v1/users` - Get all users (with pagination)
- `GET /api/v1/users/:id` - Get user by ID
- `PUT /api/v1/users/:id` - Update user
- `DELETE /api/v1/users/:id` - Delete user

### Example Request

**Create User:**
```bash
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30
  }'
```

**Get All Users:**
```bash
curl http://localhost:3000/api/v1/users?page=1&limit=10
```

## 🧩 Adding a New Module

To add a new feature module (e.g., `products`):

1. **Create module directory**
```bash
mkdir -p src/modules/products
```

2. **Create module files**
```
src/modules/products/
├── product.interface.ts    # Type definitions
├── product.model.ts         # Mongoose schema
├── product.repository.ts    # Database operations
├── product.service.ts       # Business logic
├── product.controller.ts    # Request handlers
├── product.routes.ts        # API routes
└── product.validation.ts    # Validation rules
```

3. **Register routes in `src/app.ts`**
```typescript
import productRoutes from './modules/products/product.routes';

// Add in initializeRoutes()
this.app.use(`${config.api.prefix}/products`, productRoutes);
```

## 🛠️ Scripts

```bash
npm run dev      # Start development server with hot reload
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
npm run format   # Format code with Prettier
```

## 📦 Tech Stack

### Core
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **TypeScript** - Type safety

### Documentation
- **Swagger UI Express** - API documentation UI
- **Swagger JSDoc** - Generate Swagger from JSDoc

### Validation & Security
- **express-validator** - Request validation
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing

### Development
- **Nodemon** - Hot reload
- **ts-node** - TypeScript execution
- **ESLint** - Code linting
- **Prettier** - Code formatting

### Utilities
- **dotenv** - Environment variables
- **Morgan** - HTTP logger
- **Compression** - Response compression

## 🏛️ Project Structure Explained

### Config Layer
- Centralized configuration management
- Database connection handling
- Swagger documentation setup

### Module Layer
- Self-contained feature modules
- Each module follows the same structure
- Easy to add, remove, or modify features

### Shared Layer
- Reusable utilities and middleware
- Common interfaces and types
- Error handling and response formatting

## 🔐 Error Handling

The application includes comprehensive error handling:

- **Validation Errors**: 400 Bad Request
- **Not Found**: 404 Not Found
- **Duplicate Key**: 409 Conflict
- **Server Errors**: 500 Internal Server Error

All errors return a consistent JSON format:
```json
{
  "success": false,
  "message": "Error message",
  "errors": []
}
```

## 📝 Response Format

All successful responses follow this format:

**Single Resource:**
```json
{
  "success": true,
  "message": "Success message",
  "data": { ... }
}
```

**Paginated Resources:**
```json
{
  "success": true,
  "message": "Success message",
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

## 🧪 Best Practices

- ✅ Separation of concerns (Repository, Service, Controller)
- ✅ Type safety with TypeScript
- ✅ Input validation on all endpoints
- ✅ Consistent error handling
- ✅ Standardized response format
- ✅ Comprehensive API documentation
- ✅ Environment-based configuration
- ✅ Graceful shutdown handling

## 📄 License

ISC

## 👥 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📧 Support

For support, email support@example.com or open an issue in the repository.
