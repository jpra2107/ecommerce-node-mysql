import pool from "../config/db.js";

// Obtener todas las reclamaciones
export const getAllReclamaciones = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM reclamaciones");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear una reclamación
export const createReclamacion = async (req, res) => {
  try {
    const { id_cliente, fecha, descripcion, estado } = req.body;
    const [result] = await pool.query(
      "INSERT INTO reclamaciones (id_cliente, fecha, descripcion, estado) VALUES (?, ?, ?, ?)",
      [id_cliente, fecha, descripcion, estado]
    );
    res.json({ id: result.insertId, id_cliente, fecha, descripcion, estado });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Actualizar una reclamación
export const updateReclamacion = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_cliente, fecha, descripcion, estado } = req.body;
    await pool.query(
      "UPDATE reclamaciones SET id_cliente=?, fecha=?, descripcion=?, estado=? WHERE id_reclamacion=?",
      [id_cliente, fecha, descripcion, estado, id]
    );
    res.json({ id, id_cliente, fecha, descripcion, estado });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Eliminar una reclamación
export const deleteReclamacion = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM reclamaciones WHERE id_reclamacion=?", [id]);
    res.json({ mensaje: "Reclamación eliminada" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
