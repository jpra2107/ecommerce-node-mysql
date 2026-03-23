import pool from "../config/db.js";

// Obtener todas las entregas
export const getAllEntregas = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM entregas");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear una entrega
export const createEntrega = async (req, res) => {
  try {
    const { id_pedido, fecha, direccion, estado } = req.body;
    const [result] = await pool.query(
      "INSERT INTO entregas (id_pedido, fecha, direccion, estado) VALUES (?, ?, ?, ?)",
      [id_pedido, fecha, direccion, estado]
    );
    res.json({ id: result.insertId, id_pedido, fecha, direccion, estado });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Actualizar una entrega
export const updateEntrega = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_pedido, fecha, direccion, estado } = req.body;
    await pool.query(
      "UPDATE entregas SET id_pedido=?, fecha=?, direccion=?, estado=? WHERE id_entrega=?",
      [id_pedido, fecha, direccion, estado, id]
    );
    res.json({ id, id_pedido, fecha, direccion, estado });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Eliminar una entrega
export const deleteEntrega = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM entregas WHERE id_entrega=?", [id]);
    res.json({ mensaje: "Entrega eliminada" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
