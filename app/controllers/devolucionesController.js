import pool from "../config/db.js";

// Obtener todas las devoluciones
export const getAllDevoluciones = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM devoluciones");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear una devolución
export const createDevolucion = async (req, res) => {
  try {
    const { id_pedido, fecha, motivo } = req.body;
    const [result] = await pool.query(
      "INSERT INTO devoluciones (id_pedido, fecha, motivo) VALUES (?, ?, ?)",
      [id_pedido, fecha, motivo]
    );
    res.json({ id: result.insertId, id_pedido, fecha, motivo });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Actualizar una devolución
export const updateDevolucion = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_pedido, fecha, motivo } = req.body;
    await pool.query(
      "UPDATE devoluciones SET id_pedido=?, fecha=?, motivo=? WHERE id_devolucion=?",
      [id_pedido, fecha, motivo, id]
    );
    res.json({ id, id_pedido, fecha, motivo });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Eliminar una devolución
export const deleteDevolucion = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM devoluciones WHERE id_devolucion=?", [id]);
    res.json({ mensaje: "Devolución eliminada" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
