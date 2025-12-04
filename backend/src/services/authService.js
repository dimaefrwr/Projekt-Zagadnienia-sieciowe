const bcrypt = require('bcryptjs');
const userRepository = require('../repositories/userRepository');
const walletRepository = require('../repositories/walletRepository');
const jwt = require('../utils/jwt');
const { AppError } = require('../middleware/errorMiddleware');

exports.registerUser = async (userData) => {
  const existingUser = await userRepository.findByEmail(userData.email);
  
  if (existingUser) {
    throw new AppError('Email already exists', 400, 'EMAIL_EXISTS');
  }
  
  const passwordHash = await bcrypt.hash(userData.password, 10);
  
  const user = await userRepository.create({
    email: userData.email,
    passwordHash,
    firstName: userData.firstName,
    lastName: userData.lastName,
    phone: userData.phone,
  });
  
  await walletRepository.create(user.id);
  
  const token = jwt.generateToken(user.id);
  
  return {
    user: {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
      createdAt: user.createdAt,
    },
    token,
  };
};

exports.loginUser = async (email, password) => {
  const user = await userRepository.findByEmail(email);
  
  if (!user) {
    throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');
  }
  
  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  
  if (!isPasswordValid) {
    throw new AppError('Invalid credentials', 401, 'INVALID_CREDENTIALS');
  }
  
  const token = jwt.generateToken(user.id);
  
  return {
    user: {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
      createdAt: user.createdAt,
    },
    token,
  };
};

exports.hashPassword = async (password) => {
  return await bcrypt.hash(password, 10);
};

exports.comparePassword = async (plainPassword, hashedPassword) => {
  return await bcrypt.compare(plainPassword, hashedPassword);
};

exports.generateToken = (userId) => {
  return jwt.generateToken(userId);
};

exports.verifyToken = (token) => {
  return jwt.verifyToken(token);
};