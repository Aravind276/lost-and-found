// server.js
const express = require('express');
const path = require('path');
const app = express();

// Connect to MongoDB
require('./models/db');

// Import Item model (exact file name: itemModel.js)
const itemModel = require('./models/itemModel');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Home page
app.get('/', (req, res) => {
    res.render('home'); // home.ejs
});

// Report page - show form
app.get('/report', (req, res) => {
    res.render('report'); // report.ejs
});

// Submit report form
app.post('/report', async (req, res) => {
    await itemModel.add(req.body); // save to MongoDB
    res.redirect('/list');          // redirect to list page
});

// List all reported items
app.get('/list', async (req, res) => {
    const items = await itemModel.getAll(); // fetch from MongoDB
    res.render('list', { items });          // pass items to list.ejs
});

// Start server
app.listen(3000, () => console.log('Server running at http://localhost:3000'));
