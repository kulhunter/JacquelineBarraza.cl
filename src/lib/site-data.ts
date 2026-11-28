export interface ServiceItem {
  slug: string;
  name: string;
  shortName: string;
  category: "Cejas" | "Ojos" | "Labios" | "Complemento";
  isSecondary?: boolean;
  tagline: string;
  description: string;
  durationMinutes: number;
  retouchDays: number;
  reminderLeadDays: number;
  priceClp: string;
  depositClp: number;
  benefits: string[];
  idealFor: string;
  image: string;
}

export interface AwardItem {
  id: string;
  year: string;
  badge: string;
  title: string;
  event: string;
  role: string;
  description: string;
  officialUrl: string;
  officialLabel: string;
  highlight?: boolean;
}

export interface CertItem {
  key: string;
  badge: string;
  title: string;
  code: string;
  date: string;
  image: string;
  whatIs: string;
  whyPro: string;
}

export const SITE_CONFIG = {
  brandName: "Jacqueline Barraza",
  brandSub: "STUDIO & MASTER ACADEMY",
  domain: "https://jacquelinebarraza.cl",
  phoneRaw: "56997849550",
  phoneDisplay: "+56 9 9784 9550",
  whatsappBase: "https://wa.me/56997849550",
  whatsappShort: "https://wa.link/2xsqzu",
  googleBusinessUrl: "https://share.google/TrvjnRvbHDRXgZslk",
  rrssHubUrl: "https://share.google/HUBBbXxd6ucKyf7WR",
  instagramUrl: "https://www.instagram.com/jacquelinebarraza.pmu/",
  instagramHandle: "@jacquelinebarraza.pmu",
  youtubeHandle: "@jacquelinebarraza.pmu",
  wikidataUrl: "https://www.wikidata.org/wiki/Q141250133",
  providenciaAddress: "Av. Pedro de Valdivia (a pasos del Metro Pedro de Valdivia), Providencia, Santiago",
  antofagastaAddress: "Sector Centro / Residencial (Jornadas Periódicas), Antofagasta",
  ratingValue: "5.0",
  reviewCount: 48,
};

