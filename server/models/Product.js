const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number, default: null },
  image: { type: String, required: true },
  category: { type: String, enum: ['men', 'women', 'accessories'], required: true },
  subCategory: { type: String, trim: true },
  description: { type: String, trim: true },
  badge: { type: String, enum: ['New', 'Sale', null], default: null },
  inStock: { type: Boolean, default: true },
}, { timestamps: true, versionKey: false });

module.exports = mongoose.model('Product', productSchema);
