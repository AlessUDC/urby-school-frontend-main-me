import fs from "fs";
import path from "path";

const announcements = [];

const titles = [
  "Inicio del Periodo de Matrículas 2026",
  "Reunión General de Padres de Familia",
  "Actualización de Protocolo de Talleres",
  "Suspensión de Clases por Mantenimiento",
  "Convocatoria a Concurso de Ciencia",
  "Semana Cultural Institucional",
  "Entrega de Libretas Virtuales",
  "Capacitación Docente Obligatoria",
  "Cambio de Horario Escolar",
  "Campaña de Vacunación Escolar"
];

const contents = [
  "Se informa a toda la comunidad educativa que las actividades programadas deberán realizarse siguiendo los lineamientos establecidos por la institución.",
  
  "Los estudiantes y padres de familia deberán revisar la plataforma virtual para conocer los detalles y fechas correspondientes.",

  "La dirección académica recuerda la importancia de mantener actualizados los datos personales en el sistema institucional.",

  "Las coordinaciones respectivas han sido notificadas para asegurar el correcto desarrollo de las actividades escolares.",

  "Se solicita puntualidad y cumplimiento de las indicaciones comunicadas previamente por los responsables del área.",

  "Los participantes deberán portar los materiales e implementos necesarios para el correcto desarrollo de las actividades."
];

const senders = [
  "Secretaría General",
  "Dirección Académica",
  "Coordinación de Deportes",
  "Coordinación General",
  "Área de Tutoría",
  "Dirección Administrativa"
];

const targets = [
  "Todos",
  "Inicial",
  "Primaria",
  "Secundaria",
  "Docentes",
  "Padres de Familia"
];

const priorities = ["Alta", "Media", "Baja"];

// Cantidad de anuncios a generar
const totalAnnouncements = 100;

for (let i = 1; i <= totalAnnouncements; i++) {
  const title =
    titles[Math.floor(Math.random() * titles.length)];

  const content =
    contents[Math.floor(Math.random() * contents.length)];

  const sender =
    senders[Math.floor(Math.random() * senders.length)];

  const target =
    targets[Math.floor(Math.random() * targets.length)];

  const priority =
    priorities[Math.floor(Math.random() * priorities.length)];

  announcements.push({
    id: `a${i}`,
    title,
    content,
    date: `2026-05-${String(
      Math.floor(Math.random() * 28) + 1
    ).padStart(2, "0")}`,
    sender,
    target,
    priority
  });
}

// Ruta relativa: src/data
const dirPath = path.join(process.cwd(), "src", "data");
const filePath = path.join(dirPath, "announcements.json");

// Crear carpeta si no existe
fs.mkdirSync(dirPath, { recursive: true });

// Guardar archivo
fs.writeFileSync(
  filePath,
  JSON.stringify(announcements, null, 2),
  "utf-8"
);

console.log(`✅ Archivo generado en: ${filePath}`);