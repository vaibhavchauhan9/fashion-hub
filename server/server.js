require('express-async-errors');
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());


mongoose.connect(process.env.MONGO_URI, {
    family: 4 // Yeh error ko bypass karne ke liye IPv4 force karega
})
.then(() => console.log('Fashion Hub Database Connected Successfully! 🛒'))
.catch((err) => console.log('Database Connection Error:', err));

const Product = require('./models/Product');
const User = require('./models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

app.get('/api/health', (req, res) => res.json({ status: 'OK' }));

app.get('/api/products', async (req, res) => {
  const { category } = req.query;
  const filter = category ? { category } : {};
  const products = await Product.find(filter).sort({ createdAt: -1 });
  res.json({ success: true, data: products });
});

app.get('/api/products/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Not found' });
  res.json({ success: true, data: product });
});

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'All fields required' });

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: 'Email already registered' });

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  const user = await User.create({ name, email, password: hash });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

  res.status(201).json({ success: true, data: { _id: user._id, name: user.name, email: user.email, token } });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ success: true, data: { _id: user._id, name: user.name, email: user.email, token } });
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(res.statusCode !== 200 ? res.statusCode : 500).json({ message: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Fashion Hub API on port ${PORT}`));
