const sweetsService = require("./sweets.service");

exports.getAll = async (req, res) => {
  const sweets = await sweetsService.getAll();
  res.json(sweets);
};

exports.search = async (req, res) => {
  try {
    const results = await sweetsService.search(req.query);
    res.json(results);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const sweet = await sweetsService.create(req.body);
    res.status(201).json(sweet);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const sweet = await sweetsService.update(req.params.id, req.body);
    res.json(sweet);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    await sweetsService.remove(req.params.id);
    res.status(204).end();
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};
