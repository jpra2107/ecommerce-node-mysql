import pool from "../config/db.js";

// Obtener todos los registros de inventario
export const getAllInventario = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM inventario");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear un registro de inventario
export const createInventario = async (req, res) => {
  try {
    const { id_producto, cantidad, ubicacion } = req.body;
    const [result] = await pool.query(
      "INSERT INTO inventario (id_producto, cantidad, ubicacion) VALUES (?, ?, ?)",
      [id_producto, cantidad, ubicacion]
    );
    res.json({ id: result.insertId, id_producto, cantidad, ubicacion });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Actualizar un registro de inventario
export const updateInventario = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_producto, cantidad, ubicacion } = req.body;
    await pool.query(
      "UPDATE inventario SET id_producto=?, cantidad=?, ubicacion=? WHERE id_inventario=?",
      [id_producto, cantidad, ubicacion, id]
    );
    res.json({ id, id_producto, cantidad, ubicacion });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Eliminar un registro de inventario
export const deleteInventario = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM inventario WHERE id_inventario=?", [id]);
    res.json({ mensaje: "Registro de inventario eliminado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
