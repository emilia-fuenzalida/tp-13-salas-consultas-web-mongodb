const express = require("express");

const {
  listarReservas,
  mostrarFormulario,
  mostrarDetalle,
  mostrarFormularioEdicion,
  mostrarFormularioEstado,
  crearReserva,
  editarReserva,
  cambiarEstado,
  mostrarConfirmacionEliminacion,
  eliminarReserva,
} = require("../controladores/reservas");

const {
  prepararAreaReservas,
  validarReserva,
  validarEstado,
} = require("../middleware/reservas");

const reservasRouter = express.Router();

reservasRouter.use(prepararAreaReservas);

reservasRouter.get("/", listarReservas);
reservasRouter.get("/nueva", mostrarFormulario);
reservasRouter.get("/:id/editar", mostrarFormularioEdicion);
reservasRouter.get("/:id/estado", mostrarFormularioEstado);
reservasRouter.get("/:id", mostrarDetalle);
reservasRouter.post("/", validarReserva, crearReserva);
reservasRouter.post("/:id/editar", editarReserva);
reservasRouter.post("/:id/estado", validarEstado, cambiarEstado);
reservasRouter.get("/:id/eliminar", mostrarConfirmacionEliminacion);
reservasRouter.post("/:id/eliminar", eliminarReserva);

module.exports = reservasRouter;
