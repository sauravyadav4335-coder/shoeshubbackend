import express from 'express';
import jwt from 'jwt-simple';
import { register, login } from '../controllers/authController.js';
import { User } from '../models/User.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);

// Admin Login
router.post('/admin-login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Check if user exists
    let user = await User.findOne({ email });
    if (!user) {
      // Create admin user if doesn't exist
      const newAdmin = new User({
        name: 'Admin User',
        email,
        password,
        role: 'admin'
      });
      await newAdmin.save();
      console.log('Admin user created:', email);
      user = newAdmin;
    } else {
      // Set role to admin if not already
      if (user.role !== 'admin') {
        user.role = 'admin';
        await user.save();
        console.log('User role updated to admin:', email);
      }
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Admin credentials invalid'
      });
    }

    // Generate token with admin flag
    const token = jwt.encode(
      {
        id: user._id,
        email: user.email,
        isAdmin: true
      },
      process.env.JWT_SECRET
    );

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      message: 'Admin login successful'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error during admin login',
      error: error.message
    });
  }
});

export default router;
