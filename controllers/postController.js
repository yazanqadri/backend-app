const { Post } = require('../models');

exports.createPost = async (req, res) => {
  const post = await Post.create(req.body);
  res.json(post);
};

exports.getPosts = async (req, res) => {
  const posts = await Post.findAll();
  res.json(posts);
};

exports.updatePost = async (req, res) => {
  await Post.update(req.body, { where: { id: req.params.id } });
  res.json({ message: 'Updated' });
};

exports.deletePost = async (req, res) => {
  await Post.destroy({ where: { id: req.params.id } });
  res.json({ message: 'Deleted' });
};