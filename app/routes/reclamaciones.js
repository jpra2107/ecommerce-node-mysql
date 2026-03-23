import express from "express";
import {
  getAllReclamaciones,
  createReclamacion,
  updateReclamacion,
  deleteReclamacion
} from "../controllers/reclamacionesController.js";

const router = express.Router();

router.get("/", getAllReclamaciones);
router.post("/", createReclamacion);
router.put("/:id", updateReclamacion);
router.delete("/:id", deleteReclamacion);

export default router;
