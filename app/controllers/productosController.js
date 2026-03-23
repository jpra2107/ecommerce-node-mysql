import pool from "../config/db.js";

// Obtener todos los productos
export const getAllProductos = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM productos");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear un producto
export const createProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock } = req.body;
    const [result] = await pool.query(
      "INSERT INTO productos (nombre, descripcion, precio, stock) VALUES (?, ?, ?, ?)",
      [nombre, descripcion, precio, stock]
    );
    res.json({ id: result.insertId, nombre, descripcion, precio, stock });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Actualizar un producto
export const updateProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, precio, stock } = req.body;
    await pool.query(
      "UPDATE productos SET nombre=?, descripcion=?, precio=?, stock=? WHERE id_producto=?",
      [nombre, descripcion, precio, stock, id]
    );
    res.json({ id, nombre, descripcion, precio, stock });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Eliminar un producto
export const deleteProducto = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM productos WHERE id_producto=?", [id]);
    res.json({ mensaje: "Producto eliminado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
