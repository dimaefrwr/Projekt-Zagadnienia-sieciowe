const transactionRepository = require('../repositories/transactionRepository');
const { AppError } = require('../middleware/errorMiddleware');

exports.getTransactionsByUserId = async (userId, filters) => {
  return await transactionRepository.findByUserId(userId, filters);
};

exports.getTransactionById = async (id, userId) => {
  const transaction = await transactionRepository.findById(id);
  
  if (!transaction) {
    throw new AppError('Transaction not found', 404, 'TRANSACTION_NOT_FOUND');
  }
  
  if (transaction.userId !== userId) {
    throw new AppError('Unauthorized access to transaction', 403, 'FORBIDDEN');
  }
  
  return transaction;
};

exports.createTransaction = async (transactionData) => {
  return await transactionRepository.create(transactionData);
};

exports.validateTransaction = (transactionData) => {
  const { userId, type, currencyFrom, currencyTo, amountFrom, amountTo } = transactionData;
  
  if (!userId || !type || !currencyFrom || !currencyTo) {
    return false;
  }
  
  if (!['DEPOSIT', 'BUY', 'SELL'].includes(type)) {
    return false;
  }
  
  if (amountFrom <= 0 || amountTo <= 0) {
    return false;
  }
  
  return true;
};

exports.getTransactionStats = async (userId) => {
  return await transactionRepository.getTransactionStats(userId);
};