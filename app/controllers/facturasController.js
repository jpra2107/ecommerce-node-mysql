import pool from "../config/db.js";

// Obtener todas las facturas
export const getAllFacturas = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM facturas");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear una factura
export const createFactura = async (req, res) => {
  try {
    const { id_pedido, fecha, total } = req.body;
    const [result] = await pool.query(
      "INSERT INTO facturas (id_pedido, fecha, total) VALUES (?, ?, ?)",
      [id_pedido, fecha, total]
    );
    res.json({ id: result.insertId, id_pedido, fecha, total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Actualizar una factura
export const updateFactura = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_pedido, fecha, total } = req.body;
    await pool.query(
      "UPDATE facturas SET id_pedido=?, fecha=?, total=? WHERE id_factura=?",
      [id_pedido, fecha, total, id]
    );
    res.json({ id, id_pedido, fecha, total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Eliminar una factura
export const deleteFactura = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM facturas WHERE id_factura=?", [id]);
    res.json({ mensaje: "Factura eliminada" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
