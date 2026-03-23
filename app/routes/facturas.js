import express from "express";
import {
  getAllFacturas,
  createFactura,
  updateFactura,
  deleteFactura
} from "../controllers/facturasController.js";

const router = express.Router();

router.get("/", getAllFacturas);
router.post("/", createFactura);
router.put("/:id", updateFactura);
router.delete("/:id", deleteFactura);

export default router;
