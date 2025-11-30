import User from './models/User.js';
import bcrypt from 'bcrypt';
import connectDB from './db/db.js';
import 'dotenv/config';

const userRegister = async () => {
  try {
    await connectDB();
    const hashPassword = await bcrypt.hash('admin', 10);

    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@example.com',
      password: hashPassword,
      role: 'admin',
      
    })
    await adminUser.save();
    console.log('Admin user registered successfully');
  } catch (error) {
    console.error('Error registering admin user:', error);
  }
};

userRegister();