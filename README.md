# FoodWeb - Online Food Delivery System

A fully functional web application covering both user and admin functionalities for food delivery.

## Features
- **User Side:** Authentication, Browse Restaurants/Menus, Add to Cart (Local Storage), Dummy Online Payment / COD, Order History.
- **Admin Side:** Dashboard Analytics, Manage Restaurants (CRUD), Manage Foods (CRUD, Image Upload via Multer), Manage Orders (Update status to Preparing/Delivered).
- **Tech Stack:** Node.js, Express, MongoDB, EJS, CSS.

## Requirements
- Node.js installed
- MongoDB installed and running locally on default port (27017)

## Setup Instructions
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start your local MongoDB server if it isn't running already.
   - For macOS (Homebrew): `brew services start mongodb-community`
   - Or run mongod manually.
3. Seed the sample data (optional but recommended):
   ```bash
   node seed.js
   ```
   **Credentials provided by seed data:**
   - Admin: `admin@foodweb.com` / `admin123`
   - User: `user@foodweb.com` / `user123`
4. Start the server:
   ```bash
   node server.js
   ```
   Or for development (auto-restart):
   ```bash
   npm run dev
   ```
5. Open browser at: `http://localhost:3000`

## Configuration
The `.env` file is included with default configuration for local testing:
- PORT=3000
- MONGODB_URI=mongodb://127.0.0.1:27017/food_delivery
- JWT_SECRET=supersecretfooddeliverykey
- SESSION_SECRET=supersecretsessionkey
