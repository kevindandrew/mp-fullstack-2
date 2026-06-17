import { Router } from "express";

const router = Router();

interface Estudiante {
  id: number;
  nombre: string;
  email: string;
  bootcamp: string;
}

let estudiantes: Estudiante[] = [];

router.get("/", (req, res) => {
  // #swagger.description = 'Obtiene la lista de estudiantes'
  const { bootcamp } = req.query;
  if (bootcamp && typeof bootcamp === "string") {
    const filtrados = estudiantes.filter((est) => est.bootcamp == bootcamp);
    res.json(filtrados);
    return;
  }
  res.json(estudiantes);
});
router.post("/", (req, res) => {
  // #swagger.description = 'Crea un nuevo estudiante'
  const { nombre, email, bootcamp } = req.body;
  if (!nombre || !email || !bootcamp) {
    res.status(400).json({ error: "nombre, email y bootcamp son requeridos" });
    return;
  }
  const nuevoEstudiante: Estudiante = {
    id: estudiantes.length + 1,
    nombre,
    email,
    bootcamp,
  };
  estudiantes.push(nuevoEstudiante);
  res.status(201).json(nuevoEstudiante);
});

router.put("/:id", (req, res) => {
  // #swagger.description = 'Actualiza un estudiante ya existente'
  const id = parseInt(req.params.id);
  const { nombre, email, bootcamp } = req.body;
  const index = estudiantes.findIndex((est) => est.id === id);
  // buscamos q ese chavo exista
  if (index === -1) {
    res.status(404).json({ error: "estudiante no encontrado" });
    return;
  }
  // Todos los campos deben estar si o si
  if (!nombre || !email || !bootcamp) {
    res.status(400).json({ error: "nombre, email y bootcamp son requeridos" });
    return;
  }
  estudiantes[index] = { id, nombre, email, bootcamp };
  res.json(estudiantes[index]);
});
router.delete("/:id", (req, res) => {
  // #swagger.description = 'Elimina un estudiante existente'
  const id = parseInt(req.params.id);
  const index = estudiantes.findIndex((est) => est.id === id);
  // buscamos q ese chavo exista
  if (index === -1) {
    res.status(404).json({ error: "estudiante no encontrado" });
    return;
  }
  estudiantes = estudiantes.filter((est) => est.id !== id);
  res.status(200).json({ message: "Estudiante eliminado correctamente" });
});
export default router;
