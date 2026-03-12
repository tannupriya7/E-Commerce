# Full Stack E-Commerce Store

This is a simplified MERN stack online store application.

## Tech Stack
- Frontend: React.js (Vite)
- Backend: Node.js, Express.js
- Database: MongoDB
- Authentication: JWT

## Features
- Product listings
- Product details
- User Authentication (Login, Signup)
- Shopping Cart functionality (fetch, add, remove from cart)
- Simulated Checkout process
- Modern, responsive, glassmorphism UI

## Installation & Running Locally

### Backend Setup
1. Open a terminal and navigate to the `backend` directory.
2. Run `npm install` to install dependencies.
3. Make sure MongoDB is running locally on port 27017, or modify `MONGO_URI` in `backend/.env`.
4. Run `node seed.js` to populate the database with dummy products.
5. Start the server with `node server.js` or `npm start`. The server runs on `http://localhost:5000`.

### Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory.
2. Run `npm install` to install frontend dependencies.
3. Start the Vite development server with `npm run dev`.
4. Open your browser and navigate to the URL provided by Vite (usually `http://localhost:5173`).

### Usage Flow
- You can browse the products directly from the home page.
- Click on a product to view its details.
- To add to the cart or checkout, you need to sign up for an account.
- Sign up and log in, then add items to your cart.
- Go to the cart page to view the total summary and complete the "checkout" (simulation).
