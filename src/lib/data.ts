export type Lang = "es" | "en";

export const UI = {
  es: {
    nav_about: "Sobre mí", nav_exp: "Experiencia", nav_skills: "Skills", nav_projects: "Proyectos", nav_contact: "Contacto",
    hero_badge: "Disponible para nuevos proyectos",
    hero_hi: "Hola, soy",
    hero_sub: "Apasionado por el diseño de interfaces de usuario. Creo experiencias visuales impactantes y funcionales, con enfoque organizado y dedicación constante a la excelencia.",
    hero_cta1: "Ver proyectos", hero_cta2: "Contáctame",
    stat_years: "Años de experiencia", stat_roles: "Roles profesionales", stat_certs: "Certificaciones",
    about_kicker: "Sobre mí",
    about_title: "Ingeniero enfocado en construir y conectar",
    about_p1: "Soy Ingeniero de Sistemas titulado por la Universidad Peruana Unión. Mi enfoque organizado y dedicación constante a la excelencia me impulsan a buscar soluciones innovadoras, manteniéndome al tanto de las últimas tendencias en desarrollo y diseño.",
    about_p2: "He liderado equipos técnicos, desarrollado aplicaciones web y trabajado en infraestructura de redes. Comprometido con ofrecer lo mejor en cada proyecto para lograr un impacto positivo.",
    about_edu: "Ing. de Sistemas", about_focus: "Dev Web · Redes · UI", about_focus_sub: "Áreas de especialización",
    about_lead: "Tech Lead", about_lead_sub: "Liderazgo de equipos",
    exp_kicker: "Trayectoria", exp_title: "Experiencia y Educación", exp_work: "Experiencia Laboral", exp_education: "Educación",
    skills_kicker: "Capacidades", skills_title: "Habilidades y Tecnologías", skills_stack: "Stack & Herramientas", skills_certs: "Certificaciones",
    proj_kicker: "Portafolio", proj_title: "Proyectos Destacados", proj_note: "Ejemplos editables — reemplaza con tus proyectos reales.",
    contact_kicker: "Contacto", contact_title: "¿Construimos algo juntos?",
    contact_sub: "Estoy abierto a nuevas oportunidades y colaboraciones. Escríbeme y respondo pronto.",
    contact_email: "Email", contact_phone: "Teléfono", contact_cta: "Enviar mensaje",
    footer: "Ingeniero de Sistemas",
  },
  en: {
    nav_about: "About", nav_exp: "Experience", nav_skills: "Skills", nav_projects: "Projects", nav_contact: "Contact",
    hero_badge: "Available for new projects",
    hero_hi: "Hi, I'm",
    hero_sub: "Passionate about user interface design. I build impactful, functional visual experiences with an organized approach and a constant dedication to excellence.",
    hero_cta1: "View projects", hero_cta2: "Get in touch",
    stat_years: "Years of experience", stat_roles: "Professional roles", stat_certs: "Certifications",
    about_kicker: "About me",
    about_title: "An engineer focused on building and connecting",
    about_p1: "I'm a Systems Engineer certified by Universidad Peruana Unión. My organized approach and constant dedication to excellence drive me to seek innovative solutions, staying on top of the latest trends in development and design.",
    about_p2: "I have led technical teams, developed web applications and worked on network infrastructure. Committed to delivering my best on every project to create a positive impact.",
    about_edu: "Systems Engineer", about_focus: "Web Dev · Networks · UI", about_focus_sub: "Areas of expertise",
    about_lead: "Tech Lead", about_lead_sub: "Team leadership",
    exp_kicker: "Journey", exp_title: "Experience & Education", exp_work: "Work Experience", exp_education: "Education",
    skills_kicker: "Capabilities", skills_title: "Skills & Technologies", skills_stack: "Stack & Tools", skills_certs: "Certifications",
    proj_kicker: "Portfolio", proj_title: "Featured Projects", proj_note: "Editable examples — replace with your real projects.",
    contact_kicker: "Contact", contact_title: "Shall we build something together?",
    contact_sub: "I'm open to new opportunities and collaborations. Drop me a line and I'll reply soon.",
    contact_email: "Email", contact_phone: "Phone", contact_cta: "Send message",
    footer: "Systems Engineer",
  },
} as const;

export type UIKey = keyof typeof UI["es"];

type TimelineEntry = { role: string; org: string; date: string; desc: string };
export type TimelineItem = Record<Lang, TimelineEntry>;

export const EXPERIENCE: TimelineItem[] = [
  { es: { role: "Tech Lead — Sistema Académico", org: "Universidad Peruana Unión", date: "2024 — 2026", desc: "Liderazgo técnico del sistema académico institucional." },
    en: { role: "Tech Lead — Academic System", org: "Universidad Peruana Unión", date: "2024 — 2026", desc: "Technical leadership of the institutional academic system." } },
  { es: { role: "Analista de Sistemas Junior", org: "GRUPORAMOS R&C E.I.R.L.", date: "Ago — Nov 2023", desc: "Análisis de sistemas con compromiso y responsabilidad ejemplar." },
    en: { role: "Junior Systems Analyst", org: "GRUPORAMOS R&C E.I.R.L.", date: "Aug — Nov 2023", desc: "Systems analysis with exemplary commitment and responsibility." } },
  { es: { role: "Desarrollador Junior de Apps Web", org: "INNOVA ALIMENTOS E.I.R.L.", date: "Ene — Jul 2023", desc: "Desarrollo de aplicaciones web demostrando puntualidad y honradez." },
    en: { role: "Junior Web App Developer", org: "INNOVA ALIMENTOS E.I.R.L.", date: "Jan — Jul 2023", desc: "Web application development with punctuality and integrity." } },
  { es: { role: "Practicante — Área de TI", org: "Clínica Americana de Juliaca", date: "May — Nov 2022", desc: "Prácticas pre-profesionales en TI (700 horas)." },
    en: { role: "Intern — IT Department", org: "Clínica Americana de Juliaca", date: "May — Nov 2022", desc: "Pre-professional IT internship (700 hours)." } },
];

