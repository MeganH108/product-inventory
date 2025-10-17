
const express = require('express');
const path = require('path');
const app = express();
const productRoutes = require('./routes/productRoutes');
const fs = require('fs');

app.use(express.json()); 
app.use('/api/products', productRoutes);

app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.get('/products', (req, res) => {
  const data = fs.readFileSync('./data/products.json');
  const products = JSON.parse(data);
  res.render('products', { products });
  });

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



