const express = require('express');
const router = express.Router();
const agencyCtrl = require('../controllers/agencyController');
const auth = require('../middleware/auth');

router.post('/register', agencyCtrl.register);
router.post('/login', agencyCtrl.login);
router.put('/travels', auth, agencyCtrl.updateTravels);
router.get('/', agencyCtrl.getAll);
module.exports = router;