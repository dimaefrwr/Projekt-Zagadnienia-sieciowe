const transactionService = require('../services/transactionService');

exports.getTransactions = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const filters = {
      type: req.query.type,
      currency: req.query.currency,
      from: req.query.from,
      to: req.query.to,
      limit: parseInt(req.query.limit) || 50,
      offset: parseInt(req.query.offset) || 0,
    };
    
    const result = await transactionService.getTransactionsByUserId(userId, filters);
    
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

exports.getTransactionById = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    
    const transaction = await transactionService.getTransactionById(id, userId);
    
    res.status(200).json({
      success: true,
      data: transaction,
    });
  } catch (error) {
    next(error);
  }
};