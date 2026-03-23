import express from "express";
import {
  getAllSupervisores,
  createSupervisor,
  updateSupervisor,
  deleteSupervisor
} from "../controllers/supervisorController.js";

const router = express.Router();

router.get("/", getAllSupervisores);
router.post("/", createSupervisor);
router.put("/:id", updateSupervisor);
router.delete("/:id", deleteSupervisor);

export default router;
