const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Product = require('../models/Product');
const { generateToken } = require('../config/jwt');

module.exports = {
  products: async () => {
    try {
      const products = await Product.find();
      return products.map(product => ({
        ...product._doc,
        createdAt: product.createdAt.toISOString(),
      }));
    } catch (err) {
      throw err;
    }
  },
  product: async ({ id }) => {
    try {
      const product = await Product.findById(id);
      return {
        ...product._doc,
        createdAt: product.createdAt.toISOString(),
      };
    } catch (err) {
      throw err;
    }
  },
  createProduct: async ({ productInput }) => {
    const product = new Product({
      ...productInput,
    });
    try {
      const result = await product.save();
      return {
        ...result._doc,
        createdAt: result.createdAt.toISOString(),
      };
    } catch (err) {
      throw err;
    }
  },
  createUser: async ({ userInput }) => {
    try {
      const existingUser = await User.findOne({ email: userInput.email });
      if (existingUser) {
        throw new Error('User exists already.');
      }
      
      const hashedPassword = await bcrypt.hash(userInput.password, 12);
      const user = new User({
        name: userInput.name,
        email: userInput.email,
        password: hashedPassword,
      });

      const result = await user.save();
      const token = generateToken(result._id);

      return {
        token,
        user: {
          ...result._doc,
          password: null,
          createdAt: result.createdAt.toISOString(),
        },
      };
    } catch (err) {
      throw err;
    }
  },
  login: async ({ email, password }) => {
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      throw new Error('User does not exist!');
    }
    
    const isEqual = await bcrypt.compare(password, user.password);
    if (!isEqual) {
      throw new Error('Password is incorrect!');
    }
    
    const token = generateToken(user._id);
    return {
      token,
      user: {
        ...user._doc,
        password: null,
        createdAt: user.createdAt.toISOString(),
      },
    };
  },
};