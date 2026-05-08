const express = require("express");
const router = express.Router();

const {
  getAllPeminjaman,
  getPeminjamanById,
  createPeminjaman,
  updatePeminjaman,
  deletePeminjaman,
} = require("../controllers/peminjamanController");

router.get("/", getAllPeminjaman);
router.get("/:id", getPeminjamanById);
router.post("/", createPeminjaman);
router.put("/:id", updatePeminjaman);
router.delete("/:id", deletePeminjaman);

module.exports = router;