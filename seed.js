require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');
const Restaurant = require('./models/Restaurant');
const Food = require('./models/Food');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/food_delivery')
  .then(() => console.log('Connected to MongoDB for seeding'))
  .catch((err) => console.error('Connection error:', err));

const seedData = async () => {
    try {
        await User.deleteMany();
        await Restaurant.deleteMany();
        await Food.deleteMany();

        // Admin User
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin123', salt);
        
        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@foodweb.com',
            password: hashedPassword,
            role: 'admin',
            address: 'HQ'
        });

        // User
        const userPassword = await bcrypt.hash('user123', salt);
        const user = await User.create({
            name: 'Jane Doe',
            email: 'user@foodweb.com',
            password: userPassword,
            role: 'user',
            address: '123 Main St, Springfield'
        });

        // Restaurants
        const rest1 = await Restaurant.create({
            name: 'Luigi\'s Pizza',
            address: '456 Elm St',
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
        });

        const rest2 = await Restaurant.create({
            name: 'Spicy Burger Joint',
            address: '789 Oak Way',
            rating: 4.5,
            image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
        });

        // Food Items
        await Food.create({
            name: 'Margherita Pizza',
            description: 'Classic cheese and tomato',
            price: 12.99,
            category: 'Main Course',
            restaurant: rest1._id,
            image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
        });

        await Food.create({
            name: 'Double Cheeseburger',
            description: 'Two beef patties with extra cheese',
            price: 14.50,
            category: 'Fast Food',
            restaurant: rest2._id,
            image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
        });

        await Food.create({
            name: 'Fries',
            description: 'Crispy golden fries',
            price: 4.99,
            category: 'Starter',
            restaurant: rest2._id,
            image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400'
        });

        console.log('Data seeded successfully!');
        console.log('Admin Email: admin@foodweb.com | Password: admin123');
        console.log('User Email: user@foodweb.com | Password: user123');
        process.exit();

    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
