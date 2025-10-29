A full-stack shopping cart web app built using MongoDB, Express, React, and Node.js.
It uses a mock user system, real-time cart persistence, and data from the FakeStore API.
Responsive, clean UI — built for learning and showcasing full-stack skills.

🚀 Features
🖥️ Frontend (React)

Fetches products from FakeStore API

Add / remove / update cart items instantly

Checkout form with order summary

Responsive modern UI using CSS

Toast notifications via react-toastify

⚙️ Backend (Node.js + Express)

RESTful APIs for products, cart, and orders

MongoDB persistence using Mongoose

Mock authentication (req.user = demo user)

Robust error handling and schema validation

Supports checkout (moves cart → order)

💾 Database (MongoDB)

Collections:

carts — stores user carts and total

orders — stores completed orders

Schema validation ensures clean, consistent data

🧩 Tech Stack
Layer	Tech
Frontend	React, Axios, React Router, React Toastify
Backend	Node.js, Express.js, Axios
Database	MongoDB (via Mongoose)
Styling	CSS3 (custom responsive design)
API	FakeStore API
📂 Project Structure
cart-app/
│
├── backend/
│   ├── server.js
│   ├── .env
│   ├── package.json
│   └── (node_modules/)
│
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── api.js
│   │   ├── components/
│   │   │   ├── ProductList.jsx
│   │   │   ├── Cart.jsx
│   │   │   └── Checkout.jsx
│   ├── public/
│   ├── package.json
│   └── (node_modules/)
│
└── README.md

⚡ Setup Instructions
1️⃣ Clone the repo
git clone https://github.com/Pheonix-Alpha/vibe-commerce-cart.git
cd vibe-commerce-cart

2️⃣ Setup Backend
cd backend
npm install


Create a .env file in the backend/ directory:

PORT=5000
MONGO_URI=mongodb+srv://<your-connection-string>


Run backend server:

node server.js


You should see:

✅ MongoDB connected
✅ Server running on http://localhost:5000

3️⃣ Setup Frontend
cd ../frontend
npm install
npm start


Frontend runs on:
👉 http://localhost:3000

Backend runs on:
👉 http://localhost:5000

🌐 API Endpoints Summary
Endpoint	Method	Description
/api/products	GET	Fetch all products
/api/cart	GET	Get current user cart
/api/cart	POST	Add/update item in cart
/api/cart/:id	DELETE	Remove item from cart
/api/checkout	POST	Checkout and create order
/api/orders	GET	Get all user orders
🧠 Learning Goals

This project demonstrates:

Connecting React frontend with Express backend

Handling async API calls and state updates

CRUD operations with MongoDB using Mongoose

RESTful API design

Responsive UI and state management

📸 Screenshots

<h2 align="center">📸 Screenshots</h2>

<p align="center">
  <img src="/frontend/public/home.png" alt="Home Page" width="300" style="margin: 10px;"/>
  <img src="/frontend/public/cart.png" alt="Cart Page" width="300" style="margin: 10px;"/>
  <img src="/frontend/public/checkout.png" alt="Checkout Page" width="300" style="margin: 10px;"/>
  <img src="/frontend/public/recipt.png" alt="receipt Page" width="300" style="margin: 10px;"/>
  <img src="/frontend/public/entry.png" alt="receipt Page" width="300" style="margin: 10px;"/>
  <img src="/frontend/public/document.png" alt="receipt Page" width="300" style="margin: 10px;"/>
</p>

	
	



🧾 Future Improvements

🔐 Add real authentication (JWT)

🧍 Multi-user carts

💳 Integrate payment gateway (Stripe)

🌈 Add product filters and sorting

🖼️ Product details page

👨‍💻 Author

