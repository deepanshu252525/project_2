# ShopNow — Amazon-Clone E-Commerce App (Node.js + Express + EJS)

## 🚀 Quick Start

```bash
cd ecommerce-app
npm install
node app.js
```

Then open: **http://localhost:3000**

---

## 📁 Project Structure

```
ecommerce-app/
├── app.js                  ← Express server entry point
├── data/
│   └── products.js         ← Product data array (12 products)
├── routes/
│   ├── index.js            ← Home + Search routes
│   ├── products.js         ← Product listing + detail routes
│   ├── cart.js             ← Cart CRUD + Wishlist routes
│   └── checkout.js         ← Checkout + Order success routes
├── views/
│   ├── partials/
│   │   ├── header.ejs      ← Navbar, topbar, category nav
│   │   ├── footer.ejs      ← Footer with payment icons
│   │   └── product-card.ejs← Reusable product card component
│   ├── index.ejs           ← Homepage with hero, featured, deals
│   ├── products.ejs        ← Product listing with filters
│   ├── product-detail.ejs  ← Single product page
│   ├── cart.ejs            ← Shopping cart
│   ├── checkout.ejs        ← Checkout form
│   ├── order-success.ejs   ← Order confirmation
│   └── search.ejs          ← Search results
└── public/
    ├── css/style.css       ← Full custom CSS (Amazon-inspired)
    └── js/main.js          ← Client-side interactions
```

---

## 🔑 EJS Loop Examples Used in This Project

### 1. Loop through products array:
```ejs
<% products.forEach(product => { %>
  <%- include('./partials/product-card', {product}) %>
<% }) %>
```

### 2. Loop to generate star ratings:
```ejs
<% for(let i = 1; i <= 5; i++) { %>
  <i class="fas fa-star" style="color:<%= i <= product.rating ? '#f90' : '#ddd' %>"></i>
<% } %>
```

### 3. Loop for dropdown options:
```ejs
<% for(let i = 1; i <= Math.min(product.stock, 10); i++) { %>
  <option value="<%= i %>"><%= i %></option>
<% } %>
```

### 4. Loop for category nav links:
```ejs
<% ['Electronics','Clothing','Kitchen'].forEach(cat => { %>
  <option value="<%= cat %>"><%= cat %></option>
<% }) %>
```

### 5. Loop for cart items with total:
```ejs
<% cartItems.forEach(item => { %>
  <div class="cart-item">
    <img src="<%= item.image %>">
    <p><%= item.name %></p>
    <p>$<%= (item.price * item.qty).toFixed(2) %></p>
  </div>
<% }) %>
```

---

## ✨ Features

- **Homepage** – Hero banner, category grid, featured/deal/best-seller sections
- **Product Listing** – Filter by category, sort by price/rating, product grid
- **Product Detail** – Image gallery, ratings, add-to-cart, wishlist, related products
- **Search** – Search by name/category with live results
- **Cart** – Add/remove/update quantities, subtotal + tax + shipping calculation
- **Wishlist** – Toggle save/unsave per product (session-based)
- **Checkout** – Multi-step form with address, delivery, and payment
- **Order Success** – Order confirmation with tracking steps

## 📦 Dependencies

- `express` — Web framework
- `ejs` — Template engine
- `express-session` — Session for cart/wishlist state
- `method-override` — Supports PUT/DELETE in forms
