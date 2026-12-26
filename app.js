const express = require('express');
const fs = require("fs");
const path = require("path");
const app = express();
app.use(express.json());

const PORT = 3030;
// JSON file storage
const filePath = path.join(__dirname, "products.json");

// Read all products from file
function readProducts() {
    const data = fs.readFileSync(filePath, "utf8");
    return JSON.parse(data);
}

// Save all products to file
function saveProducts(products) {
    fs.writeFileSync(
        filePath,
        JSON.stringify(products, null, 2)
    );
}

// Define product storage (in-memory).
const products = [
  {
    id: 1,
    Name: 'HP Laptop',
    Price: 850000,
    Packaging: 'Laptop Box',
    Quality: 'Premium',
    Design: 'Slim Design',
    Size: '15.6 inches',
    Colour: 'Silver',
    Durability: 'Long-lasting',
    Functionality: 'Computing',
    Safety: 'Overheat Protection'
  },
  {
    id: 2,
    Name: 'Nike Sneakers',
    Price: 85000,
    Packaging: 'Shoe Box',
    Quality: 'High Quality',
    Design: 'Sporty Design',
    Size: 'Size 42',
    Colour: 'White',
    Durability: 'Strong',
    Functionality: 'Walking and Sports',
    Safety: 'Non-slip Sole'
  }

];
let nextId = 3;





// Create a product.
app.post('/api/products', (req, res) => {
  const {
    Name,
    Price,
    Packaging,
    Quality,
    Design,
    Size,
    Colour,
    Durability,
    Functionality,
    Safety
  } = req.body;

  if (!Name || Price === undefined) {
    return res.status(400).json({ error: 'Name and price are required' });
  }

  const product = {
    id: nextId++,
    Name,
    Price,
    Packaging,
    Quality,
    Design,
    Size,
    Colour,
    Durability,
    Functionality,
    Safety
  };

  products.push(product);
   saveProducts(products);
  res.status(201).json({
    message: 'Product created successfully',
    product
  });
});
// create a product with a specific ID.
app.post('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Invalid product ID' });
  }

  if (products.some(p => p.id === id)) {
    return res.status(409).json({ message: 'Product already exists' });
  }

  const {
    Name,
    Price,
    Packaging,
    Quality,
    Design,
    Size,
    Colour,
    Durability,
    Functionality,
    Safety
  } = req.body;

  if (!Name || Price === undefined) {
    return res.status(400).json({ error: 'Name and price are required' });
  }

  const product = {
    id,
    Name,
    Price,
    Packaging,
    Quality,
    Design,
    Size,
    Colour,
    Durability,
    Functionality,
    Safety
  };

  products.push(product);
  nextId = Math.max(nextId, id + 1);

  res.status(201).json({
    message: 'Product created successfully',
    product
  });
});

// Get all products
app.get('/api/products', (req, res) => {
  res.json(products);
  
});

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.get('/api/data', (req, res) => {
  res.json({
    message: 'This is some sample data from the API.',
   
    timestamp: new Date()
  });
});

// Get one product by ID.
app.get('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: 'Product not  found' });
  }

  res.json(product);
});

// Update a product by ID.                
app.put('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  Object.assign(product, req.body, { id });
      saveProducts(products);
  res.json({
    message: 'Product updated successfully',
    product
    
  });
});

// Delete a product by ID.
app.delete('/api/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }

  const deletedProduct = products.splice(index, 1);
    saveProducts(products);
  res.json({
    message: 'Product deleted successfully',
    product: deletedProduct[0]
  });
});




app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

      