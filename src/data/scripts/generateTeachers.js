import fs from "fs";
import path from "path";

const teachers = [];

const firstNames = [
  "Alberto",
  "Rosa",
  "María",
  "Carlos",
  "Lucía",
  "Javier",
  "Patricia",
  "Fernando",
  "Carmen",
  "Diego"
];

const lastNames = [
  "Vargas",
  "Pérez",
  "Torres",
  "Gómez",
  "Rojas",
  "Castillo",
  "Mendoza",
  "Silva",
  "Flores",
  "Ramírez"
];

const specialties = [
  "Matemáticas",
  "Lenguaje",
  "Ciencias",
  "Historia",
  "Física",
  "Arte",
  "Computación",
  "Geografía",
  "Inglés",
  "Educación Física"
];

// Generar la misma cantidad de teachers que el JSON original
const totalTeachers = 100;

for (let i = 1; i <= totalTeachers; i++) {
  const firstName =
    firstNames[Math.floor(Math.random() * firstNames.length)];

  const lastName =
    lastNames[Math.floor(Math.random() * lastNames.length)];

  const specialty =
    specialties[Math.floor(Math.random() * specialties.length)];

  teachers.push({
    id: String(i),
    teacherCode: `TCH-2026-${String(i).padStart(3, "0")}`,
    firstName,
    lastName,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@aulavirtual.com`,
    documentType: Math.random() > 0.2 ? "DNI" : "CE",
    documentNumber: String(
      Math.floor(10000000 + Math.random() * 89999999)
    ),
    specialty,
    status: Math.random() > 0.1 ? "Activo" : "Inactivo",
    hireDate: `202${Math.floor(Math.random() * 3) + 2}-${String(
      Math.floor(Math.random() * 12) + 1
    ).padStart(2, "0")}-${String(
      Math.floor(Math.random() * 28) + 1
    ).padStart(2, "0")}`
  });
}

// Ruta relativa: src/data
const dirPath = path.join(process.cwd(), "src", "data");
const filePath = path.join(dirPath, "teachers.json");

// Crear carpeta si no existe
fs.mkdirSync(dirPath, { recursive: true });

// Guardar archivo
fs.writeFileSync(filePath, JSON.stringify(teachers, null, 2), "utf-8");

console.log(`✅ Archivo generado en: ${filePath}`);