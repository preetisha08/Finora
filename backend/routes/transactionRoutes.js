import express from "express";
import {
  createTransaction,
  getTransactions,
  getFinancialSummary,
  updateTransaction,
  deleteTransaction,
} from "../controllers/transactionController.js";

const router = express.Router();

router.get("/summary", getFinancialSummary);

router.route("/").get(getTransactions).post(createTransaction);

router.route("/:id").put(updateTransaction).delete(deleteTransaction);

export default router;
