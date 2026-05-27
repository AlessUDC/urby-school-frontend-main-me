import fs from "fs";
import path from "path";

const courses = [];

const courseNames = [
  "Matemáticas Avanzadas",
  "Lenguaje y Literatura",
  "Biología y Química",
  "Historia Universal",
  "Física Aplicada",
  "Educación Cívica",
  "Inglés Intermedio",
  "Geografía del Perú",
  "Arte y Cultura",
  "Computación"
];

const specialties = [
  "Matemáticas",
  "Lenguaje",
  "Ciencias",
  "Historia",
  "Física",
  "Cívica",
  "Idiomas",
  "Geografía",
  "Arte",
  "Tecnología"
];

const grades = [
  "1ro Secundaria",
  "2do Secundaria",
  "3ro Secundaria",
  "4to Secundaria",
  "5to Secundaria"
];

// Generar la misma cantidad de cursos que el JSON original
const totalCourses = 200;

for (let i = 1; i <= totalCourses; i++) {
  const randomIndex = Math.floor(Math.random() * courseNames.length);

  courses.push({
    id: String(i),
    courseCode: `CUR-${String(i).padStart(3, "0")}`,
    name: courseNames[randomIndex],
    grade: grades[Math.floor(Math.random() * grades.length)],
    specialty: specialties[randomIndex],
    status: Math.random() > 0.2 ? "Activo" : "Inactivo",
    hoursPerWeek: Math.floor(Math.random() * 5) + 2 // entre 2 y 6 horas
  });
}

// Ruta relativa: src/data
const dirPath = path.join(process.cwd(), "src", "data");
const filePath = path.join(dirPath, "courses.json");

// Crear carpeta si no existe
fs.mkdirSync(dirPath, { recursive: true });

// Guardar archivo
fs.writeFileSync(filePath, JSON.stringify(courses, null, 2), "utf-8");

console.log(`✅ Archivo generado en: ${filePath}`);