import pool from "../config/db.js";

// Obtener todos los vendedores
export const getAllVendedores = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM vendedores");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear un vendedor
export const createVendedor = async (req, res) => {
  try {
    const { nombre, correo, telefono, zona } = req.body;
    const [result] = await pool.query(
      "INSERT INTO vendedores (nombre, correo, telefono, zona) VALUES (?, ?, ?, ?)",
      [nombre, correo, telefono, zona]
    );
    res.json({ id: result.insertId, nombre, correo, telefono, zona });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Actualizar un vendedor
export const updateVendedor = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, correo, telefono, zona } = req.body;
    await pool.query(
      "UPDATE vendedores SET nombre=?, correo=?, telefono=?, zona=? WHERE id_vendedor=?",
      [nombre, correo, telefono, zona, id]
    );
    res.json({ id, nombre, correo, telefono, zona });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Eliminar un vendedor
export const deleteVendedor = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM vendedores WHERE id_vendedor=?", [id]);
    res.json({ mensaje: "Vendedor eliminado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
