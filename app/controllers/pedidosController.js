import pool from "../config/db.js";

// Obtener todos los pedidos
export const getAllPedidos = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM pedidos");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear un pedido
export const createPedido = async (req, res) => {
  try {
    const { id_cliente, fecha, estado, total } = req.body;
    const [result] = await pool.query(
      "INSERT INTO pedidos (id_cliente, fecha, estado, total) VALUES (?, ?, ?, ?)",
      [id_cliente, fecha, estado, total]
    );
    res.json({ id: result.insertId, id_cliente, fecha, estado, total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Actualizar un pedido
export const updatePedido = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_cliente, fecha, estado, total } = req.body;
    await pool.query(
      "UPDATE pedidos SET id_cliente=?, fecha=?, estado=?, total=? WHERE id_pedido=?",
      [id_cliente, fecha, estado, total, id]
    );
    res.json({ id, id_cliente, fecha, estado, total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Eliminar un pedido
export const deletePedido = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM pedidos WHERE id_pedido=?", [id]);
    res.json({ mensaje: "Pedido eliminado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
