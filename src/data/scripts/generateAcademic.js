import fs from "fs";
import path from "path";

let gradeId = 1;
let sectionId = 1;

const levels = {
  inicial: ["1 Año", "2 Años", "3 Años", "4 Años", "5 Años"],
  primaria: [
    "1er Grado",
    "2do Grado",
    "3er Grado",
    "4to Grado",
    "5to Grado",
    "6to Grado"
  ],
  secundaria: [
    "1er Año",
    "2do Año",
    "3er Año",
    "4to Año",
    "5to Año"
  ]
};

const sectionNames = [
  "Sección A",
  "Sección B",
  "Sección C",
  "Sección Única",
  "Sección Estrellas",
  "Sección Abejitas",
  "Sección Ositos"
];

// Genera secciones aleatorias
function generateSections(level) {
  const sections = [];

  // Entre 1 y 3 secciones
  const totalSections = Math.floor(Math.random() * 3) + 1;

  for (let i = 0; i < totalSections; i++) {
    sections.push({
      id: `s${sectionId++}`,
      name: sectionNames[i % sectionNames.length],
      studentCount:
        level === "inicial"
          ? Math.floor(Math.random() * 10) + 10 // 10 - 19
          : Math.floor(Math.random() * 11) + 20, // 20 - 30
      courseCount:
        level === "inicial"
          ? Math.floor(Math.random() * 3) + 4 // 4 - 6
          : level === "primaria"
          ? Math.floor(Math.random() * 4) + 7 // 7 - 10
          : Math.floor(Math.random() * 5) + 10 // 10 - 14
    });
  }

  return sections;
}

const data = {
  inicial: levels.inicial.map((name) => ({
    id: `g${gradeId++}`,
    name,
    sections: generateSections("inicial")
  })),

  primaria: levels.primaria.map((name) => ({
    id: `g${gradeId++}`,
    name,
    sections: generateSections("primaria")
  })),

  secundaria: levels.secundaria.map((name) => ({
    id: `g${gradeId++}`,
    name,
    sections: generateSections("secundaria")
  }))
};

// Ruta relativa: src/data
const dirPath = path.join(process.cwd(), "src", "data");
const filePath = path.join(dirPath, "grades.json");

// Crear carpeta si no existe
fs.mkdirSync(dirPath, { recursive: true });

// Guardar archivo
fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");

console.log(`✅ Archivo generado en: ${filePath}`);