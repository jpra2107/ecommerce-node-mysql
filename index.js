import express from "express";
import dotenv from "dotenv";

// Importar rutas
import clientesRoutes from "./app/routes/clientes.js";
import productosRoutes from "./app/routes/productos.js";
import pedidosRoutes from "./app/routes/pedidos.js";
import facturasRoutes from "./app/routes/facturas.js";
import inventarioRoutes from "./app/routes/inventario.js";
import devolucionesRoutes from "./app/routes/devoluciones.js";
import entregasRoutes from "./app/routes/entregas.js";
import reclamacionesRoutes from "./app/routes/reclamaciones.js";
import vendedoresRoutes from "./app/routes/vendedores.js";
import supervisorRoutes from "./app/routes/supervisor_vendedor.js";
import usuariosRoutes from "./app/routes/usuarios.js";



dotenv.config();
const app = express();
const PORT = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Usar rutas
app.use("/usuarios", usuariosRoutes);
app.use("/clientes", clientesRoutes);
app.use("/productos", productosRoutes);
app.use("/pedidos", pedidosRoutes);
app.use("/facturas", facturasRoutes);
app.use("/inventario", inventarioRoutes);
app.use("/devoluciones", devolucionesRoutes);
app.use("/entregas", entregasRoutes);
app.use("/reclamaciones", reclamacionesRoutes);
app.use("/vendedores", vendedoresRoutes);
app.use("/supervisor", supervisorRoutes);

// Ruta raíz
app.get("/", (req, res) => {
  res.send("¡Hola, API funcionando!");
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
