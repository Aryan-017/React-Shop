import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';

const app = express();
app.use(cors());
app.use(express.json());

const dataPath = path.resolve('server', 'data', 'products.json');

const readProducts = async () => {
  try {
    const raw = await fs.readFile(dataPath, 'utf8');
    return JSON.parse(raw);
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
};

const writeProducts = async (products) => {
  await fs.mkdir(path.dirname(dataPath), { recursive: true });
  await fs.writeFile(dataPath, JSON.stringify(products, null, 2), 'utf8');
};

app.get('/api/products', async (req, res) => {
  const products = await readProducts();
  res.json(products);
});

app.post('/api/products', async (req, res) => {
  const { name, description, category, price } = req.body;
  if (!name || price === undefined) {
    return res.status(400).json({ error: 'Name and price are required.' });
  }

  const products = await readProducts();
  const newProduct = {
    id: `product-${Date.now()}`,
    name,
    description: description || '',
    category: category || 'Uncategorized',
    price: Number(price)
  };

  products.push(newProduct);
  await writeProducts(products);
  res.status(201).json(newProduct);
});

app.delete('/api/products/:id', async (req, res) => {
  const products = await readProducts();
  const nextProducts = products.filter((product) => product.id !== req.params.id);
  if (nextProducts.length === products.length) {
    return res.status(404).json({ error: 'Product not found.' });
  }

  await writeProducts(nextProducts);
  res.status(204).end();
});

app.post('/api/checkout', async (req, res) => {
  const { gateway, details, amount, items } = req.body;
  if (!gateway || !details || amount === undefined || !items) {
    return res.status(400).json({ error: 'Missing payment payload.' });
  }

  const validGateways = ['stripe', 'paypal', 'googlepay'];
  if (!validGateways.includes(gateway)) {
    return res.status(400).json({ error: 'Unsupported payment gateway.' });
  }

  if (amount <= 0 || items.length === 0) {
    return res.status(400).json({ error: 'Cart is empty or amount is invalid.' });
  }

  if (gateway === 'stripe') {
    const { name, cardNumber, cardExpiry, cardCvc } = details;
    if (!name || !cardNumber || !cardExpiry || !cardCvc) {
      return res.status(400).json({ error: 'All card fields are required for Stripe.' });
    }
  } else {
    const { name, email } = details;
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required.' });
    }
  }

  // Mock payment processing
  await new Promise((resolve) => setTimeout(resolve, 700));

  res.status(200).json({
    success: true,
    message: `Payment of $${amount.toFixed(2)} completed successfully via ${gateway}.`
  });
});

app.use(express.static('dist'));
app.get('*', (req, res) => {
  res.sendFile(path.resolve('dist', 'index.html'));
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
