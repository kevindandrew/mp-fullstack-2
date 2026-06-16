import express from "express";
import { error } from "node:console";

const app = express();
const PORT = 3000;
app.use(express.json());
interface Estudiante {
  id: number;
  nombre: string;
  email: string;
  bootcamp: string;
}

let estudiantes: Estudiante[] = [];

app.get("/", (req, res) => {
  res.json({
    status: "Servidor en línea",
    version: "1.0.0",
  });
});

app.get("/api/estudiantes", (req, res) => {
  res.json(estudiantes);
});
app.post("/api/estudiantes", (req, res) => {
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

app.put("/api/estudiantes/:id", (req, res) => {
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
app.delete("/api/estudiantes/:id", (req, res) => {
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
app.listen(PORT, () => {
  console.log(`[servidor]: Corriendo en http://localhost:${PORT}`);
});
