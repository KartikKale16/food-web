const express = require('express');
const router = express.Router();
const { getFoods, getFoodById, createFood, updateFood, deleteFood } = require('../controllers/foodController');
const { verifyToken, requireAuth, isAdminOrOwner } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/')
    .get(getFoods)
    .post(verifyToken, requireAuth, isAdminOrOwner, upload.single('image'), createFood);

router.route('/:id')
    .get(getFoodById)
    .put(verifyToken, requireAuth, isAdminOrOwner, upload.single('image'), updateFood)
    .delete(verifyToken, requireAuth, isAdminOrOwner, deleteFood);

module.exports = router;
