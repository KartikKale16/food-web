const express = require('express');
const router = express.Router();
const { placeOrder, getUserOrders, getAllOrders, updateOrderStatus } = require('../controllers/orderController');
const { verifyToken, requireAuth, isAdminOrOwner } = require('../middleware/authMiddleware');

router.post('/', verifyToken, requireAuth, placeOrder);
router.get('/myorders', verifyToken, requireAuth, getUserOrders);

// Admin routes
router.get('/', verifyToken, requireAuth, isAdminOrOwner, getAllOrders);
router.put('/:id/status', verifyToken, requireAuth, isAdminOrOwner, updateOrderStatus);

module.exports = router;
