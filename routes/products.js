const express = require('express');
const router = express.Router();
const { products, categories } = require('../data/products');

router.get('/', (req, res) => {
  const category = req.query.category || 'All';
  const sort = req.query.sort || 'default';
  let filtered = category === 'All' ? [...products] : products.filter(p => p.category === category);
  if (sort === 'price-low') filtered.sort((a, b) => a.price - b.price);
  else if (sort === 'price-high') filtered.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
  res.render('products', { products: filtered, categories, category, sort });
});

router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.redirect('/products');
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const inWishlist = req.session.wishlist.includes(product.id);
  res.render('product-detail', { product, related, inWishlist });
});

module.exports = router;