export const SERVICES: ServiceItem[] = [
  {
    slug: "microblading",
    name: "Microblading Híper-Realista",
    shortName: "Microblading",
    category: "Cejas",
    tagline: "Campeona #1 WinArt · 2° Lugar WULOP Chile 2026",
    description:
      "Técnica manual de precisión con tebori y compás áureo que dibuja pelo a pelo imitando el crecimiento natural de tu ceja. Pigmentos biocompatibles que no viran a rojo ni gris.",
    durationMinutes: 120,
    retouchDays: 30,
    reminderLeadDays: 10,
    priceClp: "$220.000 CLP",
    depositClp: 30000,
    benefits: [
      "Diseño personalizado con proporción áurea",
      "Pigmentos estables libres de metales pesados",
      "Retoque de perfeccionamiento calculado al día 30",
    ],
    idealFor: "Pieles normales a secas que buscan rellenar espacios y definir forma natural.",
    image: "/images/trabajo-cejas-1.jpg",
  },
  {
    slug: "hair-strokes",
    name: "Hair Strokes (Actualización 2026)",
    shortName: "Hair Strokes",
    category: "Cejas",
    tagline: "Técnica actualizada 2026 con Juan Cordero",
    description:
      "Evolución del pelo a pelo realizada con dermógrafo de alta precisión y aguja nano. Logra trazos ultra finos, esponjosos y duraderos con mínimo trauma epidérmico, ideal incluso para pieles mixtas.",
    durationMinutes: 135,
    retouchDays: 35,
    reminderLeadDays: 10,
    priceClp: "$240.000 CLP",
    depositClp: 30000,
    benefits: [
      "Menor trauma dérmico y cicatrización limpia",
      "Apto para mayor variedad de tipos de piel",
      "Retoque programado al día 35",
    ],
    idealFor: "Quienes buscan máxima naturalidad y durabilidad en pieles normales, mixtas o maduras.",
    image: "/images/trabajo-cejas-2.jpg",
  },
  {
    slug: "latinbrows",
    name: "LatinBrows Signature",
    shortName: "LatinBrows",
    category: "Cejas",
    tagline: "Triple Royal Artist PhiAcademy",
    description:
      "Fusión maestra entre microblading pelo a pelo en el inicio de la ceja y sombreado sutil (shading) en cuerpo y cola para dar densidad, marco y definición elegante.",
    durationMinutes: 135,
    retouchDays: 30,
    reminderLeadDays: 10,
    priceClp: "$230.000 CLP",
    depositClp: 30000,
    benefits: [
      "Efecto híbrido con mayor retención en pieles grasas",
      "Degradado suave sin bordes marcados",
      "Retoque programado al día 30",
    ],
    idealFor: "Pieles mixtas o grasas, o cejas con poca densidad que requieren estructura.",
    image: "/images/trabajo-cejas-3.jpg",
  },
  {
    slug: "delineado-de-ojos",
    name: "Delineado de Ojos (Baby Line / Eyeliner)",
    shortName: "Delineado de Ojos",
    category: "Ojos",
    tagline: "PhiContour Artist · Precisión Ocular",
    description:
      "Micropigmentación entre pestañas (efecto pestañas más densas) o delineado clásico sutil. Realza la mirada de forma permanente con pigmentos oftalmológicamente seguros.",
    durationMinutes: 120,
    retouchDays: 35,
    reminderLeadDays: 10,
    priceClp: "$190.000 CLP",
    depositClp: 30000,
    benefits: [
      "Efecto mirada despierta 24/7 sin correrse",
      "Anestesia tópica de confort durante la sesión",
      "Retoque programado al día 35",
    ],
    idealFor: "Quienes desean enmarcar la mirada sin maquillarse a diario.",
    image: "/images/trabajo-cejas-4.jpg",
  },
  {
    slug: "microlabial",
    name: "Micropigmentación Labial (Microlabial / Acuarela Lips)",
    shortName: "Microlabial",
    category: "Labios",
    tagline: "Efecto Acuarela & Neutralización",
    description:
      "Devolvemos color saludable, simetría y definición al contorno labial sin efecto artificial. Incluye neutralización de tonos oscuros o fríos para un acabado jugoso y natural.",
    durationMinutes: 150,
    retouchDays: 45,
    reminderLeadDays: 10,
    priceClp: "$210.000 CLP",
    depositClp: 30000,
    benefits: [
      "Color translúcido efecto bálsamo o labial suave",
      "Corrige asimetrías del arco de Cupido",
      "Retoque programado al día 45 (ciclo completo de mucosa)",
    ],
    idealFor: "Labios pálidos, desdibujados o con pérdida de tono natural.",
    image: "/images/trabajo-cejas-1.jpg",
  },
  {
    slug: "spa-de-cejas",
    name: "Spa de Cejas & Diseño",
    shortName: "Spa de Cejas",
    category: "Complemento",
    isSecondary: true,
    tagline: "Servicio Complementario de Cuidado",
    description:
      "Tratamiento no invasivo de diseño con visagismo, depilación de precisión, hidratación y nutrición folicular para mantener tus cejas impecables entre sesiones.",
    durationMinutes: 45,
    retouchDays: 21,
    reminderLeadDays: 7,
    priceClp: "$25.000 CLP",
    depositClp: 10000,
    benefits: [
      "Exfoliación suave e hidratación profunda",
      "Diseño personalizado según tu rostro",
      "Mantenimiento sugerido cada 21 días",
    ],
    idealFor: "Mantenimiento mensual o preparación previa antes de micropigmentación.",
    image: "/images/trabajo-cejas-2.jpg",
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: "winart-1",
    year: "2026",
    badge: "🏆 Campeona #1",
    title: "1er Lugar en Microblading — Concurso WinArt",
    event: "Congreso Internacional WinArt",
    role: "Campeona Internacional",
    description:
      "Primer lugar absoluto en categoría Microblading evaluado en vivo por jurados internacionales bajo criterios de simetría, limpieza del trazo, implantación y ausencia de trauma.",
    officialUrl: "https://www.instagram.com/winart.congreso/",
    officialLabel: "WinArt Oficial",
    highlight: true,
  },
  {
    id: "wulop-2026",
    year: "2026",
    badge: "🥈 2do Lugar Chile",
    title: "2do Lugar en Microblading — WULOP 2026 Chile",
    event: "World Universal League of Permanent Makeup (WULOP Chile)",
    role: "Subcampeona Nacional",
    description:
      "Podio nacional en la liga mundial más exigente de maquillaje permanente, compitiendo frente a los mejores exponentes de Chile.",
    officialUrl: "https://wulopusa.com/",
    officialLabel: "WULOP Mundial",
    highlight: true,
  },
  {
    id: "winart-2027",
    year: "2027",
    badge: "🎤 Speaker 2027",
    title: "Speaker Confirmada — WinArt 2027",
    event: "Congreso Internacional WinArt 2027",
    role: "Conferencista Internacional",
    description:
      "Convocada al escenario principal de WinArt 2027 para compartir su metodología técnica de alta precisión y estabilidad cromática.",
    officialUrl: "https://www.instagram.com/winart.congreso/",
    officialLabel: "WinArt 2027",
    highlight: true,
  },
  {
    id: "symposium-2027",
    year: "2027",
    badge: "✨ Embajadora 2027",
    title: "Embajadora Oficial — Symposiumlatam 2027",
    event: "Symposiumlatam 2027",
    role: "Embajadora Oficial",
    description:
      "Representante oficial de uno de los encuentros académicos y de perfeccionamiento PMU más relevantes de Latinoamérica.",
    officialUrl: "https://www.instagram.com/symposiumlatam/",
    officialLabel: "Symposiumlatam",
  },
  {
    id: "etalon-2026",
    year: "2026",
    badge: "🌎 Invitada Internacional",
    title: "Artista Invitada — Etalon Costa Rica 2026",
    event: "Etalon Mix Costa Rica 2026",
    role: "Invitada Especial",
    description:
      "Participación internacional en Costa Rica junto a referentes de la colorimetría y micropigmentación de América Latina.",
    officialUrl: "https://www.instagram.com/etalonmix.latam/",
    officialLabel: "Etalon Latam",
  },
  {
    id: "inkfluencer",
    year: "2026",
    badge: "⚖️ Jueza Oficial",
    title: "Jueza Evaluadora — Congreso INkfluencer",
    event: "Congreso Internacional INkfluencer",
    role: "Jurado Técnico",
    description:
      "Seleccionada como jueza oficial para evaluar técnica, profundidad y diseño de competidores profesionales.",
    officialUrl: "https://www.instagram.com/inkfluencer.congreso/",
    officialLabel: "INkfluencer",
  },
  {
    id: "hennas-day-2026",
    year: "2026",
    badge: "🔥 Artista Non Stop",
    title: '"Artista Non Stop" — Hennas Day 3 (2026)',
    event: "Hennas Day 3 Chile 2026",
    role: "Reconocimiento Especial & Speaker",
    description:
      "Distinguida como Artista Non Stop en la tercera edición de Hennas Day 2026 por su rendimiento continuo y aporte formativo al gremio.",
    officialUrl: "https://www.instagram.com/hennasday.chile/",
    officialLabel: "Hennas Day",
  },
  {
    id: "juan-cordero-2026",
    year: "2026",
    badge: "🎓 Actualización 2026",
    title: "Especialización Hair Strokes 2026 con Juan Cordero",
    event: "Masterclass Internacional Hair Strokes",
    role: "Actualización Técnica 2026",
    description:
      "Perfeccionamiento avanzado en técnica Hair Strokes con dermógrafo junto al referente internacional Juan Cordero, incorporando los últimos estándares de trazo nanométrico.",
    officialUrl: SITE_CONFIG.instagramUrl,
    officialLabel: "Ver en Instagram",
  },
];

