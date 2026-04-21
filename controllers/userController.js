const { User, Post } = require('../models');

exports.createUser = async (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      message: 'Name and email are required'
    });
  }

  const user = await User.create({ name, email });
  res.json(user);
};

exports.getUsers = async (req, res) => {
  const users = await User.findAll({ include: 'posts' });
  res.json(users);
};

exports.updateUser = async (req, res) => {
  await User.update(req.body, { where: { id: req.params.id } });
  res.json({ message: 'Updated' });
};

exports.deleteUser = async (req, res) => {
  await User.destroy({ where: { id: req.params.id } });
  res.json({ message: 'Deleted' });
};