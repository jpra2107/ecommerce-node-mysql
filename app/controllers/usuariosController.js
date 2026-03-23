import pool from "../config/db.js";

// Obtener todos los usuarios
export const getAllUsuarios = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM usuarios");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Crear un usuario
export const createUsuario = async (req, res) => {
  try {
    const { nombre, correo, rol, password } = req.body;
    const [result] = await pool.query(
      "INSERT INTO usuarios (nombre, correo, rol, password) VALUES (?, ?, ?, ?)",
      [nombre, correo, rol, password]
    );
    res.json({ id: result.insertId, nombre, correo, rol });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Actualizar un usuario
export const updateUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, correo, rol, password } = req.body;
    await pool.query(
      "UPDATE usuarios SET nombre=?, correo=?, rol=?, password=? WHERE id_usuario=?",
      [nombre, correo, rol, password, id]
    );
    res.json({ id, nombre, correo, rol });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Eliminar un usuario
export const deleteUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM usuarios WHERE id_usuario=?", [id]);
    res.json({ mensaje: "Usuario eliminado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
