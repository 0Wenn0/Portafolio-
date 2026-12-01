/**
 * AC-IA: Autonomía Cognitiva en contextos de Inteligencia Artificial.
 * Borrador 0.1 (diciembre 2026). Página oculta: sin enlace en el menú ni en el sitemap.
 */

export type AcIaDimension = {
  number: string;
  name: string;
  question: string;
  learner: string;
  design: string;
  construct: string;
};

export type AcIaEvidence = {
  name: string;
  observes: string;
  examples: string;
};

export type AcIaFinding = {
  finding: string;
  decision: string;
  source: string;
  href: string;
};

export type AcIaContent = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  intro: string;
  stats: { value: string; label: string }[];
  whyTitle: string;
  why: string[];
  dimensionsTitle: string;
  dimensionsIntro: string;
  learnerLabel: string;
  designLabel: string;
  constructLabel: string;
  dimensions: AcIaDimension[];
  evidenceModelTitle: string;
  evidenceModelIntro: string;
  evidenceHeads: { name: string; observes: string; examples: string };
  evidences: AcIaEvidence[];
  evidenceModelNote: string;
  researchTitle: string;
  researchIntro: string;
  researchHeads: { finding: string; decision: string; source: string };
  findings: AcIaFinding[];
  limitsTitle: string;
  limits: string[];
  evidentTitle: string;
  evident: string;
  backLabel: string;
  backHref: string;
};

