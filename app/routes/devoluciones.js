import express from "express";
import {
  getAllDevoluciones,
  createDevolucion,
  updateDevolucion,
  deleteDevolucion
} from "../controllers/devolucionesController.js";

const router = express.Router();

router.get("/", getAllDevoluciones);
router.post("/", createDevolucion);
router.put("/:id", updateDevolucion);
router.delete("/:id", deleteDevolucion);

export default router;
