import express from "express";
import {
  getAllVendedores,
  createVendedor,
  updateVendedor,
  deleteVendedor
} from "../controllers/vendedoresController.js";

const router = express.Router();

router.get("/", getAllVendedores);
router.post("/", createVendedor);
router.put("/:id", updateVendedor);
router.delete("/:id", deleteVendedor);

export default router;
