import pool from "../config/db.js";

// Obtener todos los clientes
export const getAllClientes = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM clientes");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear un cliente
export const createCliente = async (req, res) => {
  try {
    const { nombre, correo, telefono, direccion } = req.body;
    const [result] = await pool.query(
      "INSERT INTO clientes (nombre, correo, telefono, direccion) VALUES (?, ?, ?, ?)",
      [nombre, correo, telefono, direccion]
    );
    res.json({ id: result.insertId, nombre, correo, telefono, direccion });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Actualizar un cliente
export const updateCliente = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, correo, telefono, direccion } = req.body;
    await pool.query(
      "UPDATE clientes SET nombre=?, correo=?, telefono=?, direccion=? WHERE id_cliente=?",
      [nombre, correo, telefono, direccion, id]
    );
    res.json({ id, nombre, correo, telefono, direccion });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Eliminar un cliente
export const deleteCliente = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM clientes WHERE id_cliente=?", [id]);
    res.json({ mensaje: "Cliente eliminado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