export const acIa: AcIaContent = {
  metaTitle: "AC-IA: autonomía cognitiva en contextos de IA — Wendy Ramírez Burgos",
  metaDescription:
    "AC-IA es un marco de diseño en cinco dimensiones para que la IA funcione como andamiaje y no como sustituto del pensamiento de quien aprende.",
  eyebrow: "Marco de diseño · borrador 0.1 · diciembre 2026",
  title: "AC-IA",
  subtitle: "Autonomía Cognitiva en contextos de Inteligencia Artificial",
  intro:
    "Es lo que una persona que aprende debe conservar mientras usa IA. Lo uso para diseñar tareas, evaluaciones y retroalimentación en las que la IA apoya el pensamiento sin reemplazarlo. Es un marco de diseño, no una escala para diagnosticar a nadie.",
  stats: [
    { value: "5", label: "dimensiones de la autonomía cognitiva" },
    { value: "4", label: "tipos de evidencia de aprendizaje" },
    { value: "1", label: "regla: la decisión final es humana" },
  ],
  whyTitle: "Por qué un marco de autonomía cognitiva",
  why: [
    "Con IA disponible, un ensayo, un código o un proyecto pueden ser excelentes sin que quien los entrega haya comprendido, razonado o transferido nada. Evaluar solo el producto ya no alcanza.",
    "Delegar trabajo mental en una herramienta no es malo en sí: lo hacemos con la calculadora y con las notas. El problema aparece cuando la IA sustituye justo lo que la tarea buscaba desarrollar. La investigación muestra que el efecto depende del diseño: del andamiaje, de la dosis y del conocimiento previo. AC-IA nombra qué proteger para que ese diseño sea deliberado.",
  ],
  dimensionsTitle: "Las cinco dimensiones",
  dimensionsIntro: "Cada dimensión es una pregunta que me hago al diseñar una tarea con IA.",
  learnerLabel: "Quien aprende",
  designLabel: "En el diseño",
  constructLabel: "Se apoya en",
  dimensions: [
    {
      number: "1",
      name: "Dirección estratégica",
      question: "¿Sabe a dónde va antes de abrir la IA?",
      learner: "Define metas y planea antes de usar la herramienta.",
      design: "Intento previo obligatorio: una hipótesis, un esquema o una primera solución antes de consultar.",
      construct: "Planeación y funciones ejecutivas; la fase de previsión del aprendizaje autorregulado.",
    },
    {
      number: "2",
      name: "Regulación del esfuerzo",
      question: "¿Sigue intentando cuando cuesta?",
      learner: "Intenta, persiste y ajusta sus estrategias en lugar de pedir la respuesta.",
      design: "La IA explica el error o hace una pregunta; no entrega la solución completa.",
      construct: "Dificultades deseables y descarga cognitiva.",
    },
    {
      number: "3",
      name: "Verificación epistémica",
      question: "¿Contrasta lo que la IA le dice?",
      learner: "Compara información, fuentes y evidencias antes de aceptar una respuesta.",
      design: "Cada afirmación relevante se contrasta con una fuente, un dato o un criterio de la disciplina.",
      construct: "Vigilancia epistémica.",
    },
    {
      number: "4",
      name: "Juicio crítico",
      question: "¿Reconoce cuándo la IA se equivoca?",
      learner: "Detecta errores, sesgos y límites en las respuestas de la IA.",
      design: "Tareas de auditoría: corregir una respuesta de IA y justificar cada cambio.",
      construct: "Metacognición y sesgo de automatización.",
    },
    {
      number: "5",
      name: "Transferencia responsable",
      question: "¿Puede hacerlo sin ayuda, en un caso nuevo?",
      learner: "Aplica lo aprendido a situaciones nuevas y decide cuándo le conviene pedir asistencia.",
      design: "Una tarea corta sin IA o una explicación oral sobre un problema distinto.",
      construct: "Transferencia cercana y lejana.",
    },
  ],
  evidenceModelTitle: "Cómo se ve en una evaluación",
  evidenceModelIntro:
    "AC-IA se observa triangulando cuatro evidencias. Ninguna basta sola para decir que hubo aprendizaje.",
  evidenceHeads: { name: "Evidencia", observes: "Qué observa", examples: "Ejemplos" },
  evidences: [
    {
      name: "Producto",
      observes: "La calidad del resultado final.",
      examples: "Ensayo, proyecto, código, informe.",
    },
    {
      name: "Proceso",
      observes: "La trayectoria y las decisiones.",
      examples: "Borradores y una bitácora de uso de IA: qué pidió, qué aceptó, qué rechazó y por qué.",
    },
    {
      name: "Interacción",
      observes: "El razonamiento en tiempo real.",
      examples: "Defensa oral breve, entrevista, diálogo socrático.",
    },
    {
      name: "Desempeño independiente",
      observes: "Lo que puede hacer sin IA.",
      examples: "Una tarea corta sin asistencia o un problema nuevo.",
    },
  ],
  evidenceModelNote:
    "Una brecha grande entre el desempeño con IA y sin IA no es un diagnóstico: es una pista para ajustar la enseñanza, con más práctica de recuperación y explicación.",
  researchTitle: "La investigación que lo motiva",
  researchIntro: "Solo cito fuentes que leí y verifiqué.",
  researchHeads: { finding: "Qué dice la investigación", decision: "Qué hago con eso", source: "Fuente" },
  findings: [
    {
      finding:
        "En una revisión de 39 estudios, los beneficios de la IA generativa para el aprendizaje dependieron del andamiaje, la dosis, el conocimiento previo y el diseño de la tarea. El veredicto más frecuente fue «condicional».",
      decision: "Diseño la tarea antes de decidir cuánta IA entra, y en qué momento.",
      source: "Qian et al. (2026), Frontiers in Psychology",
      href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13560642/",
    },
    {
      finding:
        "Tras un taller de alfabetización en IA, docentes en formación se sintieron mucho más competentes, pero su competencia para evaluar con IA no mejoró de forma significativa y sus productos fueron básicos.",
      decision: "Juzgo por lo que la persona demuestra, no por lo que dice saber, y doy tiempo de práctica con tareas reales.",
      source: "Le et al. (2026), British Journal of Educational Technology",
      href: "https://doi.org/10.1111/bjet.70047",
    },
    {
      finding:
        "UNESCO propone 15 competencias docentes en IA, en cinco dimensiones que incluyen una mentalidad centrada en el ser humano y la ética.",
      decision: "Alineo el marco con un estándar internacional en lugar de inventar uno desde cero.",
      source: "UNESCO (2024), Marco de competencias en IA para docentes",
      href: "https://www.unesco.org/en/articles/ai-competency-framework-teachers",
    },
  ],
  limitsTitle: "Cómo leerlo",
  limits: [
    "Es un borrador de marco de diseño. No es un instrumento validado ni una escala para medir o clasificar personas.",
    "Los datos de una plataforma pueden sugerir patrones, pero no miden directamente atención, memoria ni metacognición.",
    "Siguiente paso: validar el contenido con personas expertas y, después, estudiar su estructura y su utilidad con datos reales.",
  ],
  evidentTitle: "Relación con EVIDENT",
  evident:
    "EVIDENT es mi forma de diseñar formación y adopción de IA. AC-IA mira el otro lado: qué debe conservar quien aprende mientras usa IA. Uno ordena mis decisiones; el otro les da un criterio cuando la IA está en la tarea.",
  backLabel: "Ver EVIDENT",
  backHref: "/metodo-evident",
};
