const express = require('express');
const router = express.Router();
const { products, categories } = require('../data/products');

router.get('/', (req, res) => {
  const featured = products.slice(0, 8);
  const deals = products.filter(p => p.badge === 'Deal' || p.badge === 'Lightning Deal');
  const bestSellers = products.filter(p => p.badge === 'Best Seller');
  res.render('index', { featured, deals, bestSellers, categories, query: '' });
});

router.get('/search', (req, res) => {
  const query = req.query.q || '';
  const category = req.query.category || 'All';
  let results = products;
  if (query) {
    results = results.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    );
  }
  if (category !== 'All') {
    results = results.filter(p => p.category === category);
  }
  res.render('search', { results, query, category, categories });
});

module.exports = router;
