import express from "express";
import {
  getAllInventario,
  createInventario,
  updateInventario,
  deleteInventario
} from "../controllers/inventarioController.js";

const router = express.Router();

router.get("/", getAllInventario);
router.post("/", createInventario);
router.put("/:id", updateInventario);
router.delete("/:id", deleteInventario);

export default router;
