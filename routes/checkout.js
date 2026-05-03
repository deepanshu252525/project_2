const express = require('express');
const router = express.Router();
const { products } = require('../data/products');

router.get('/', (req, res) => {
  if (!req.session.cart || req.session.cart.length === 0) return res.redirect('/cart');
  const cartItems = req.session.cart.map(item => {
    const product = products.find(p => p.id === item.id);
    return { ...product, qty: item.qty };
  });
  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal > 35 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;
  res.render('checkout', { cartItems, subtotal, shipping, tax, total });
});

router.post('/place-order', (req, res) => {
  const orderNum = 'AMZ-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  req.session.cart = [];
  req.session.lastOrder = orderNum;
  res.redirect('/checkout/success');
});

router.get('/success', (req, res) => {
  const orderNum = req.session.lastOrder || 'AMZ-UNKNOWN';
  res.render('order-success', { orderNum });
});

module.exports = router;
