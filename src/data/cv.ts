export interface Experience {
  dates: string;
  position: string;
  institution: string;
  activities: string[];
  country: string;
  url?: string;
}

export interface Education {
  dates: string;
  degree: string;
  institution: string;
  dissertation: string;
  country: string;
}

export interface Teaching {
  year: number;
  semester: string;
  institution: string;
  course: string;
  level?: string;
  country: string;
}

export interface VisitingScholar {
  year: number;
  semester: string;
  institution: string;
  topic: string;
  country: string;
}

export interface Grant {
  title: string;
  funder: string;
  role: string;
  amount: string;
  period: string;
  country: string;
}

export interface Award {
  title: string;
  titleEs: string;
  body: string;
  bodyEs: string;
  year: string;
  paper: string;
  coauthors: string;
  coauthorsEs: string;
  country: string;
}

export interface Skill {
  name: string;
  level: number; // 1-5
}

export interface Language {
  name: string;
  level: number; // 1-5
}

export const experience: Experience[] = [
  {
    dates: "Jan 2026 – Present",
    position: "Postdoctoral Researcher",
    institution: "D-MTEC, ETH Zurich",
    activities: [
      "Applied econometrics and causal inference",
      "Research on energy transition, climate change, and environmental justice",
    ],
    country: "Switzerland",
    url: "https://mtec.ethz.ch/",
  },
  {
    dates: "Sep 2024 – Jan 2026",
    position: "Research Economist",
    institution: "Directorate of Economic Research, Bank of Mexico",
    activities: [
      "Applied econometrics and causal inference",
      "Research on environmental and economic policy",
    ],
    country: "Mexico",
  },
  {
    dates: "Sep 2022 – Sep 2024",
    position: "Environmental Economist",
    institution: "Euro-Mediterranean Center on Climate Change (CMCC)",
    activities: [
      "Applied econometrics and causal inference",
      "Design of micro-economic agent-based models",
      "Scientific support to institutional activities",
      "Mentoring of junior scholars",
      "Study the relationship between digitalization and the environment",
    ],
    country: "Italy",
    url: "https://www.cmcc.it/",
  },
  {
    dates: "Sep 2020 – Sep 2022",
    position: "Postdoctoral Researcher",
    institution: "Euro-Mediterranean Center on Climate Change (CMCC)",
    activities: [
      "Applied econometrics and causal inference",
      "Scientific support to institutional activities",
      "Study the relationship between digitalization and the environment",
    ],
    country: "Italy",
    url: "https://www.cmcc.it/",
  },
  {
    dates: "Apr 2017 – Sep 2020",
    position: "Research Associate",
    institution: "German Institute of Economic Research (DIW Berlin)",
    activities: [
      "Publication of scientific articles on energy and environmental economics",
      "Research on the effects of air pollution and air pollution control policies on productivity, health, and wellbeing",
    ],
    country: "Germany",
    url: "https://www.diw.de/en",
  },
  {
    dates: "Nov 2019 – Aug 2020",
    position: "Research Associate",
    institution: "Hertie School of Governance",
    activities: [
      "Study the relationship between daylight savings and transit patterns",
    ],
    country: "Germany",
    url: "https://www.hertie-school.org/en/",
  },
  {
    dates: "Sep 2012 – Sep 2014",
    position: "Business Executive",
    institution: "Banco del Bajío SA",
    activities: [
      "Financial advice to small and medium-sized companies",
    ],
    country: "Mexico",
    url: "https://www.bb.com.mx",
  },
];

export const education: Education[] = [
  {
    dates: "2017 – 2020",
    degree: "Doctor of Economics (Summa Cum Laude)",
    institution: "Berlin Institute of Technology (TU Berlin)",
    dissertation: "An Econometric Analysis of Environmental Phenomena",
    country: "Germany",
  },
  {
    dates: "2014 – 2016",
    degree: "M.S. Economics & Management",
    institution: "Humboldt University of Berlin",
    dissertation: "Electricity Production from Renewable Sources in Mexico: A Time Series Analysis",
    country: "Germany",
  },
  {
    dates: "2007 – 2012",
    degree: "B.S. International Business",
    institution: "University of La Salle Bajío",
    dissertation: "A Project of Foreign Direct Investment between Mexico and Colombia",
    country: "Mexico",
  },
];

export const grants: Grant[] = [
  {
    title: "Evaluating Non-price and Economic Instruments for Demand Evening in Mobility and Transport (EVEN-DEMAND)",
    funder: "Swiss Federal Office of Energy (SFOE)",
    role: "Principal Investigator",
    amount: "CHF 220,000",
    period: "2027–2029",
    country: "Switzerland",
  },
];

