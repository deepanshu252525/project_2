const express = require('express');
const session = require('express-session');
const methodOverride = require('method-override');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(session({
  secret: 'ecommerce-secret-key',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }
}));

// Initialize cart in session
app.use((req, res, next) => {
  if (!req.session.cart) req.session.cart = [];
  if (!req.session.wishlist) req.session.wishlist = [];
  res.locals.cartCount = req.session.cart.reduce((sum, i) => sum + i.qty, 0);
  res.locals.wishlistCount = req.session.wishlist.length;
  next();
});

// Routes
app.use('/', require('./routes/index'));
app.use('/products', require('./routes/products'));
app.use('/cart', require('./routes/cart'));
app.use('/checkout', require('./routes/checkout'));

app.listen(PORT, () => {
  console.log(`🛒 E-Commerce Store running at http://localhost:${PORT}`);
});
