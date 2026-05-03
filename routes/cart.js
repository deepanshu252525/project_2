const express = require('express');
const router = express.Router();
const { products } = require('../data/products');

router.get('/', (req, res) => {
  const cartItems = req.session.cart.map(item => {
    const product = products.find(p => p.id === item.id);
    return { ...product, qty: item.qty };
  });
  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal > 35 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;
  res.render('cart', { cartItems, subtotal, shipping, tax, total });
});

router.post('/add', (req, res) => {
  const id = parseInt(req.body.productId);
  const qty = parseInt(req.body.qty) || 1;
  const existing = req.session.cart.find(i => i.id === id);
  if (existing) existing.qty += qty;
  else req.session.cart.push({ id, qty });
  res.redirect(req.body.redirect || '/cart');
});

router.post('/update', (req, res) => {
  const id = parseInt(req.body.productId);
  const qty = parseInt(req.body.qty);
  if (qty <= 0) req.session.cart = req.session.cart.filter(i => i.id !== id);
  else {
    const item = req.session.cart.find(i => i.id === id);
    if (item) item.qty = qty;
  }
  res.redirect('/cart');
});

router.post('/remove', (req, res) => {
  const id = parseInt(req.body.productId);
  req.session.cart = req.session.cart.filter(i => i.id !== id);
  res.redirect('/cart');
});

router.post('/wishlist/toggle', (req, res) => {
  const id = parseInt(req.body.productId);
  const idx = req.session.wishlist.indexOf(id);
  if (idx > -1) req.session.wishlist.splice(idx, 1);
  else req.session.wishlist.push(id);
  res.redirect(req.body.redirect || `/products/${id}`);
});

module.exports = router;
