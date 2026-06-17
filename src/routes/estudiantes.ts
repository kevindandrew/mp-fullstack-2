import { Router } from "express";

const router = Router();

interface Student {
  id: number;
  name: string;
  email: string;
  bootcamp: string;
}

let students: Student[] = [];

router.get("/", (req, res) => {
  // #swagger.description = 'Obtiene la lista de estudiantes'
  const { bootcamp } = req.query;
  if (bootcamp && typeof bootcamp === "string") {
    const filtered = students.filter((s) => s.bootcamp === bootcamp);
    res.json(filtered);
    return;
  }
  res.json(students);
});

router.post("/", (req, res) => {
  // #swagger.description = 'Crea un nuevo estudiante'
  const { name, email, bootcamp } = req.body;
  if (!name || !email || !bootcamp) {
    res.status(400).json({ error: "name, email and bootcamp are required" });
    return;
  }
  const newStudent: Student = {
    id: students.length + 1,
    name,
    email,
    bootcamp,
  };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

router.put("/:id", (req, res) => {
  // #swagger.description = 'Actualiza un estudiante ya existente'
  const id = parseInt(req.params.id);
  const { name, email, bootcamp } = req.body;
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Student not found" });
    return;
  }
  if (!name || !email || !bootcamp) {
    res.status(400).json({ error: "name, email and bootcamp are required" });
    return;
  }
  students[index] = { id, name, email, bootcamp };
  res.json(students[index]);
});

router.delete("/:id", (req, res) => {
  // #swagger.description = 'Elimina un estudiante existente'
  const id = parseInt(req.params.id);
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Student not found" });
    return;
  }
  students = students.filter((s) => s.id !== id);
  res.status(200).json({ message: "Student deleted successfully" });
});

export default router;
