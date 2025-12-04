const walletRepository = require('../repositories/walletRepository');
const transactionRepository = require('../repositories/transactionRepository');
const { AppError } = require('../middleware/errorMiddleware');
const config = require('../config/config');

exports.getWalletByUserId = async (userId) => {
  const wallet = await walletRepository.findByUserId(userId);
  
  if (!wallet) {
    throw new AppError('Wallet not found', 404, 'WALLET_NOT_FOUND');
  }
  
  return wallet;
};

exports.depositFunds = async (userId, amount, title = 'Deposit') => {
  if (amount <= 0) {
    throw new AppError('Amount must be greater than 0', 400, 'INVALID_AMOUNT');
  }
  
  if (amount > config.exchange.maxDepositPLN) {
    throw new AppError(
      `Maximum deposit amount is ${config.exchange.maxDepositPLN} PLN`,
      400,
      'AMOUNT_TOO_HIGH'
    );
  }
  
  await walletRepository.updateBalance(userId, 'PLN', amount);
  
  const transaction = await transactionRepository.create({
    userId,
    type: 'DEPOSIT',
    currencyFrom: 'BANK',
    currencyTo: 'PLN',
    amountFrom: amount,
    amountTo: amount,
    exchangeRate: 1.0000,
    status: 'COMPLETED',
  });
  
  const wallet = await walletRepository.findByUserId(userId);
  
  return {
    transaction,
    newBalance: wallet.balancePLN,
  };
};

exports.getBalance = async (userId, currency) => {
  return await walletRepository.getBalance(userId, currency);
};

exports.updateBalance = async (userId, currency, amount) => {
  return await walletRepository.updateBalance(userId, currency, amount);
};