export const EDUCATION: TimelineItem[] = [
  { es: { role: "Ingeniero de Sistemas", org: "Universidad Peruana Unión", date: "2025", desc: "Título profesional de Ingeniero de Sistemas." },
    en: { role: "Systems Engineer", org: "Universidad Peruana Unión", date: "2025", desc: "Professional degree in Systems Engineering." } },
  { es: { role: "Bachiller en Ingeniería de Sistemas", org: "Universidad Peruana Unión", date: "2019 — 2024", desc: "Grado de bachiller en ingeniería de sistemas." },
    en: { role: "Bachelor in Systems Engineering", org: "Universidad Peruana Unión", date: "2019 — 2024", desc: "Bachelor's degree in systems engineering." } },
];

export const TYPED: Record<Lang, string[]> = {
  es: ["Ingeniero de Sistemas", "Desarrollador Web", "Especialista en Redes", "Diseñador UI/UX"],
  en: ["Systems Engineer", "Web Developer", "Network Specialist", "UI/UX Designer"],
};

export type SkillBar = { es: string; en: string; level: number };
export const SKILL_BARS: SkillBar[] = [
  { es: "Desarrollo Web", en: "Web Development", level: 90 },
  { es: "Redes & Cableado", en: "Networking & Cabling", level: 85 },
  { es: "Ingeniería de Sistemas", en: "Systems Engineering", level: 88 },
  { es: "Diseño UI/UX", en: "UI/UX Design", level: 82 },
  { es: "Soporte TI", en: "IT Support", level: 80 },
];

/** `icon` is a key resolved to a react-icons component in the Skills view.
 *  `color` is the brand hex (theme gold for non-brand concepts). */
export type Chip = { label: string; icon: string; color: string };
export const CHIPS: Chip[] = [
  { label: "HTML", icon: "html", color: "#E34F26" },
  { label: "CSS", icon: "css", color: "#1572B6" },
  { label: "JavaScript", icon: "js", color: "#F7DF1E" },
  { label: "Tailwind", icon: "tailwind", color: "#06B6D4" },
  { label: "React", icon: "react", color: "#61DAFB" },
  { label: "SQL", icon: "sql", color: "#E3C16F" },
  { label: "Git", icon: "git", color: "#F05032" },
  { label: "Redes WiFi", icon: "wifi", color: "#E3C16F" },
  { label: "Cableado de Cobre", icon: "cable", color: "#E3C16F" },
  { label: "Windows", icon: "windows", color: "#0078D6" },
  { label: "Linux", icon: "linux", color: "#FCC624" },
  { label: "UI Design", icon: "ui", color: "#1B8A66" },
];

export type Cert = Record<Lang, { t: string; o: string }>;
export const CERTS: Cert[] = [
  { es: { t: "Cableado Estructurado en Sistemas de Cobre", o: "Satra · 2025" }, en: { t: "Structured Copper Cabling Systems", o: "Satra · 2025" } },
  { es: { t: "Computación y Herramientas Digitales", o: "Skill · 2022 · Nota 20" }, en: { t: "Computing & Digital Tools", o: "Skill · 2022 · Grade 20" } },
  { es: { t: "Infocont — Obligaciones Empresariales", o: "Tecnotronic · 2020 · 40h" }, en: { t: "Infocont — Business Obligations", o: "Tecnotronic · 2020 · 40h" } },
  { es: { t: "Equipos de Cómputo y Mantenimiento", o: "Clanar · 2015 · 140h" }, en: { t: "Computer Equipment & Maintenance", o: "Clanar · 2015 · 140h" } },
  { es: { t: "Redes Inalámbricas (Wireless)", o: "Clanar · 2015 · 140h" }, en: { t: "Wireless Networks", o: "Clanar · 2015 · 140h" } },
];

export type Project = Record<Lang, { t: string; tag: string; d: string }> & { color: string };
export const PROJECTS: Project[] = [
  { es: { t: "Sistema Académico", tag: "Tech Lead", d: "Plataforma de gestión académica universitaria liderada como Tech Lead." },
    en: { t: "Academic System", tag: "Tech Lead", d: "University academic management platform led as Tech Lead." }, color: "from-accent/20 to-accent2/20" },
  { es: { t: "App Web Empresarial", tag: "Desarrollo", d: "Aplicación web para gestión interna de procesos de negocio." },
    en: { t: "Enterprise Web App", tag: "Development", d: "Web application for internal business process management." }, color: "from-accent2/20 to-accent/20" },
  { es: { t: "Infraestructura de Red", tag: "Redes", d: "Diseño e instalación de cableado estructurado y redes WiFi." },
    en: { t: "Network Infrastructure", tag: "Networking", d: "Design and installation of structured cabling and WiFi networks." }, color: "from-accent2/20 to-accent/20" },
];
