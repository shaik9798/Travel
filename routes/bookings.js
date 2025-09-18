const express = require('express');
const router = express.Router();
const bookingCtrl = require('../controllers/bookingController');
const auth = require('../middleware/auth');

router.post('/', auth, bookingCtrl.bookTraveller);
router.get('/', auth, bookingCtrl.getAll);
module.exports = router;