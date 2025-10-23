import express from "express";
import multer from "multer";
import Transaction from "../models/Transaction.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();
const upload = multer({ dest: "src/uploads/" });

// Criar transação
router.post("/", verifyToken, upload.single("file"), async (req, res) => {
  try {
    const { type, category, amount, description } = req.body;
    const transaction = await Transaction.create({
      type,
      category,
      amount,
      description,
      filePath: req.file?.path,
      UserId: req.user.id,
    });
    res.json(transaction);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Listar transações
router.get("/", verifyToken, async (req, res) => {
  const transactions = await Transaction.findAll({ where: { UserId: req.user.id } });
  res.json(transactions);
});

export default router;
