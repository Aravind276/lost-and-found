const Item = require('../models/itemModel');

// Home Page
exports.showHome = (req, res) => {
    res.render('home');
};

// Show Report Form
exports.showReportForm = (req, res) => {
    res.render('report');
};

// Add Item
exports.addItem = (req, res) => {
    const { name, description, contact } = req.body;
    Item.add({ name, description, contact });
    res.redirect('/list');
};

// Show All Items
exports.showItems = (req, res) => {
    const items = Item.getAll();
    res.render('list', { items });
};
