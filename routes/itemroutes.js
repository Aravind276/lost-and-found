const express = require('express');
const router = express.Router();
const itemController = require('../controllers/itemController');

// Home Page
router.get('/', itemController.showHome);

// Report Lost Item
router.get('/report', itemController.showReportForm);
router.post('/report', itemController.addItem);

// List Items
router.get('/list', itemController.showItems);

module.exports = router;
