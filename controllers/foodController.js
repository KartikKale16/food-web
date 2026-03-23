const Food = require('../models/Food');

// Get all food items with optional search and filter
const getFoods = async (req, res) => {
    try {
        const { keyword, category, restaurant } = req.query;
        let query = {};
        
        if (keyword) {
            query.name = { $regex: keyword, $options: 'i' };
        }
        if (category) {
            query.category = category;
        }
        if (restaurant) {
            query.restaurant = restaurant;
        }

        const foods = await Food.find(query).populate('restaurant', 'name');
        res.json(foods);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get single food item
const getFoodById = async (req, res) => {
    try {
        const food = await Food.findById(req.params.id).populate('restaurant', 'name');
        if (food) {
            res.json(food);
        } else {
            res.status(404).json({ message: 'Food item not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create food item (Admin)
const createFood = async (req, res) => {
    try {
        const { name, description, price, restaurant, category } = req.body;
        const image = req.file ? '/uploads/' + req.file.filename : '/uploads/default-food.jpg';

        const food = new Food({
            name,
            description,
            price,
            image,
            restaurant,
            category
        });

        await food.save();
        res.redirect('/admin/foods');
    } catch (error) {
        res.status(500).send(error.message);
    }
};

// Update food item (Admin)
const updateFood = async (req, res) => {
    try {
        const { name, description, price, restaurant, category } = req.body;
        const food = await Food.findById(req.params.id);

        if (food) {
            food.name = name || food.name;
            food.description = description || food.description;
            food.price = price || food.price;
            food.restaurant = restaurant || food.restaurant;
            food.category = category || food.category;
            
            if (req.file) {
                food.image = '/uploads/' + req.file.filename;
            }

            await food.save();
            res.redirect('/admin/foods');
        } else {
            res.status(404).json({ message: 'Food item not found' });
        }
    } catch (error) {
        res.status(500).send(error.message);
    }
};

// Delete food item (Admin)
const deleteFood = async (req, res) => {
    try {
        const food = await Food.findById(req.params.id);
        if (food) {
            await food.deleteOne();
            res.redirect('/admin/foods');
        } else {
            res.status(404).json({ message: 'Food item not found' });
        }
    } catch (error) {
        res.status(500).send(error.message);
    }
};

module.exports = {
    getFoods,
    getFoodById,
    createFood,
    updateFood,
    deleteFood
};
