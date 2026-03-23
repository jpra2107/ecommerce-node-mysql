import express from "express";
import {
  getAllEntregas,
  createEntrega,
  updateEntrega,
  deleteEntrega
} from "../controllers/entregasController.js";

const router = express.Router();

router.get("/", getAllEntregas);
router.post("/", createEntrega);
router.put("/:id", updateEntrega);
router.delete("/:id", deleteEntrega);

export default router;
