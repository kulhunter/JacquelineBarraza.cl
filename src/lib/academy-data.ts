export interface CourseLesson {
  id: string;
  title: string;
  duration: string;
  youtubeId: string;
  summary: string;
}

export interface CoursePdf {
  id: string;
  title: string;
  pages: number;
  contentLines: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface AcademyCourse {
  slug: string;
  title: string;
  subtitle: string;
  priceClp: string;
  priceNum: number;
  level: string;
  durationLabel: string;
  description: string;
  lessons: CourseLesson[];
  pdfs: CoursePdf[];
  quiz: QuizQuestion[];
  passingScore: number;
}

export const ACADEMY_HEADER_YOUTUBE_ID = "_CyQIvP5-II";

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    slug: "visagismo-compas-aureo",
    title: "Visagismo & Compás Áureo para Cejas",
    subtitle: "Simetría exacta en 5 minutos sin plantillas genéricas",
    priceClp: "$100.000 CLP",
    priceNum: 100000,
    level: "Inicial / Intermedio",
    durationLabel: "4 clases en video + 2 guías PDF",
    description:
      "Domina la lectura ósea del rostro, el uso profesional del compás áureo (Phi) y el mapping con hilo para diseñar cejas armónicas antes de tocar la piel.",
    lessons: [
      {
        id: "vis-1",
        title: "Clase 1: Morfología ósea y puntos anatómicos clave",
        duration: "14 min",
        youtubeId: "_CyQIvP5-II",
        summary: "Cómo identificar el inicio, punto alto y cola según la estructura frontal.",
      },
      {
        id: "vis-2",
        title: "Clase 2: Uso del Compás Áureo (proporción 1.618)",
        duration: "18 min",
        youtubeId: "_CyQIvP5-II",
        summary: "Calibración del compás y verificación de simetría bilateral.",
      },
      {
        id: "vis-3",
        title: "Clase 3: Mapping limpio con hilo y lápiz dermatográfico",
        duration: "20 min",
        youtubeId: "_CyQIvP5-II",
        summary: "Líneas guía nítidas que no se borran durante el procedimiento.",
      },
      {
        id: "vis-4",
        title: "Clase 4: Corrección de asimetrías severas en vivo",
        duration: "16 min",
        youtubeId: "_CyQIvP5-II",
        summary: "Casos reales de cejas desniveladas y cómo equilibrarlas sin artificialidad.",
      },
    ],
    pdfs: [
      {
        id: "pdf-vis-1",
        title: "Manual de Visagismo y Proporción Áurea (PDF)",
        pages: 14,
        contentLines: [
          "1. Principio de Proporción Áurea (1:1.618) aplicado al tercio superior facial.",
          "2. Puntos de referencia: Aleta nasal, canto interno, iris lateral y canto externo.",
          "3. Checklist de aprobación de diseño con la clienta antes de iniciar pigmentación.",
        ],
      },
      {
        id: "pdf-vis-2",
        title: "Plantillas de Práctica de Simetría (PDF)",
        pages: 8,
        contentLines: [
          "Ejercicios de trazado de arcos en distintos tipos de rostro (ovalado, redondo, cuadrado).",
          "Guía de errores frecuentes en la cola de la ceja (efecto caída triste).",
        ],
      },
    ],
    passingScore: 75,
    quiz: [
      {
        id: "q1",
        question: "¿Cuál es la proporción matemática base del compás áureo utilizado en visagismo?",
        options: ["1 : 1.618", "1 : 2.50", "1 : 1.15", "2 : 3.00"],
        correctIndex: 0,
      },
      {
        id: "q2",
        question: "¿Qué se debe hacer siempre antes de comenzar a implantar pigmento?",
        options: [
          "Usar una plantilla estándar plástica",
          "Aprobar el diseño de mapping junto a la clienta frente al espejo",
          "Aplicar anestesia sin medir",
          "Depilar toda la ceja natural",
        ],
        correctIndex: 1,
      },
      {
        id: "q3",
        question: "Si la cola de la ceja termina más abajo que el inicio, ¿qué efecto produce?",
        options: [
          "Mirada más abierta",
          "Efecto de rostro triste o caído",
          "Mayor volumen frontal",
          "Ningún efecto visual",
        ],
        correctIndex: 1,
      },
      {
        id: "q4",
        question: "¿Qué herramienta garantiza líneas guía rectas y simétricas en el rostro?",
        options: [
          "Hilo entintado + compás áureo",
          "Brocha de rubor",
          "Solo cálculo visual al azar",
          "Pinza de depilación",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    slug: "colorimetria-cero-virajes",
    title: "Colorimetría Clínica & Cero Virajes",
    subtitle: "Evita que tus trabajos cambien a rojo, azul o gris",
    priceClp: "$150.000 CLP",
    priceNum: 150000,
    level: "Intermedio",
    durationLabel: "5 clases en video + Tabla Fitzpatrick PDF",
    description:
      "Aprende la química de los pigmentos orgánicos e inorgánicos, lectura de subtonos fríos/cálidos y neutralización segura de cejas oxidadas.",
    lessons: [
      {
        id: "col-1",
        title: "Clase 1: Escala de Fitzpatrick y subtonos de piel",
        duration: "17 min",
        youtubeId: "_CyQIvP5-II",
        summary: "Cómo diagnosticar el subtono real antes de elegir el pigmento.",
      },
      {
        id: "col-2",
        title: "Clase 2: Pigmentos orgánicos vs. inorgánicos",
        duration: "21 min",
        youtubeId: "_CyQIvP5-II",
        summary: "Por qué ocurren los virajes a rojo o gris y cómo evitarlos.",
      },
      {
        id: "col-3",
        title: "Clase 3: Neutralización de trabajos antiguos oxidados",
        duration: "19 min",
        youtubeId: "_CyQIvP5-II",
        summary: "Cuándo neutralizar y cuándo derivar a remoción.",
      },
      {
        id: "col-4",
        title: "Clase 4: Mezclas exactas para tonos latinos",
        duration: "15 min",
        youtubeId: "_CyQIvP5-II",
        summary: "Fórmulas probadas para pieles chilenas y latinoamericanas.",
      },
      {
        id: "col-5",
        title: "Clase 5: Evolución del color en piel cicatrizada (Día 30)",
        duration: "14 min",
        youtubeId: "_CyQIvP5-II",
        summary: "Lectura real del resultado sanado vs. recién terminado.",
      },
    ],
    pdfs: [
      {
        id: "pdf-col-1",
        title: "Guía Clínica de Colorimetría y Neutralización (PDF)",
        pages: 18,
        contentLines: [
          "1. Estrella de Oswald aplicada a pigmentología dérmica.",
          "2. Tabla de diagnóstico Fitzpatrick I al VI.",
          "3. Protocolo de neutralización para cejas rojizas, azuladas y verdosas.",
        ],
      },
    ],
    passingScore: 75,
    quiz: [
      {
        id: "q1",
        question: "¿Qué causa principalmente que un microblading vire a tono gris o azulado?",
        options: [
          "Implantar demasiado profundo en la dermis reticular",
          "Usar compás áureo",
          "Limpiar con suero fisiológico",
          "Hacer mapping con hilo",
        ],
        correctIndex: 0,
      },
      {
        id: "q2",
        question: "¿Con qué tono se neutraliza una ceja antigua con viraje rojizo?",
        options: ["Naranja", "Verde / Oliva", "Violeta", "Negro puro"],
        correctIndex: 1,
      },
      {
        id: "q3",
        question: "¿En qué capa de la piel debe depositarse el pigmento?",
        options: [
          "Hipodermis profunda",
          "Capa córnea superficial",
          "Unión dermoepidérmica / dermis papilar superficial",
          "Tejido muscular",
        ],
        correctIndex: 2,
      },
      {
        id: "q4",
        question: "¿Cuándo se evalúa el color definitivo real de un procedimiento?",
        options: ["A las 2 horas", "Al día 3", "Entre los 30 y 45 días cicatrizado", "Al día siguiente"],
        correctIndex: 2,
      },
    ],
  },
  {
    slug: "bioseguridad-profundidad-latex",
    title: "Bioseguridad, Profundidad & Calibración en Látex",
    subtitle: "Domina la presión exacta antes de tocar piel real",
    priceClp: "$190.000 CLP",
    priceNum: 190000,
    level: "Inicial / Perfeccionamiento",
    durationLabel: "5 clases en video + Cuadernillo Látex PDF",
    description:
      "Basado en el exitoso taller Latex Day de Jacqueline Barraza. Corrige el ángulo de aguja, tensión en 3 puntos y control milimétrico de profundidad.",
    lessons: [
      {
        id: "lat-1",
        title: "Clase 1: Bioseguridad clínica y preparación de cabina",
        duration: "16 min",
        youtubeId: "_CyQIvP5-II",
        summary: "Barreras de protección, esterilización y manejo de desechos.",
      },
      {
        id: "lat-2",
        title: "Clase 2: Ángulo de 90° y tensión en 3 puntos",
        duration: "22 min",
        youtubeId: "_CyQIvP5-II",
        summary: "Cómo evitar trazos dobles o abiertos por mala tensión.",
      },
      {
        id: "lat-3",
        title: "Clase 3: Calibración de profundidad sobre látex",
        duration: "24 min",
        youtubeId: "_CyQIvP5-II",
        summary: "El sonido y la resistencia correcta de la piel sintética.",
      },
      {
        id: "lat-4",
        title: "Clase 4: Flujo de trazos y conexiones limpias",
        duration: "19 min",
        youtubeId: "_CyQIvP5-II",
        summary: "Espina central, inicios suaves y transiciones naturales.",
      },
      {
        id: "lat-5",
        title: "Clase 5: Errores de principiante y cómo corregirlos",
        duration: "15 min",
        youtubeId: "_CyQIvP5-II",
        summary: "Diagnóstico visual de trazos en látex.",
      },
    ],
    pdfs: [
      {
        id: "pdf-lat-1",
        title: "Cuadernillo de Entrenamiento en Látex (PDF)",
        pages: 20,
        contentLines: [
          "1. Ejercicios progresivos de curvatura y espaciado de trazos.",
          "2. Lista de verificación de bioseguridad antes de cada clienta.",
        ],
      },
    ],
    passingScore: 75,
    quiz: [
      {
        id: "q1",
        question: "¿Para qué sirve estirar la piel en 3 puntos durante el trazo?",
        options: [
          "Para que duela más",
          "Para lograr un corte limpio y evitar trazos irregulares",
          "Para gastar más pigmento",
          "Solo por estética",
        ],
        correctIndex: 1,
      },
      {
        id: "q2",
        question: "¿Qué ocurre si la aguja entra en ángulo inclinado y no perpendicular?",
        options: [
          "El trazo se ve borroso y más grueso al cicatrizar",
          "Dura el doble de años",
          "No entra nada de pigmento",
          "Se vuelve más fino",
        ],
        correctIndex: 0,
      },
      {
        id: "q3",
        question: "¿Qué elemento es obligatorio desechar tras cada clienta?",
        options: [
          "El espejo",
          "Las agujas/cartuchos y anillos de pigmento",
          "El compás metálico",
          "La camilla",
        ],
        correctIndex: 1,
      },
      {
        id: "q4",
        question: "¿Por qué se entrena primero sobre látex de alta densidad?",
        options: [
          "Para memorizar presión, profundidad y patrón sin dañar piel real",
          "Porque no requiere pigmento",
          "Para ahorrar tiempo",
          "Para evitar usar guantes",
        ],
        correctIndex: 0,
      },
    ],
  },
  {
    slug: "microblading-metodo-winart",
    title: "Microblading Híper-Realista (Método WinArt)",
    subtitle: "La técnica exacta con la que Jacqueline ganó el 1er Lugar",
    priceClp: "$290.000 CLP",
    priceNum: 290000,
    level: "Profesional",
    durationLabel: "8 clases en video + Manual Completo PDF",
    description:
      "Programa completo paso a paso de Microblading pelo a pelo: desde el diagnóstico de piel y diseño, hasta ejecución en piel real, alopecia y retoque al día 30.",
    lessons: [
      { id: "mb-1", title: "Clase 1: Criterios de excelencia y anatomía de la ceja", duration: "18 min", youtubeId: "_CyQIvP5-II", summary: "Estándares de campeonato aplicados a clientas reales." },
      { id: "mb-2", title: "Clase 2: Diagnóstico de pieles aptas y contraindicaciones", duration: "16 min", youtubeId: "_CyQIvP5-II", summary: "Cuándo hacer microblading y cuándo elegir técnica mixta." },
      { id: "mb-3", title: "Clase 3: Patrón de trazos hiperrealistas (Espina 3 y 6)", duration: "25 min", youtubeId: "_CyQIvP5-II", summary: "Construcción de volumen natural sin huecos." },
      { id: "mb-4", title: "Clase 4: Casos reales de alopecia y cejas sin vello", duration: "22 min", youtubeId: "_CyQIvP5-II", summary: "Estrategia de densidad progresiva." },
      { id: "mb-5", title: "Clase 5: Ejecución completa en modelo real (Parte 1)", duration: "28 min", youtubeId: "_CyQIvP5-II", summary: "Primera pasada y fijación de estructura." },
      { id: "mb-6", title: "Clase 6: Ejecución completa en modelo real (Parte 2)", duration: "24 min", youtubeId: "_CyQIvP5-II", summary: "Relleno sutil y sellado de pigmento." },
      { id: "mb-7", title: "Clase 7: Cuidados post y evolución días 1 al 30", duration: "14 min", youtubeId: "_CyQIvP5-II", summary: "Cómo guiar a la clienta durante el sanado." },
      { id: "mb-8", title: "Clase 8: Sesión de retoque al día 30", duration: "18 min", youtubeId: "_CyQIvP5-II", summary: "Evaluación de retención y perfeccionamiento final." },
    ],
    pdfs: [
      {
        id: "pdf-mb-1",
        title: "Manual Maestro Microblading WinArt (PDF)",
        pages: 32,
        contentLines: [
          "1. Ficha clínica de evaluación y consentimiento informado.",
          "2. Patrones de crecimiento de vello natural y conexiones.",
          "3. Protocolo de aftercare y calendario de retoque al día 30.",
        ],
      },
    ],
    passingScore: 80,
    quiz: [
      {
        id: "q1",
        question: "¿Qué tipo de piel retiene mejor el microblading manual puro?",
        options: ["Piel muy grasa con poros dilatados", "Piel normal a seca", "Piel con dermatitis activa", "Cualquier cicatriz queloide"],
        correctIndex: 1,
      },
      {
        id: "q2",
        question: "¿En qué día se recomienda realizar el retoque de perfeccionamiento en Microblading?",
        options: ["Día 7", "Día 15", "Día 30", "Día 90"],
        correctIndex: 2,
      },
      {
        id: "q3",
        question: "¿Qué diferencia un resultado hiperrealista en casos de alopecia?",
        options: [
          "Hacer trazos rectos paralelos",
          "Respetar direcciones curvas orgánicas, grosor variable y espacios de luz",
          "Rellenar todo en bloque sólido",
          "Usar pigmento negro puro",
        ],
        correctIndex: 1,
      },
      {
        id: "q4",
        question: "¿Cuál es una contraindicación temporal para realizar microblading?",
        options: ["Tener poco vello", "Uso reciente de isotretinoína (Roaccutan) o embarazo", "Usar lentes ópticos", "Tener piel seca"],
        correctIndex: 1,
      },
    ],
  },
  {
    slug: "microlabial-neutralizacion",
    title: "Microlabial & Neutralización de Labios",
    subtitle: "Acuarela Lips, contorno natural y labios oscuros",
    priceClp: "$350.000 CLP",
    priceNum: 350000,
    level: "Profesional",
    durationLabel: "7 clases en video + Protocolo Labial PDF",
    description:
      "Domina la micropigmentación labial con dermógrafo: saturación en capas suaves (Acuarela Lips), corrección de labios fríos/oscuros y retoque al día 45.",
    lessons: [
      { id: "lab-1", title: "Clase 1: Anatomía de la mucosa labial y anestesia", duration: "17 min", youtubeId: "_CyQIvP5-II", summary: "Control de edema y confort de la clienta." },
      { id: "lab-2", title: "Clase 2: Diseño de arco de Cupido y simetría", duration: "18 min", youtubeId: "_CyQIvP5-II", summary: "Respetar el borde bermellón sin salir de la mucosa." },
      { id: "lab-3", title: "Clase 3: Neutralización de labios oscuros o violáceos", duration: "22 min", youtubeId: "_CyQIvP5-II", summary: "Cómo aclarar e iluminar antes de aplicar el tono objetivo." },
      { id: "lab-4", title: "Clase 4: Técnica pendular y pixelado Acuarela Lips", duration: "26 min", youtubeId: "_CyQIvP5-II", summary: "Pasadas uniformes sin bordes marcados." },
      { id: "lab-5", title: "Clase 5: Demostración en modelo real", duration: "30 min", youtubeId: "_CyQIvP5-II", summary: "Paso a paso completo en cabina." },
      { id: "lab-6", title: "Clase 6: Prevención de herpes y cuidados post", duration: "14 min", youtubeId: "_CyQIvP5-II", summary: "Protocolo médico preventivo y bálsamos." },
      { id: "lab-7", title: "Clase 7: Retoque y estabilización al día 45", duration: "15 min", youtubeId: "_CyQIvP5-II", summary: "Por qué los labios requieren 45 días antes del retoque." },
    ],
    pdfs: [
      {
        id: "pdf-lab-1",
        title: "Protocolo Clínico Microlabial & Acuarela Lips (PDF)",
        pages: 24,
        contentLines: [
          "1. Ciclo de regeneración de la mucosa labial (45 días).",
          "2. Guía de neutralizadores cálidos para labios fríos.",
        ],
      },
    ],
    passingScore: 80,
    quiz: [
      {
        id: "q1",
        question: "¿A los cuántos días se programa el retoque de micropigmentación labial?",
        options: ["Día 10", "Día 20", "Día 45", "Día 5"],
        correctIndex: 2,
      },
      {
        id: "q2",
        question: "¿Qué caracteriza el efecto Acuarela Lips?",
        options: [
          "Un delineado grueso y oscuro",
          "Saturación translúcida y natural sin bordes rígidos",
          "Aumento con ácido hialurónico",
          "Uso de tebori manual",
        ],
        correctIndex: 1,
      },
      {
        id: "q3",
        question: "¿Qué se debe hacer en labios con subtono frío/violáceo antes de aplicar rosa o rojo?",
        options: ["Neutralizar con pigmento cálido/naranja", "Aplicar negro", "No hacer nada", "Usar azul"],
        correctIndex: 0,
      },
      {
        id: "q4",
        question: "¿Qué antecedente requiere profilaxis médica previa en labios?",
        options: ["Herpes labial recurrente", "Piel grasa", "Uso de rímel", "Cabello teñido"],
        correctIndex: 0,
      },
    ],
  },
  {
    slug: "masterclass-hair-strokes-latinbrows",
    title: "Masterclass Hair Strokes 2026 & LatinBrows",
    subtitle: "Especialización avanzada con dermógrafo y técnica híbrida",
    priceClp: "$490.000 CLP",
    priceNum: 490000,
    level: "Avanzado",
    durationLabel: "10 clases en video + Manual Técnico PDF",
    description:
      "El programa más completo de JB Academy: Hair Strokes actualizado 2026 (técnica nanométrica con dermógrafo) + LatinBrows Royal Artist para dominar todo tipo de piel.",
    lessons: [
      { id: "hs-1", title: "Clase 1: Diferencias clínicas entre Microblading y Hair Strokes", duration: "18 min", youtubeId: "_CyQIvP5-II", summary: "Cómo elegir la mejor técnica para cada piel." },
      { id: "hs-2", title: "Clase 2: Selección de agujas nano (1RL) y voltaje", duration: "20 min", youtubeId: "_CyQIvP5-II", summary: "Configuración exacta de velocidad y recorrido." },
      { id: "hs-3", title: "Clase 3: Construcción de trazos suaves con dermógrafo", duration: "25 min", youtubeId: "_CyQIvP5-II", summary: "Movimiento pendular de entrada y salida." },
      { id: "hs-4", title: "Clase 4: Estructura LatinBrows (Pelo + Shading)", duration: "22 min", youtubeId: "_CyQIvP5-II", summary: "Fusión perfecta para pieles mixtas y grasas." },
      { id: "hs-5", title: "Clase 5: Transiciones invisibles en el inicio de la ceja", duration: "19 min", youtubeId: "_CyQIvP5-II", summary: "Evitar el efecto cuadrado." },
      { id: "hs-6", title: "Clase 6: Práctica guiada en látex avanzado", duration: "26 min", youtubeId: "_CyQIvP5-II", summary: "Control de saturación por capas." },
      { id: "hs-7", title: "Clase 7: Demostración Hair Strokes en modelo real", duration: "32 min", youtubeId: "_CyQIvP5-II", summary: "Sesión completa comentada." },
      { id: "hs-8", title: "Clase 8: Demostración LatinBrows en piel grasa", duration: "29 min", youtubeId: "_CyQIvP5-II", summary: "Técnica de retención superior." },
      { id: "hs-9", title: "Clase 9: Fotografía profesional y portafolio", duration: "16 min", youtubeId: "_CyQIvP5-II", summary: "Cómo mostrar resultados reales en Instagram." },
      { id: "hs-10", title: "Clase 10: Retoque al día 35 y cierre clínico", duration: "18 min", youtubeId: "_CyQIvP5-II", summary: "Evaluación final de retención." },
    ],
    pdfs: [
      {
        id: "pdf-hs-1",
        title: "Manual Avanzado Hair Strokes 2026 & LatinBrows (PDF)",
        pages: 42,
        contentLines: [
          "1. Tabla comparativa de agujas, voltajes y ángulos.",
          "2. Protocolos completos para piel seca, mixta, grasa y madura.",
        ],
      },
    ],
    passingScore: 80,
    quiz: [
      {
        id: "q1",
        question: "¿Qué ventaja principal ofrece Hair Strokes con dermógrafo en pieles mixtas o maduras?",
        options: [
          "Menor trauma epidérmico y trazos finos con alta retención",
          "Es más rápido porque no requiere diseño",
          "No usa pigmento",
          "Se realiza sin aguja",
        ],
        correctIndex: 0,
      },
      {
        id: "q2",
        question: "¿Qué combina la técnica LatinBrows?",
        options: [
          "Solo sombra sólida",
          "Microblading pelo a pelo + sombreado sutil (shading)",
          "Henna y laminado",
          "Delineado de ojos y labios",
        ],
        correctIndex: 1,
      },
      {
        id: "q3",
        question: "¿Qué aguja se utiliza habitualmente para trazos ultra finos en Hair Strokes?",
        options: ["1RL nano", "9 Magnum", "5 Flat", "3 Round Shader"],
        correctIndex: 0,
      },
      {
        id: "q4",
        question: "¿A los cuántos días se evalúa el retoque en Hair Strokes?",
        options: ["Día 10", "Día 35", "Día 3", "Día 120"],
        correctIndex: 1,
      },
    ],
  },
];
