const mongoose = require("mongoose");

const peminjamanSchema = new mongoose.Schema(
  {
    id_buku: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Buku",
    },
    nama_peminjam: String,
    tanggal_pinjam: Date,
    is_return: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Peminjaman", peminjamanSchema);