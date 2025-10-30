// models/itemModel.js
const mongoose = require('mongoose');

// Item Schema
const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  contact: { type: String, required: true },
  dateFound: { type: Date, default: Date.now }
});

// Item Model
const Item = mongoose.model('Item', itemSchema);

// Add a new item
exports.add = async (itemData) => {
  try {
    const item = new Item(itemData);
    await item.save();
    return item;
  } catch (err) {
    console.error('Error adding item:', err);
  }
};

// Get all items
exports.getAll = async () => {
  try {
    return await Item.find();
  } catch (err) {
    console.error('Error getting items:', err);
    return [];
  }
};
