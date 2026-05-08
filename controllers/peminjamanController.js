const Peminjaman = require("../models/Peminjaman");
const Buku = require("../models/Buku");

// GET ALL
exports.getAllPeminjaman = async (req, res) => {
  try {
    const data = await Peminjaman.find().populate("id_buku");
    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET BY ID
exports.getPeminjamanById = async (req, res) => {
  try {
    const data = await Peminjaman.findById(req.params.id).populate("id_buku");

    if (!data) {
      return res.status(404).json({
        message: "Data tidak ditemukan",
      });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// CREATE
exports.createPeminjaman = async (req, res) => {
  try {
    const buku = await Buku.findById(req.body.id_buku);

    // cek buku ada atau tidak
    if (!buku) {
      return res.status(404).json({
        message: "Buku tidak ditemukan",
      });
    }

    // cek stok
    if (buku.stok <= 0) {
      return res.status(400).json({
        message: "Stok habis",
      });
    }

    // kurangi stok
    buku.stok = buku.stok - 1;

    await buku.save();

    // simpan peminjaman
    const data = await Peminjaman.create({
      id_buku: req.body.id_buku,
      nama_peminjam: req.body.nama_peminjam,
      tanggal_pinjam: req.body.tanggal_pinjam,
      is_return: false,
    });

    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE
exports.updatePeminjaman = async (req, res) => {
  try {
    const peminjaman = await Peminjaman.findById(req.params.id);

    if (!peminjaman) {
      return res.status(404).json({
        message: "Data tidak ditemukan",
      });
    }

    // kalau return buku
    if (
      req.body.is_return === true &&
      peminjaman.is_return === false
    ) {
      const buku = await Buku.findById(peminjaman.id_buku);

      buku.stok = buku.stok + 1;

      await buku.save();
    }

    const data = await Peminjaman.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE
exports.deletePeminjaman = async (req, res) => {
  try {
    await Peminjaman.findByIdAndDelete(req.params.id);

    res.json({
      message: "Data berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};