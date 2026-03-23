import express from "express";
import {
  getAllProductos,
  createProducto,
  updateProducto,
  deleteProducto
} from "../controllers/productosController.js";

const router = express.Router();

router.get("/", getAllProductos);
router.post("/", createProducto);
router.put("/:id", updateProducto);
router.delete("/:id", deleteProducto);

export default router;
