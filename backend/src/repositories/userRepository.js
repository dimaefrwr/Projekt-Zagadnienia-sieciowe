const User = require('../models/User');

exports.create = async (userData) => {
  return await User.create(userData);
};

exports.findById = async (id) => {
  return await User.findByPk(id, {
    attributes: { exclude: ['passwordHash'] },
  });
};

exports.findByIdWithPassword = async (id) => {
  return await User.findByPk(id);
};

exports.findByEmail = async (email) => {
  return await User.findOne({
    where: { email },
  });
};

exports.update = async (id, userData) => {
  const user = await User.findByPk(id);
  if (!user) {
    return null;
  }
  return await user.update(userData);
};

exports.delete = async (id) => {
  const user = await User.findByPk(id);
  if (!user) {
    return false;
  }
  await user.destroy();
  return true;
};

exports.findAll = async (limit = 50, offset = 0) => {
  return await User.findAll({
    attributes: { exclude: ['passwordHash'] },
    limit,
    offset,
  });
};