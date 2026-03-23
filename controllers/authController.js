const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

const register = async (req, res) => {
    try {
        const { name, email, password, address, role } = req.body;
        
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).send('User already exists');
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            address,
            // Fallback for demo: if they pick admin/user. 
            // In a real app we wouldn't let them pick admin from the normal form.
            role: role === 'admin' ? 'admin' : 'user'
        });

        if (user) {
            const token = generateToken(user._id);
            res.cookie('token', token, { httpOnly: true, maxAge: 30 * 24 * 60 * 60 * 1000 });
            res.redirect('/');
        } else {
            res.status(400).send('Invalid user data');
        }
    } catch (error) {
        res.status(500).send(error.message);
    }
};

const storeRegister = async (req, res) => {
    try {
        const { name, email, password, address, storeName, storeAddress } = req.body;
        const Restaurant = require('../models/Restaurant'); // Lazy load or require at top
        
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).send('User already exists');
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            address,
            role: 'store_owner'
        });

        if (user) {
            const image = req.file ? '/uploads/' + req.file.filename : '/uploads/default-restaurant.jpg';
            await Restaurant.create({
                name: storeName,
                address: storeAddress,
                image,
                owner: user._id
            });

            const token = generateToken(user._id);
            res.cookie('token', token, { httpOnly: true, maxAge: 30 * 24 * 60 * 60 * 1000 });
            res.redirect('/admin/dashboard');
        } else {
            res.status(400).send('Invalid user data');
        }
    } catch (error) {
        res.status(500).send(error.message);
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (user && (await bcrypt.compare(password, user.password))) {
            const token = generateToken(user._id);
            res.cookie('token', token, { httpOnly: true, maxAge: 30 * 24 * 60 * 60 * 1000 });
            
            if (user.role === 'admin') {
                res.redirect('/admin/dashboard');
            } else {
                res.redirect('/');
            }
        } else {
            res.status(401).send('Invalid email or password');
        }
    } catch (error) {
        res.status(500).send(error.message);
    }
};

const logout = (req, res) => {
    res.cookie('token', '', { httpOnly: true, expires: new Date(0) });
    res.redirect('/');
};

module.exports = { register, storeRegister, login, logout };
