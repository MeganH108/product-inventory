const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/products.json');

function addProduct(req, res) {
  const { id, name, category, price, quantity } = req.body;

  if (!name || !category || !price || !quantity) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  const newProduct = {
    id: id || Date.now().toString(),
    name,
    category,
    price: parseFloat(price),
    quantity: parseInt(quantity)
  };

  fs.readFile(dataPath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading products.json:', err);
      return res.status(500).json({ message: 'Error reading product file' });
    }

    
    let products = [];
    try {
      products = data ? JSON.parse(data) : [];
    } catch (parseErr) {
      console.error('Error parsing JSON file:', parseErr);
    }

    products.push(newProduct);


    fs.writeFile(dataPath, JSON.stringify(products, null, 2), (writeErr) => {
      if (writeErr) {
        console.error('Error writing to products.json:', writeErr);
        return res.status(500).json({ message: 'Failed to save product' });
      }

      console.log('✓Product added successfully!');
      res.status(201).json({ message: 'Product added', product: newProduct });
    });
  });
}


function updateProduct(req, res) {
  const { id } = req.params;
  const { name, category, price, quantity } = req.body;
  const product = products.find(p => p.id === id);

  if (!product) return res.status(404).json({ message: 'Product not found' });

  if (name) product.name = name;
  if (category) product.category = category;
  if (price) product.price = price;
  if (quantity) product.quantity = quantity;

  res.json({ message: 'Product updated', product });
}

function binarySearch(inventory, target, key) {
  let left = 0, right = inventory.length - 1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (inventory[mid][key].toLowerCase() === target.toLowerCase()) return inventory[mid];
    if (inventory[mid][key].toLowerCase() < target.toLowerCase()) left = mid + 1;
    else right = mid - 1;
  }
  return null;
}

function searchProduct(req, res) {
  const { name, category } = req.query;
  let result = [];

  if (name) {
    const sortedByName = [...products].sort((a, b) => a.name.localeCompare(b.name));
    const found = binarySearch(sortedByName, name, 'name');
    if (found) result.push(found);
  }

  if (category) {
    const sortedByCategory = [...products].sort((a, b) => a.category.localeCompare(b.category));
    const found = binarySearch(sortedByCategory, category, 'category');
    if (found) result.push(found);
  }

  res.json(result.length ? result : { message: 'No product found' });
}

function quickSort(inventory, key) {
  if (inventory.length <= 1) return inventory;
  const pivot = inventory[inventory.length - 1];
  const left = inventory.filter(item => item[key] < pivot[key]);
  const right = inventory.filter(item => item[key] > pivot[key]);
  return [...quickSort(left, key), pivot, ...quickSort(right, key)];
}

function sortProducts(req, res) {
  const { key } = req.query;
  const validKeys = ['name', 'price', 'category'];

  if (!validKeys.includes(key)) {
    return res.status(400).json({ message: 'Invalid sort key' });
  }

  const sorted = quickSort([...products], key);
  res.json(sorted);
}

function filterProductById(req, res) {
  const { id } = req.params;
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
}

module.exports = {
  addProduct,
  updateProduct,
  searchProduct,
  sortProducts,
  filterProductById
};