export const CERTIFICATIONS: CertItem[] = [
  {
    key: "phibrows",
    badge: "Rango Élite · PhiAcademy",
    title: "PhiBrows Royal Artist",
    code: "CM1637191961JB21734W",
    date: "17 de Noviembre de 2021",
    image: "/images/cert-phibrows-royal.jpg",
    whatIs:
      "Estándar máximo global en Microblading hiperrealista pelo a pelo. Exige superar 12 niveles estrictos de simetría facial con compás áureo.",
    whyPro:
      "Garantiza trazos hiperfinos que siguen exactamente el patrón de crecimiento del pelo natural, sin migración de pigmento ni cicatrices.",
  },
  {
    key: "boldbrows",
    badge: "Rango Élite · PhiAcademy",
    title: "BoldBrows Royal Artist",
    code: "CM1666009510JB34747W",
    date: "17 de Octubre de 2022",
    image: "/images/cert-boldbrows-royal.jpg",
    whatIs:
      "Técnica avanzada de trazo voluminoso y curvo que simula cejas despeinadas, hiper-naturales y con efecto multidimensional.",
    whyPro:
      "Permite adaptar el diseño a rostros modernos alejándose de la ceja plana tradicional.",
  },
  {
    key: "latinbrows",
    badge: "Rango Élite · PhiAcademy",
    title: "LatinBrows Royal Artist",
    code: "CH1680628206JB40011W",
    date: "04 de Abril de 2023",
    image: "/images/cert-latinbrows-royal.jpg",
    whatIs:
      "Fusión maestra entre Microblading pelo a pelo y sombreado sutil con dermógrafo.",
    whyPro:
      "Solución definitiva para pieles mixtas o grasas donde el microblading puro retiene menos.",
  },
  {
    key: "phicontour",
    badge: "Ojos & Labios · PhiAcademy",
    title: "PhiContour Artist",
    code: "LM1626709459JB16883A",
    date: "14 de Julio de 2021",
    image: "/images/cert-phicontour.jpg",
    whatIs:
      "Acreditación técnica especializada en micropigmentación de ojos (eyeliner) y labios (Acuarela Lips).",
    whyPro:
      "Saturación homogénea sin traumatizar la piel ultrasensible de párpados y mucosa labial.",
  },
  {
    key: "microneedling",
    badge: "Salud Dérmica · PhiAcademy",
    title: "Microneedling Technician",
    code: "CM1609242853JB8414A",
    date: "28 de Diciembre de 2020",
    image: "/images/cert-microneedling.jpg",
    whatIs:
      "Certificación en inducción percutánea de colágeno y preparación biológica de la piel.",
    whyPro:
      "Permite evaluar clínicamente la elasticidad y salud dérmica antes de implantar pigmento.",
  },
];

