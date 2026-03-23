import pool from "../config/db.js";

// Obtener todos los supervisores de vendedores
export const getAllSupervisores = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM supervisor_vendedor");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear un supervisor de vendedor
export const createSupervisor = async (req, res) => {
  try {
    const { id_vendedor, nombre, correo, telefono } = req.body;
    const [result] = await pool.query(
      "INSERT INTO supervisor_vendedor (id_vendedor, nombre, correo, telefono) VALUES (?, ?, ?, ?)",
      [id_vendedor, nombre, correo, telefono]
    );
    res.json({ id: result.insertId, id_vendedor, nombre, correo, telefono });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Actualizar un supervisor de vendedor
export const updateSupervisor = async (req, res) => {
  try {
    const { id } = req.params;
    const { id_vendedor, nombre, correo, telefono } = req.body;
    await pool.query(
      "UPDATE supervisor_vendedor SET id_vendedor=?, nombre=?, correo=?, telefono=? WHERE id_supervisor=?",
      [id_vendedor, nombre, correo, telefono, id]
    );
    res.json({ id, id_vendedor, nombre, correo, telefono });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Eliminar un supervisor de vendedor
export const deleteSupervisor = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM supervisor_vendedor WHERE id_supervisor=?", [id]);
    res.json({ mensaje: "Supervisor eliminado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