export const awards: Award[] = [
  {
    title: "Invited Researcher, Abdul Latif Jameel Poverty Action Lab (J-PAL)",
    titleEs: "Investigador Invitado, Abdul Latif Jameel Poverty Action Lab (J-PAL)",
    body: "",
    bodyEs: "",
    year: "2026–Present",
    paper: "",
    coauthors: "",
    coauthorsEs: "",
    country: "",
  },
  {
    title: "Candidate, Mexican National System of Researchers (SNII)",
    titleEs: "Candidato, Sistema Nacional de Investigadoras e Investigadores (SNII)",
    body: "SECIHTI, Cátedras de la Diáspora Mexicana program, host institution CIDE",
    bodyEs: "SECIHTI, programa Cátedras de la Diáspora Mexicana, institución de acogida CIDE",
    year: "2027–2030",
    paper: "",
    coauthors: "",
    coauthorsEs: "",
    country: "Mexico",
  },
  {
    title: "Honorable Mention, Premio Banamex de Economía",
    titleEs: "Mención Honorífica, Premio Banamex de Economía",
    body: "Research category",
    bodyEs: "Categoría Investigación",
    year: "2026",
    paper: "The Transnational Effect of Temperature on Remittances",
    coauthors: "With Daniel Osuna-Gómez and Gonzalo Ares de Parga-Regalado",
    coauthorsEs: "Con Daniel Osuna-Gómez y Gonzalo Ares de Parga-Regalado",
    country: "Mexico",
  },
  {
    title: "Third Place, Best Paper Competition",
    titleEs: "Tercer lugar, concurso al mejor artículo",
    body: "Essen Health Conference 2026, University of Duisburg-Essen",
    bodyEs: "Essen Health Conference 2026, Universidad de Duisburg-Essen",
    year: "2026",
    paper: "When the Boundary Layer Drops: Air Quality and Healthcare Use in Mexico",
    coauthors: "With Piero Basaglia",
    coauthorsEs: "Con Piero Basaglia",
    country: "Germany",
  },
  {
    title: "CONACYT Scholarship for Graduate Studies Abroad",
    titleEs: "Beca CONACYT para estudios de posgrado en el extranjero",
    body: "M.S. (Humboldt University of Berlin) and PhD (DIW Berlin)",
    bodyEs: "Maestría (Universidad Humboldt de Berlín) y doctorado (DIW Berlín)",
    year: "2014–2020",
    paper: "",
    coauthors: "",
    coauthorsEs: "",
    country: "Mexico",
  },
];

export const teaching: Teaching[] = [
  {
    year: 2026,
    semester: "Fall",
    institution: "ETH Zurich",
    course: "Designing Public Policy Research (Quasi-Experimental Methods)",
    country: "Switzerland",
  },
  {
    year: 2026,
    semester: "Spring",
    institution: "University of Bologna",
    course: "Environmental Economics and Policy",
    country: "Italy",
  },
  {
    year: 2025,
    semester: "Spring",
    institution: "University of Bologna",
    course: "Environmental Economics and Policy",
    country: "Italy",
  },
  {
    year: 2024,
    semester: "Winter",
    institution: "University of Bologna",
    course: "Environmental Economics and Policy",
    country: "Italy",
  },
  {
    year: 2024,
    semester: "Spring",
    institution: "University of Bologna",
    course: "Environmental Economics and Policy",
    country: "Italy",
  },
  {
    year: 2024,
    semester: "Spring",
    institution: "Politecnico di Milano",
    course: "Global Environmental Challenges",
    country: "Italy",
  },
  {
    year: 2023,
    semester: "Spring",
    institution: "University of Bologna",
    course: "Environmental Economics and Policy",
    country: "Italy",
  },
  {
    year: 2020,
    semester: "Summer",
    institution: "Berlin University of Technology",
    course: "Applied Econometrics for Energy and Environmental Economics",
    level: "Ph.D.",
    country: "Germany",
  },
  {
    year: 2019,
    semester: "Summer",
    institution: "Berlin University of Technology",
    course: "Applied Econometrics for Energy and Environmental Economics",
    level: "Ph.D.",
    country: "Germany",
  },
];

export const visitingScholar: VisitingScholar[] = [
  {
    year: 2024,
    semester: "Fall",
    institution: "KDI School of Public Policy",
    topic: "Environmental Economics and Policy",
    country: "South Korea",
  },
  {
    year: 2024,
    semester: "Fall",
    institution: "University of Tokyo",
    topic: "Comparing decarbonisation scenarios across the Atlantic",
    country: "Japan",
  },
  {
    year: 2023,
    semester: "Spring",
    institution: "University of Verona",
    topic: "Environmental Economics",
    country: "Italy",
  },
  {
    year: 2023,
    semester: "Spring",
    institution: "KDI School of Public Policy",
    topic: "Environmental Economics and Policy",
    country: "South Korea",
  },
];

export const technicalSkills: Skill[] = [
  { name: "R / RStudio", level: 5 },
  { name: "Quarto", level: 5 },
  { name: "Git", level: 5 },
  { name: "GAMS", level: 4 },
  { name: "Julia", level: 3 },
  { name: "Python", level: 2 },
];

export const languages: Language[] = [
  { name: "Spanish", level: 5 },
  { name: "English", level: 5 },
  { name: "Italian", level: 4 },
  { name: "German", level: 3 },
];
