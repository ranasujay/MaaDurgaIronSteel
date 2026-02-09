# 🏗️ Maa Durga Iron & Steel - Complete E-Commerce Platform

A production-ready full-stack website for construction materials retail business built with MERN stack.

## 🚀 Tech Stack

**Frontend:**
- React 18 + Vite
- Tailwind CSS (Dark theme)
- Axios
- React Router v6
- React Hot Toast
- React Icons

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Multer (Image uploads)
- bcryptjs (Password hashing)

## 📁 Project Structure

```
MaaDurgaIronSteel/
├── backend/                    # Express API server
│   ├── config/db.js           # MongoDB connection
│   ├── controllers/           # Business logic
│   ├── middleware/            # Auth, error handling, upload
│   ├── models/                # Mongoose schemas
│   ├── routes/                # API routes
│   ├── uploads/               # Product images
│   ├── utils/seed.js          # Database seeder
│   ├── .env                   # Environment variables
│   └── server.js              # Entry point
│
└── frontend/                   # React + Vite app
    ├── src/
    │   ├── components/        # Reusable components
    │   ├── context/           # Auth context
    │   ├── pages/             # Route pages
    │   ├── services/api.js    # Axios instance
    │   └── App.jsx            # Main app + routes
    └── vite.config.js         # Dev proxy config
```

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### Backend Setup

1. **Navigate to backend folder:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment variables:**
Edit `.env` file:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/maadurga_iron_steel
JWT_SECRET=your_secret_key_change_in_production
JWT_EXPIRE=7d
ADMIN_EMAIL=admin@maadurga.com
ADMIN_PASSWORD=Admin@123
```

4. **Seed database (creates admin user + sample data):**
```bash
npm run seed
```

5. **Start development server:**
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend folder:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 🔐 Default Admin Credentials

- **Email:** `admin@maadurga.com`
- **Password:** `Admin@123`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current user (JWT)

### Products
- `GET /api/products` - List all products (supports `?category=&search=`)
- `GET /api/products/:id` - Get single product
- `GET /api/products/stats` - Dashboard statistics (Admin)
- `POST /api/products` - Create product (Admin, multipart)
- `PUT /api/products/:id` - Update product (Admin, multipart)
- `DELETE /api/products/:id` - Delete product (Admin)

### Categories
- `GET /api/categories` - List all categories
- `POST /api/categories` - Create category (Admin)
- `PUT /api/categories/:id` - Update category (Admin)
- `DELETE /api/categories/:id` - Delete category (Admin)

### Settings
- `GET /api/settings` - Get contact settings
- `PUT /api/settings` - Update contact settings (Admin)

## 🎨 Features

### User Side
✅ Modern dark theme UI  
✅ Responsive design (mobile-first)  
✅ Hero section with CTA  
✅ Product listing with filters  
✅ Category-based filtering  
✅ Product search  
✅ Detailed product pages  
✅ Stock status badges (improved visibility)  
✅ WhatsApp quick enquiry  
✅ Dynamic contact page  
✅ Business hours display  

### Admin Panel
✅ Secure JWT authentication  
✅ Dashboard with stats  
✅ Product CRUD operations  
✅ Category management  
✅ **Contact Settings Management (NEW)**  
✅ Image upload for products  
✅ Toggle product stock status  
✅ Active navigation highlighting (Fixed)  
✅ Back buttons on all pages (Added)  
✅ Responsive tables/cards  

## 🆕 Recent Updates

### 1. **Stock Badge Visibility** ✅
- Changed from transparent badges to solid dark backgrounds
- Better contrast on light product images
- `bg-green-600/90` and `bg-red-600/90` with backdrop blur

### 2. **Active Navigation Highlighting** ✅
- Added `useLocation()` hook to detect current page
- Dashboard and all admin pages now highlight correctly
- Works on both desktop and mobile views

### 3. **Back Buttons** ✅
Added navigation buttons to:
- Dashboard → Home
- Manage Products → Dashboard
- Categories → Dashboard
- Contact Settings → Dashboard
- Product Form → Previous page
- Product Detail → Products page

### 4. **Dynamic Contact Settings** ✅
Admins can now manage:
- Primary & Secondary phone numbers
- WhatsApp number
- Email address
- Business address
- Working hours

Changes reflect immediately on:
- Contact page
- Footer
- Product detail WhatsApp links

**Admin Path:** Dashboard → Contact Settings → Edit & Save

## 🏗️ Database Models

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'admin'
}
```

### Product
```javascript
{
  name: String,
  category: String,
  description: String,
  rate: Number,
  unit: enum ['kg', 'piece', 'ft', 'meter', 'bundle', 'ton'],
  image: String,
  stockStatus: enum ['in_stock', 'out_of_stock'],
  lastUpdated: Date,
  createdAt: Date
}
```

### Category
```javascript
{
  name: String (unique),
  description: String
}
```

### Settings (NEW)
```javascript
{
  phone1: String,
  phone2: String,
  whatsapp: String,
  email: String,
  address: String,
  workingHours: String
}
```

## 🔧 Development

### Backend Scripts
```bash
npm start          # Production mode
npm run dev        # Development with nodemon
npm run seed       # Seed database
```

### Frontend Scripts
```bash
npm run dev        # Development server
npm run build      # Production build
npm run preview    # Preview production build
```

## 🚢 Deployment

### Backend (Node.js)
- Deploy to: Render, Railway, Heroku, AWS EC2
- Set environment variables
- Configure MongoDB Atlas URI
- Enable CORS for frontend domain

### Frontend (React)
- Deploy to: Vercel, Netlify, AWS S3+CloudFront
- Update API base URL in production
- Run `npm run build`

### Environment Variables for Production
```env
# Backend
MONGO_URI=<your-mongodb-atlas-uri>
JWT_SECRET=<strong-random-secret>
NODE_ENV=production

# Frontend (Vite)
VITE_API_URL=https://your-backend-domain.com
```

## 🎯 Key Architecture Decisions

1. **Vite Proxy** - Handles `/api` and `/uploads` routing during dev
2. **JWT in localStorage** - Axios interceptor attaches token automatically  
3. **Protected Routes** - `ProtectedRoute` component guards admin pages  
4. **Context API** - Global auth state management  
5. **Multer** - Handles multipart form data for image uploads  
6. **Pre-save Hooks** - Auto-update `lastUpdated` timestamp  
7. **Dynamic Settings** - Single document model for contact info

## 📝 Sample Products Included

The seed script creates:
- TMT Iron Rods (8mm, 12mm, 16mm)
- MS Flat Patti
- MS Shutter Plates
- GI & MS Pipes
- GP Sheets
- Hardware items

## 🔒 Security Features

- Password hashing with bcryptjs (12 salt rounds)
- JWT token authentication
- Protected admin routes
- Input validation
- File type restrictions on uploads
- Error handling middleware

## 🐛 Troubleshooting

**Frontend won't start:**
- Check if port 5173 is available
- Run `npm install` again

**Backend errors:**
- Ensure MongoDB is running
- Check MONGO_URI in .env
- Run seed script if database is empty

**Images not showing:**
- Check `backend/uploads` folder exists
- Verify multer middleware is working
- Check file permissions

## 📄 License

MIT License - Free to use for personal and commercial projects.

## 👨‍💻 Developer

Built with ❤️ for small construction material businesses.

---

**Need help?** Check the code comments or open an issue.
