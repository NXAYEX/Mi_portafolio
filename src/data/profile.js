// Datos personales y enlaces. Aquí se cambia el contenido del portafolio.
export const profile = {
  name: "Nayely Pérez Berna",
  firstLine: "NAYELY",
  secondLine: "PÉREZ BERNA",
  role: "Ingeniería civil informática · IA y ciencia de datos",
  pitch:
    "Convierto problemas reales en soluciones comprensibles y bien fundamentadas.",
  seeking: "Busco práctica profesional en IA y ciencia de datos, remota, híbrida o presencial.",
  email: "Nayely.perez@sansano.usm.cl",
  linkedin: "https://www.linkedin.com/in/nayely-pérez-berna-8b4466295",
  github: "https://github.com/NXAYEX",
  // El CV público va en public/cv/CV-Nayely-Perez.pdf. Para actualizarlo, reemplaza ese archivo.
  cvUrl: "/cv/CV-Nayely-Perez.pdf",
  // Cambia a true cuando hayas guardado el PDF (sin RUT, dirección, teléfono ni fecha de nacimiento).
  cvAvailable: false,
};

export const navLinks = [
  { label: "Proyectos", href: "/#proyectos" },
  { label: "Habilidades", href: "/#habilidades" },
  { label: "Sobre mí", href: "/#sobre-mi" },
  { label: "Contacto", href: "/#contacto" },
];

export const heroFacts = [
  { label: "BuBox", detail: "Tech Lead · apoyo a la lectura con dislexia" },
  { label: "OJO ON", detail: "OCR de etiquetas de precio para personas ciegas" },
  { label: "XAI", detail: "Retina con Vision Transformers y LIME · F1 > 93%" },
  { label: "planificador personal", detail: "Proyecto personal de gestion de tareas, habits tracker y otras funcionalidades."}
];

//export const portraits = [
  //{ key: "ada", caption: "Ada Lovelace", years: "1815–1852" },
  //{ key: "alan", caption: "Alan Turing", years: "1912–1954" },
//];
