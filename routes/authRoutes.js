const express = require('express');
const router = express.Router();
const { register, storeRegister, login, logout } = require('../controllers/authController');
const upload = require('../middleware/uploadMiddleware');

router.post('/register', register);
router.post('/store-register', upload.single('storeImage'), storeRegister);
router.post('/login', login);
router.get('/logout', logout);

module.exports = router;
