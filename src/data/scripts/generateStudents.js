import fs from "fs";
import path from "path";

const students = [];

const firstNames = [
  "Lucía", "Carlos", "Mariana", "Jorge", "Elena",
  "Pedro", "Ana", "Luis", "Camila", "Diego"
];

const lastNames = [
  "Mendoza", "Ruiz", "López", "Gutiérrez", "Silva",
  "Torres", "Rojas", "Paredes", "Castillo", "Flores"
];

const grades = [
  "1ro Secundaria",
  "2do Secundaria",
  "3ro Secundaria",
  "4to Secundaria",
  "5to Secundaria"
];

for (let i = 1; i <= 1000; i++) {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  const gender = Math.random() > 0.5 ? "Masculino" : "Femenino";

  students.push({
    id: String(i),
    studentCode: `STU-2026-${String(i).padStart(3, "0")}`,
    firstName,
    lastName,
    email: `${firstName.toLowerCase()}${i}@aulavirtual.com`,
    documentType: Math.random() > 0.2 ? "DNI" : "CE",
    documentNumber: String(
      Math.floor(10000000 + Math.random() * 89999999)
    ),
    grade: grades[Math.floor(Math.random() * grades.length)],
    status: Math.random() > 0.1 ? "Activo" : "Inactivo",
    enrollmentDate: `2026-03-${String(
      Math.floor(Math.random() * 28) + 1
    ).padStart(2, "0")}`,
    gender
  });
}

// Ruta relativa: src/data
const dirPath = path.join(process.cwd(), "src", "data");
const filePath = path.join(dirPath, "students.json");

// Crear carpeta si no existe
fs.mkdirSync(dirPath, { recursive: true });

// Guardar archivo
fs.writeFileSync(filePath, JSON.stringify(students, null, 2), "utf-8");

console.log(`✅ Archivo generado en: ${filePath}`);