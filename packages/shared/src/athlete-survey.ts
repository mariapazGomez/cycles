export interface SurveyOption {
  key: string;
  text: string;
  icon: string;
}

export interface AthleteSurveyQuestion {
  key: string;
  text: string;
  coach: string;
  entry: string;
  answer: "single" | "multiple" | "number" | "date" | "text" | "bodyZones";
  options?: readonly SurveyOption[];
  values?: readonly number[];
  maxLength?: number;
  optional?: boolean;
  when?: { question: string; equals: string };
}

const yesNo = [
  { key: "si", text: "Sí", icon: "checkmark" },
  { key: "no", text: "No", icon: "xmark" },
];

export const athleteSurveyQuestions = [
  {
    key: "sport",
    text: "¿Qué deporte practicas?",
    coach: "Empecemos por tu deporte principal.",
    entry: "fade",
    answer: "single",
    options: [
      { key: "futbol", text: "Fútbol", icon: "soccerball" },
      { key: "basquetbol", text: "Básquetbol", icon: "basketball" },
      { key: "tenis", text: "Tenis", icon: "tennisball" },
      { key: "running", text: "Running", icon: "figure.run" },
      { key: "otro", text: "Otro", icon: "plus" },
    ],
  },
  {
    key: "sportOther",
    text: "¿Cuál es tu deporte?",
    coach: "Escribe el nombre que usas para tu deporte.",
    entry: "fade",
    answer: "text",
    maxLength: 60,
    when: { question: "sport", equals: "otro" },
  },
  {
    key: "level",
    text: "¿En qué nivel practicas?",
    coach: "Esto me ayuda a entender la exigencia de tu deporte.",
    entry: "fade",
    answer: "single",
    options: [
      { key: "recreativo", text: "Recreativo", icon: "figure.walk" },
      { key: "competitivo_amateur", text: "Competitivo amateur", icon: "medal" },
      { key: "profesional", text: "Profesional", icon: "trophy" },
    ],
  },
  {
    key: "timesPerWeek",
    text: "¿Cuántas veces por semana practicas?",
    coach: "Si practicas seis veces o más, elige 6+.",
    entry: "fade",
    answer: "number",
    values: [1, 2, 3, 4, 5, 6],
  },
  {
    key: "practiceDays",
    text: "¿Qué días practicas?",
    coach: "Marca todos los días habituales.",
    entry: "slide",
    answer: "multiple",
    options: [
      { key: "lunes", text: "Lunes", icon: "calendar" },
      { key: "martes", text: "Martes", icon: "calendar" },
      { key: "miercoles", text: "Miércoles", icon: "calendar" },
      { key: "jueves", text: "Jueves", icon: "calendar" },
      { key: "viernes", text: "Viernes", icon: "calendar" },
      { key: "sabado", text: "Sábado", icon: "calendar" },
      { key: "domingo", text: "Domingo", icon: "calendar" },
    ],
  },
  {
    key: "goal",
    text: "¿Cuál es tu objetivo?",
    coach: "Elige lo que más te importa ahora.",
    entry: "fade",
    answer: "single",
    options: [
      { key: "rendir_en_su_deporte", text: "Rendir más en mi deporte", icon: "bolt" },
      { key: "prevenir_lesiones", text: "Prevenir lesiones", icon: "shield" },
      { key: "volver_de_una_lesion", text: "Volver de una lesión", icon: "arrow.uturn.backward" },
    ],
  },
  {
    key: "hasEvent",
    text: "¿Tienes algún evento deportivo próximo?",
    coach: "Puedo tenerlo en cuenta al distribuir las sesiones.",
    entry: "fade",
    answer: "single",
    options: yesNo,
  },
  {
    key: "eventName",
    text: "¿Cómo se llama el evento?",
    coach: "Usa un nombre que reconozcas en tu calendario.",
    entry: "fade",
    answer: "text",
    maxLength: 60,
    when: { question: "hasEvent", equals: "si" },
  },
  {
    key: "eventType",
    text: "¿Qué tipo de evento es?",
    coach: "Elige la opción que mejor lo describa.",
    entry: "fade",
    answer: "single",
    when: { question: "hasEvent", equals: "si" },
    options: [
      { key: "un_dia", text: "Un día", icon: "calendar" },
      { key: "torneo", text: "Torneo", icon: "trophy" },
      { key: "temporada", text: "Temporada", icon: "calendar.badge.clock" },
    ],
  },
  {
    key: "eventStartDate",
    text: "¿Cuándo empieza?",
    coach: "Elige el primer día del evento.",
    entry: "fade",
    answer: "date",
    when: { question: "hasEvent", equals: "si" },
  },
  {
    key: "eventEndDate",
    text: "¿Cuándo termina?",
    coach: "Si aún no lo sabes, puedes seguir.",
    entry: "fade",
    answer: "date",
    optional: true,
    when: { question: "hasEvent", equals: "si" },
  },
  {
    key: "strengthDays",
    text: "¿Cuántos días puedes dedicar a la fuerza?",
    coach: "Elige una frecuencia que puedas mantener.",
    entry: "fade",
    answer: "number",
    values: [1, 2, 3, 4],
  },
  {
    key: "sessionMinutes",
    text: "¿Cuántos minutos tienes por sesión?",
    coach: "Ajustaré el entrenamiento a ese tiempo.",
    entry: "fade",
    answer: "number",
    values: [30, 45, 60, 90],
  },
  {
    key: "place",
    text: "¿Dónde entrenas fuerza?",
    coach: "Así puedo considerar el equipo disponible.",
    entry: "fade",
    answer: "single",
    options: [
      { key: "gimnasio", text: "En gimnasio", icon: "dumbbell" },
      { key: "casa", text: "En casa con poco equipo", icon: "house" },
    ],
  },
  {
    key: "hasDiscomfort",
    text: "¿Tienes alguna molestia actualmente?",
    coach: "Piensa en cómo te sientes al moverte hoy.",
    entry: "fade",
    answer: "single",
    options: yesNo,
  },
  {
    key: "discomfortZones",
    text: "¿Dónde sientes la molestia?",
    coach: "Puedes marcar varias zonas y ambos lados.",
    entry: "slide",
    answer: "bodyZones",
    when: { question: "hasDiscomfort", equals: "si" },
    options: [
      { key: "cuello", text: "Cuello", icon: "figure.stand" },
      { key: "zona_lumbar", text: "Zona lumbar", icon: "figure.stand" },
      { key: "hombro_izquierdo", text: "Hombro izquierdo", icon: "figure.stand" },
      { key: "hombro_derecho", text: "Hombro derecho", icon: "figure.stand" },
      { key: "codo_izquierdo", text: "Codo izquierdo", icon: "figure.stand" },
      { key: "codo_derecho", text: "Codo derecho", icon: "figure.stand" },
      { key: "muneca_izquierda", text: "Muñeca izquierda", icon: "figure.stand" },
      { key: "muneca_derecha", text: "Muñeca derecha", icon: "figure.stand" },
      { key: "cadera_izquierda", text: "Cadera izquierda", icon: "figure.stand" },
      { key: "cadera_derecha", text: "Cadera derecha", icon: "figure.stand" },
      { key: "rodilla_izquierda", text: "Rodilla izquierda", icon: "figure.stand" },
      { key: "rodilla_derecha", text: "Rodilla derecha", icon: "figure.stand" },
      { key: "tobillo_izquierdo", text: "Tobillo izquierdo", icon: "figure.stand" },
      { key: "tobillo_derecho", text: "Tobillo derecho", icon: "figure.stand" },
      { key: "pie_izquierdo", text: "Pie izquierdo", icon: "figure.stand" },
      { key: "pie_derecho", text: "Pie derecho", icon: "figure.stand" },
    ],
  },
  {
    key: "discomfortDetail",
    text: "¿Cómo describirías la molestia?",
    coach: "Cuéntame cuándo la notas.",
    entry: "fade",
    answer: "text",
    maxLength: 60,
    when: { question: "hasDiscomfort", equals: "si" },
  },
  {
    key: "hadInjuryLastYear",
    text: "¿Tuviste alguna lesión en el último año?",
    coach: "Me ayuda a conocer tu historial reciente.",
    entry: "fade",
    answer: "single",
    options: yesNo,
  },
  {
    key: "injuryDetail",
    text: "¿Qué lesión tuviste?",
    coach: "Una descripción breve es suficiente.",
    entry: "fade",
    answer: "text",
    maxLength: 60,
    when: { question: "hadInjuryLastYear", equals: "si" },
  },
] as const satisfies readonly AthleteSurveyQuestion[];

export type AthleteSurveyKey = (typeof athleteSurveyQuestions)[number]["key"];
