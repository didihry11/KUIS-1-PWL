const Buku = require("../models/Buku");

exports.getAllBuku = async (req, res) => {
  const data = await Buku.find();
  res.json(data);
};

exports.getBukuById = async (req, res) => {
  const data = await Buku.findById(req.params.id);
  res.json(data);
};

exports.createBuku = async (req, res) => {
  const data = await Buku.create(req.body);
  res.json(data);
};

exports.updateBuku = async (req, res) => {
  const data = await Buku.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(data);
};

exports.deleteBuku = async (req, res) => {
  await Buku.findByIdAndDelete(req.params.id);

  res.json({
    message: "Data buku dihapus",
  });
};