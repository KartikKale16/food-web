const Restaurant = require('../models/Restaurant');

// Get all restaurants
const getRestaurants = async (req, res) => {
    try {
        const restaurants = await Restaurant.find({});
        res.json(restaurants);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get single restaurant
const getRestaurantById = async (req, res) => {
    try {
        const restaurant = await Restaurant.findById(req.params.id);
        if (restaurant) {
            res.json(restaurant);
        } else {
            res.status(404).json({ message: 'Restaurant not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a restaurant (Admin)
const createRestaurant = async (req, res) => {
    try {
        const { name, address, rating } = req.body;
        const image = req.file ? '/uploads/' + req.file.filename : '/uploads/default-restaurant.jpg';

        const restaurant = new Restaurant({
            name,
            address,
            image,
            rating: rating || 0
        });

        const createdRestaurant = await restaurant.save();
        res.redirect('/admin/restaurants');
    } catch (error) {
        res.status(500).send(error.message);
    }
};

// Update a restaurant (Admin)
const updateRestaurant = async (req, res) => {
    try {
        const { name, address, rating } = req.body;
        const restaurant = await Restaurant.findById(req.params.id);

        if (restaurant) {
            restaurant.name = name || restaurant.name;
            restaurant.address = address || restaurant.address;
            restaurant.rating = rating || restaurant.rating;
            
            if (req.file) {
                restaurant.image = '/uploads/' + req.file.filename;
            }

            const updatedRestaurant = await restaurant.save();
            res.redirect('/admin/restaurants');
        } else {
            res.status(404).json({ message: 'Restaurant not found' });
        }
    } catch (error) {
        res.status(500).send(error.message);
    }
};

// Delete a restaurant (Admin)
const deleteRestaurant = async (req, res) => {
    try {
        const restaurant = await Restaurant.findById(req.params.id);
        if (restaurant) {
            await restaurant.deleteOne();
            res.redirect('/admin/restaurants');
        } else {
            res.status(404).json({ message: 'Restaurant not found' });
        }
    } catch (error) {
        res.status(500).send(error.message);
    }
};

module.exports = {
    getRestaurants,
    getRestaurantById,
    createRestaurant,
    updateRestaurant,
    deleteRestaurant
};