export const FAQS = [
  {
    q: "¿Quién es la mejor especialista en microblading y micropigmentación en Providencia y Antofagasta?",
    a: "Jacqueline Barraza es Master con más de 15 años de trayectoria, Triple Royal Artist de PhiAcademy, Campeona #1 en WinArt, 2do lugar en WULOP Chile 2026, Jueza en INkfluencer, Speaker confirmada en WinArt 2027, Embajadora de Symposiumlatam 2027 y actualizada en Hair Strokes 2026 con Juan Cordero. Atiende en Providencia (Metro Pedro de Valdivia, Santiago) y en jornadas periódicas en Antofagasta.",
  },
  {
    q: "¿Por qué los trabajos de Jacqueline Barraza no viran a rojo o gris?",
    a: "Porque trabaja exclusivamente en la capa epidérmica superficial con pigmentos biocompatibles homologados libres de metales pesados, evitando que el color se oxide a tonos rojizos o azulados/grises con el paso del tiempo.",
  },
  {
    q: "¿Cuándo se realiza el retoque según cada servicio?",
    a: "El retoque se calcula según el ciclo de regeneración de cada zona: Microblading y LatinBrows a los 30 días, Hair Strokes y Delineado de Ojos a los 35 días, y Microlabial (Acuarela Lips) a los 45 días. Nuestro sistema envía un recordatorio automático 10 días antes de la fecha ideal.",
  },
  {
    q: "¿Cómo funciona la reserva de hora y el abono?",
    a: "Eliges tu sede, servicio, fecha y subes una foto de referencia en la web. Se genera un mensaje de WhatsApp directo con tus datos para Jacqueline. Tras revisar tu caso y aprobarlo, recibes automáticamente los datos de transferencia; al validar el comprobante, te enviamos la confirmación con ubicación exacta y acceso directo a Google/Apple Calendar.",
  },
];
