Vibe Commerce — Mock E-Commerce Cart

A full-stack shopping cart web app built for the Vibe Commerce screening assignment.
It simulates basic e-commerce flows — product listing, add/remove cart items, total calculation, and mock checkout.
No real payments or user authentication involved.

🚀 Tech Stack

Frontend: React (Vite / CRA)
Backend: Node.js + Express
Database: In-memory (Mock)
API Type: REST
Data Source: Fake Store API

📦 Features
🧠 Backend (Node + Express)

GET /api/products → fetch 5–10 products from Fake Store API

GET /api/cart → return current cart items + total

POST /api/cart → add or update { productId, qty }

DELETE /api/cart/:id → remove product from cart

POST /api/checkout → mock checkout (returns total + timestamp)

💻 Frontend (React)

Product Grid: displays all products with name, image, price, and add-to-cart buttons

Cart Page: shows cart items, quantities, total, and remove/update options

Checkout Page: collects user name & email, displays mock receipt

Responsive UI: navbar changes based on route; mobile-friendly layout

Toasts: interactive success/error messages (via react-toastify)

🧩 Folder Structure
vibe-commerce-cart/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── (optional models/, routes/)
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductList.jsx
│   │   │   ├── Cart.jsx
│   │   │   └── Checkout.jsx
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
└── README.md

⚙️ Setup Instructions
1️⃣ Clone Repo
git clone https://github.com/<your-username>/vibe-commerce-cart.git
cd vibe-commerce-cart

2️⃣ Backend Setup
cd backend
npm install
npm start


Backend runs on: http://localhost:5000

3️⃣ Frontend Setup
cd ../frontend
npm install
npm start


Frontend runs on: http://localhost:3000

🧠 How It Works

The frontend calls /api/products to fetch products from Fake Store API.

The user can add, remove, or update product quantities.

The backend maintains a mock in-memory cart.

On checkout, it returns a simple receipt (total amount + timestamp).