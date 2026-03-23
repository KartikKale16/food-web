const express = require('express');
const router = express.Router();
const { getRestaurants, getRestaurantById, createRestaurant, updateRestaurant, deleteRestaurant } = require('../controllers/restaurantController');
const { verifyToken, requireAuth, isAdminOrOwner } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/')
    .get(getRestaurants)
    .post(verifyToken, requireAuth, isAdminOrOwner, upload.single('image'), createRestaurant);

router.route('/:id')
    .get(getRestaurantById)
    .put(verifyToken, requireAuth, isAdminOrOwner, upload.single('image'), updateRestaurant)
    .delete(verifyToken, requireAuth, isAdminOrOwner, deleteRestaurant);

module.exports = router;
