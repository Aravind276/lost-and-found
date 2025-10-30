// models/db.js

const mongoose = require('mongoose');

const mongoURI = 'mongodb://127.0.0.1:27017/lostandfoundDB';

// Log before attempting connection
console.log('Connecting to MongoDB...');

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected successfully!'))
.catch((err) => console.error('❌ MongoDB connection error:', err));

module.exports = mongoose;
