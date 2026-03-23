const express = require('express');
const router = express.Router();
const { verifyToken, requireAuth, isAdmin, isAdminOrOwner } = require('../middleware/authMiddleware');
const Restaurant = require('../models/Restaurant');
const Food = require('../models/Food');
const Order = require('../models/Order');
const User = require('../models/User');

// Apply verifyToken to all view routes to make user data available to templates
router.use(verifyToken);
router.use((req, res, next) => {
    res.locals.user = req.user; // Make user available in all EJS templates
    next();
});

// User Views
router.get('/', async (req, res) => {
    try {
        const restaurants = await Restaurant.find().limit(6);
        const featuredFoods = await Food.find().limit(8).populate('restaurant');
        res.render('home', { restaurants, featuredFoods });
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

router.get('/login', (req, res) => {
    if (req.user) return res.redirect('/');
    res.render('login');
});

router.get('/register', (req, res) => {
    if (req.user) return res.redirect('/');
    res.render('register');
});

router.get('/store-register', (req, res) => {
    if (req.user) return res.redirect('/');
    res.render('store-register');
});

router.get('/restaurants', async (req, res) => {
    const restaurants = await Restaurant.find();
    res.render('restaurants', { restaurants });
});

router.get('/restaurants/:id', async (req, res) => {
    try {
        const restaurant = await Restaurant.findById(req.params.id);
        const foods = await Food.find({ restaurant: req.params.id });
        if (!restaurant) return res.redirect('/restaurants');
        res.render('menu', { restaurant, foods });
    } catch (err) {
        res.redirect('/restaurants');
    }
});

router.get('/cart', (req, res) => {
    res.render('cart');
});

router.get('/checkout', requireAuth, (req, res) => {
    res.render('checkout');
});

router.get('/orders', requireAuth, async (req, res) => {
    const orders = await Order.find({ user: req.user._id })
        .populate('items.food')
        .sort({ createdAt: -1 });
    res.render('orders', { orders });
});

// Admin Views
router.get('/admin/dashboard', requireAuth, isAdminOrOwner, async (req, res) => {
    let userCount = 0, orderCount = 0, restaurantCount = 0, foodCount = 0, totalRevenue = 0;
    
    if (req.user.role === 'admin') {
        userCount = await User.countDocuments();
        orderCount = await Order.countDocuments();
        restaurantCount = await Restaurant.countDocuments();
        foodCount = await Food.countDocuments();
        
        const orders = await Order.find({ status: { $ne: 'Pending' } });
        totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
    } else {
        const myRestaurants = await Restaurant.find({ owner: req.user._id });
        restaurantCount = myRestaurants.length;
        
        const myRestIds = myRestaurants.map(r => r._id);
        const myFoods = await Food.find({ restaurant: { $in: myRestIds } });
        foodCount = myFoods.length;
        const myFoodIds = myFoods.map(f => f._id.toString());
        
        const orders = await Order.find({ 'items.food': { $in: myFoodIds } });
        orderCount = orders.length;
        
        totalRevenue = orders.reduce((sum, order) => {
            if(order.status !== 'Pending') {
                const myItems = order.items.filter(i => i.food && myFoodIds.includes(i.food.toString()));
                return sum + myItems.reduce((s, i) => s + (i.price * i.quantity), 0);
            }
            return sum;
        }, 0);
    }

    res.render('admin/dashboard', { 
        stats: { userCount, orderCount, restaurantCount, foodCount, totalRevenue } 
    });
});

router.get('/admin/restaurants', requireAuth, isAdminOrOwner, async (req, res) => {
    const query = req.user.role === 'admin' ? {} : { owner: req.user._id };
    const restaurants = await Restaurant.find(query);
    res.render('admin/restaurants', { restaurants });
});

router.get('/admin/foods', requireAuth, isAdminOrOwner, async (req, res) => {
    const restQuery = req.user.role === 'admin' ? {} : { owner: req.user._id };
    const restaurants = await Restaurant.find(restQuery);
    
    const restIds = restaurants.map(r => r._id);
    const foods = await Food.find({ restaurant: { $in: restIds } }).populate('restaurant');
    
    res.render('admin/foods', { foods, restaurants });
});

router.get('/admin/orders', requireAuth, isAdminOrOwner, async (req, res) => {
    let orders;
    if (req.user.role === 'admin') {
        orders = await Order.find()
            .populate('user', 'name email address')
            .populate('items.food', 'name')
            .sort({ createdAt: -1 });
    } else {
        const myRestaurants = await Restaurant.find({ owner: req.user._id });
        const myRestIds = myRestaurants.map(r => r._id);
        const myFoods = await Food.find({ restaurant: { $in: myRestIds } });
        const myFoodIds = myFoods.map(f => f._id);
        
        orders = await Order.find({ 'items.food': { $in: myFoodIds } })
            .populate('user', 'name email address')
            .populate('items.food', 'name')
            .sort({ createdAt: -1 });
    }
    res.render('admin/orders', { orders });
});

module.exports = router;
