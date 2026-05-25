export const personal = {
  name: "Abderrahmane Elyes",
  firstName: "Abderrahmane",
  lastName: "Elyes",
  initials: "AE",
  title: "Développeur Full Stack JS",
  subtitle: "Ingénieur Informatique · BDL",
  email: "abderrahmaneelyes66@gmail.com",
  phone: "0662252595",
  location: "Sidi Abdellah, Alger",
  address: "Cité Mohamed Okil LPP 1200 Logements, Sidi Abdellah Alger 16201",
  birthdate: "28/07/2001",
  permis: "B / A2",
  military: "Exempté",
  profile: `Développeur Full Stack JS en formation, titulaire d'un Master en ingénierie des systèmes informatiques intelligents et d'une Licence en ingénierie des systèmes d'information et logiciels, je possède une expérience polyvalente en développement web, gestion de contenu digital et service e-commerce. Autonome, rigoureux et créatif, je souhaite intégrer une équipe dynamique afin de mettre à profit mes compétences techniques et mon sens de l'adaptation.`,
};

export const stats = [
  { value: "3+", label: "Années d'études" },
  { value: "8+", label: "Projets réalisés" },
  { value: "6+", label: "Technologies" },
];

export const skills = [
  {
    icon: "💻",
    title: "Frontend",
    desc: "Développement d'interfaces web modernes et réactives.",
    color: "rgba(79,142,247,0.1)",
    tags: ["HTML", "CSS", "JavaScript", "ReactJS"],
    tagColor: "blue" as const,
  },
  {
    icon: "⚙️",
    title: "Backend",
    desc: "Création d'APIs robustes et gestion de bases de données.",
    color: "rgba(124,58,237,0.1)",
    tags: ["PHP", "Laravel", "Java", "Python", "SQL"],
    tagColor: "purple" as const,
  },
  {
    icon: "🔧",
    title: "Outils & DevOps",
    desc: "Environnement de développement professionnel et collaboratif.",
    color: "rgba(6,214,160,0.1)",
    tags: ["Git/GitHub", "VS Code", "Postman"],
    tagColor: "green" as const,
  },
  {
    icon: "🏦",
    title: "Domaine Bancaire",
    desc: "Expérience spécialisée en systèmes de paiement et traitement monétique.",
    color: "rgba(245,200,66,0.1)",
    tags: ["ISO 8583", "Visa/MC", "CIB", "MT Messages"],
    tagColor: "gold" as const,
  },
  {
    icon: "🤝",
    title: "Soft Skills",
    desc: "Aptitudes humaines et organisationnelles essentielles.",
    color: "rgba(79,142,247,0.1)",
    tags: ["Esprit d'équipe", "Adaptabilité", "Autonomie", "Créativité"],
    tagColor: "blue" as const,
  },
  {
    icon: "🌍",
    title: "Langues",
    desc: "Communication multilingue professionnelle.",
    color: "rgba(6,214,160,0.1)",
    langs: [
      { name: "Arabe", level: "Natif", pct: 100 },
      { name: "Français", level: "Courant", pct: 85 },
      { name: "Anglais", level: "Professionnel", pct: 65 },
    ],
    tags: [],
    tagColor: "green" as const,
  },
];

export const experiences = [
  {
    period: "Août 2025 — Présent",
    company: "Banque de Développement Local — BDL",
    role: "Ingénieur Informatique",
    location: "Staoueli, Alger",
    current: true,
    bullets: [
      "Développement d'applications web (PHP, Laravel, MySQL)",
      "Conception de solutions desktop métier",
      "Mise à niveau, correction et optimisation des applications existantes",
    ],
  },
  {
    period: "Avril — Juin 2022",
    company: "CNR",
    role: "Stage — Développement Web",
    location: "",
    current: false,
    bullets: ["Stage de développement web professionnel"],
  },
];

export const education = [
  {
    period: "Fév — Juil 2025",
    school: "IT COMP",
    degree: "Développeur Full Stack JS",
    location: "Bir Mourad Rais, Alger",
    bullets: [],
  },
  {
    period: "2022 — 2024",
    school: "Université d'Alger 1",
    degree: "Master — Ingénierie des Systèmes Informatiques Intelligents",
    location: "Alger",
    bullets: ["PFE : Traduction de la langue des signes en texte (IA)"],
  },
  {
    period: "2021 — 2022",
    school: "Université M'Hamed Bougera",
    degree: "Licence — Ingénierie des Systèmes d'Information et Logiciels",
    location: "Boumerdes",
    bullets: ["PFE : Application web de demande d'attestations"],
  },
  {
    period: "2018 — 2019",
    school: "Lycée Mokrani 1",
    degree: "Baccalauréat Scientifique",
    location: "Ben Aknoun",
    bullets: [],
  },
];

export const projects = [
  {
    period: "03/2026 – 04/2026",
    org: "BDL",
    title: "Rapprochement Visa / Mastercard",
    desc: "Système de rapprochement et suivi comptable des fichiers monétiques internationaux.",
    tags: ["Laravel", "PHP", "MySQL", "JS"],
    color: "accent",
  },
  {
    period: "02/2026 – 03/2026",
    org: "BDL",
    title: "Traduction ISO/MT en temps réel",
    desc: "Application Java en écoute continue pour convertir les messages ISO/MT vers les anciens formats bancaires compatibles.",
    tags: ["Java", "ISO 8583", "Multithreading"],
    color: "green",
  },
  {
    period: "03/2026 – 03/2026",
    org: "BDL",
    title: "Gestion des inscriptions & financement",
    desc: "Plateforme Laravel pour la gestion des inscriptions, du suivi des dossiers et des demandes de financement.",
    tags: ["Laravel", "PHP", "MySQL"],
    color: "purple",
  },
  {
    period: "11/2025 – 12/2025",
    org: "BDL",
    title: "Gestion des flux Mobile Paiement",
    desc: "Application Laravel pour le traitement et la gestion des transactions Mobile Paiement.",
    tags: ["Laravel", "PHP", "MySQL", "HTML/CSS"],
    color: "accent",
  },
  {
    period: "11/2025",
    org: "BDL",
    title: "Génération fichiers BC — Clôture CIB",
    desc: "Application Java générant des fichiers BC pour les opérations de clôture des cartes CIB.",
    tags: ["Java", "Oracle"],
    color: "gold",
  },
  {
    period: "09/2025 – 10/2025",
    org: "BDL",
    title: "Gestion Fichiers Monétiques & CPI",
    desc: "Applications PHP natif pour le traitement et l'intégration des fichiers monétiques et CPI.",
    tags: ["PHP", "MySQL", "Oracle", "JS"],
    color: "accent",
  },
  {
    period: "02/2024 – 06/2024",
    org: "Université Alger 1",
    title: "Traduction Langue des Signes → Texte",
    desc: "Projet IA basé sur le traitement d'image pour convertir les gestes de la langue des signes en texte en Python.",
    tags: ["Python", "Computer Vision", "IA"],
    color: "purple",
  },
  {
    period: "06/2024",
    org: "Personnel",
    title: "Messagerie Client/Serveur par Sockets",
    desc: "Application de communication temps réel en Java utilisant les sockets TCP/IP et RMI.",
    tags: ["Java", "TCP/IP", "RMI"],
    color: "green",
  },
];
