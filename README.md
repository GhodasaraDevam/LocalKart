# LocalKart - Local Grocery Delivery Platform

A full-stack grocery delivery application built with React, Node.js, Express, and PostgreSQL/Prisma.

## Features

## SIH Presentation Pack

- [Architecture Document](ARCHITECTURE.md)
- [Demo Script (5-7 min)](DEMO_SCRIPT.md)
- [Impact Statement & KPI Model](IMPACT.md)

### 🛍️ For Customers (Buyers)
- Browse products by categories
- Search and filter products
- Add items to cart
- Secure checkout process
- Order tracking
- User authentication (email/phone + Google OAuth)

### 🏪 For Sellers
- Create and manage shop
- Add/edit products and categories
- Manage inventory
- Track orders and sales
- Update order status

### 🎨 UI/UX
- Modern, responsive design with Tailwind CSS
- Mobile-friendly interface
- Intuitive navigation
- Real-time updates

## Tech Stack

### Frontend
- **React 19** with Vite
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Axios** for API calls
- **React Context** for state management

### Backend
- **Node.js** with Express
- **Prisma ORM** with PostgreSQL
- **JWT** for authentication
- **Passport.js** for OAuth
- **Nodemailer** for emails

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL database
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd localkart
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the backend directory:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/localkart"
   JWT_SECRET="your-super-secret-jwt-key"
   
   # Email Configuration
   EMAIL_USER="your-email@gmail.com"
   EMAIL_PASS="your-app-password"
   
   # Frontend URL
   FRONTEND_URL="http://localhost:5173"
   
   # Google OAuth (Optional)
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   ```

4. **Database Setup**
   ```bash
   # Generate Prisma client
   npx prisma generate
   
   # Run database migrations
   npx prisma db push
   
   # Seed the database with sample data
   npm run seed
   ```

5. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

6. **Start the Application**
   
   **Backend** (Terminal 1):
   ```bash
   cd backend
   npm run dev
   ```
   Backend will run on `http://localhost:5000`

   **Frontend** (Terminal 2):
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

## Usage

### Sample Login Credentials
After running the seed script, you can use these credentials:

- **Buyer Account:**
  - Email: `buyer@example.com`
  - Password: `password123`

- **Seller Account:**
  - Email: `seller@localkart.com`
  - Password: `password123`

### Customer Flow
1. Visit `http://localhost:5173`
2. Browse categories and products
3. Add items to cart
4. Create account or login
5. Complete checkout

### Seller Flow
1. Login with seller account
2. Access Seller Dashboard
3. Create shop (if first time)
4. Add products and categories
5. Manage orders

## API Endpoints

### Authentication
- `POST /login` - User login
- `POST /signup` - User registration  
- `GET /auth/google` - Google OAuth

### Products & Categories
- `GET /categories` - Get all categories
- `GET /products` - Get all products
- `GET /products/category/:id` - Get products by category
- `GET /products/:id` - Get product details

### Cart & Orders
- `POST /cart/add` - Add item to cart
- `GET /cart` - Get cart items
- `DELETE /cart/:id` - Remove cart item
- `POST /checkout` - Place order

### Seller Routes
- `POST /shop` - Create shop
- `POST /product` - Add product
- `GET /seller/products` - Get seller products
- `GET /seller/orders` - Get seller orders

## Project Structure

```
localkart/
├── backend/
│   ├── controllers/       # Request handlers
│   ├── middlewares/       # Auth & validation
│   ├── prisma/           # Database schema & client
│   ├── routes/           # API routes
│   ├── utils/            # Helper functions
│   ├── server.js         # Express server
│   └── seed.js           # Database seeding
│
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── context/      # React context
│   │   ├── assets/       # Images & static files
│   │   ├── App.jsx       # Main app component
│   │   └── main.jsx      # Entry point
│   ├── public/           # Public assets
│   └── index.html        # HTML template
│
└── README.md
```

## Key Features Implemented

### ✅ Navigation & Routing
- Fixed navbar with proper Link components
- Working routes for all pages
- Back navigation on product details

### ✅ Database Integration
- All components now connect to real backend APIs
- Products, categories, and cart data from database
- Sample data seeded for testing

### ✅ User Authentication
- Login/signup with email or phone
- Google OAuth integration
- JWT token management
- Protected routes for cart and seller features

### ✅ Shopping Experience
- Product browsing with categories
- Detailed product pages
- Add to cart functionality  
- Cart management with quantity updates
- Checkout process

### ✅ UI/UX Improvements
- Modern, clean design
- Responsive layout
- Loading states
- Error handling
- Consistent styling

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Verify PostgreSQL is running
   - Check DATABASE_URL in .env file
   - Ensure database exists

2. **Prisma Client Error**
   - Run `npx prisma generate`
   - Check if migrations are applied

3. **Frontend API Errors**
   - Ensure backend is running on port 5000
   - Check CORS configuration
   - Verify API endpoint URLs

4. **Authentication Issues**
   - Check JWT_SECRET in .env
   - Clear browser localStorage
   - Verify token expiration

### Development Tips

- Use `npx prisma studio` to view/edit database
- Check browser console for frontend errors
- Monitor backend logs for API issues
- Use React DevTools for component debugging

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

---

**Happy Shopping with LocalKart! 🛒**
Hitarth IS SO COOOL and sexy & intellegent