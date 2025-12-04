const walletService = require('../services/walletService');

exports.getWallet = async (req, res, next) => {
  try {
    const userId = req.user.id;
    
    const wallet = await walletService.getWalletByUserId(userId);
    
    res.status(200).json({
      success: true,
      data: wallet,
    });
  } catch (error) {
    next(error);
  }
};

exports.deposit = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { amount, title } = req.body;
    
    const result = await walletService.depositFunds(userId, amount, title);
    
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

exports.getBalance = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { currency } = req.params;
    
    const balance = await walletService.getBalance(userId, currency);
    
    res.status(200).json({
      success: true,
      data: {
        currency,
        balance,
      },
    });
  } catch (error) {
    next(error);
  }
};