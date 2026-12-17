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
  textWhen?: { question: string; equals: string; text: string };
  coachWhen?: { question: string; equals: string; text: string };
  options?: readonly SurveyOption[];
  values?: readonly number[];
  maxLength?: number;
  optional?: boolean;
  when?: { question: string; equals: string };
}

export const athleteSurveyQuestions = [
  {
    key: "mode",
    text: "¿Cómo quieres entrenar?",
    coach: "Arma tu entrenamiento de fuerza alrededor del deporte que practicas.",
    entry: "fade",
    answer: "single",
    options: [
      {
        key: "online",
        text: "Con el coach online",
        icon: "figure.run"
      },
      {
        key: "human",
        text: "Con mi coach",
        icon: "person.2"
      }
    ]
  },
  {
    key: "coachName",
    text: "Ponle un nombre a tu coach (opcional)",
    coach: "Te haré una pregunta a la vez. Si sales, podrás continuar donde quedaste.",
    entry: "fade",
    answer: "text",
    maxLength: 20,
    optional: true,
    when: {
      question: "mode",
      equals: "online"
    }
  },
  {
    key: "sport",
    text: "¿Qué deporte practicas?",
    coach: "Elige el deporte para el que quieres entrenar fuerza.",
    entry: "fade",
    answer: "single",
    options: [
      {
        key: "futbol",
        text: "Fútbol",
        icon: "soccerball"
      },
      {
        key: "running",
        text: "Running",
        icon: "figure.run"
      },
      {
        key: "triatlon",
        text: "Triatlón",
        icon: "medal"
      },
      {
        key: "ciclismo",
        text: "Ciclismo",
        icon: "bicycle"
      },
      {
        key: "voleibol",
        text: "Vóleibol",
        icon: "volleyball"
      },
      {
        key: "basquetbol",
        text: "Básquetbol",
        icon: "basketball"
      },
      {
        key: "otro",
        text: "Otro deporte",
        icon: "plus"
      }
    ]
  },
  {
    key: "sportOther",
    text: "¿Cuál es tu deporte?",
    coach: "Escribe el deporte que practicas.",
    entry: "fade",
    answer: "text",
    maxLength: 40,
    when: {
      question: "sport",
      equals: "otro"
    }
  },
  {
    key: "level",
    text: "¿En qué nivel practicas?",
    coach: "Así adapto la exigencia de tu fuerza.",
    entry: "fade",
    answer: "single",
    options: [
      {
        key: "recreativo",
        text: "Recreativo",
        icon: "figure.walk"
      },
      {
        key: "competitivo_amateur",
        text: "Competitivo amateur",
        icon: "medal"
      },
      {
        key: "profesional",
        text: "Profesional",
        icon: "trophy"
      }
    ]
  },
  {
    key: "timesPerWeek",
    text: "¿Cuántas veces practicas por semana?",
    coach: "Quiero conocer tu ritmo habitual.",
    entry: "fade",
    answer: "number",
    values: [
      1,
      2,
      3,
      4,
      5,
      6
    ]
  },
  {
    key: "practiceDays",
    text: "¿Qué días practicas tu deporte?",
    coach: "Marca todos los días que sueles practicar.",
    entry: "slide",
    answer: "multiple",
    options: [
      {
        key: "lunes",
        text: "Lunes",
        icon: "calendar"
      },
      {
        key: "martes",
        text: "Martes",
        icon: "calendar"
      },
      {
        key: "miercoles",
        text: "Miércoles",
        icon: "calendar"
      },
      {
        key: "jueves",
        text: "Jueves",
        icon: "calendar"
      },
      {
        key: "viernes",
        text: "Viernes",
        icon: "calendar"
      },
      {
        key: "sabado",
        text: "Sábado",
        icon: "calendar"
      },
      {
        key: "domingo",
        text: "Domingo",
        icon: "calendar"
      }
    ],
    textWhen: {
      question: "sport",
      equals: "futbol",
      text: "¿Qué días juegas fútbol?"
    }
  },
  {
    key: "hasEvent",
    text: "¿Tienes algún evento deportivo próximo?",
    coach: "Puede ser un partido o una competencia de un día, un torneo de varios días o un evento de toda la temporada, como una liga.",
    entry: "fade",
    answer: "single",
    options: [
      {
        key: "si",
        text: "Sí",
        icon: "checkmark"
      },
      {
        key: "no",
        text: "No",
        icon: "xmark"
      }
    ]
  },
  {
    key: "eventName",
    text: "¿Cómo se llama el evento?",
    coach: "Piensa en el evento deportivo que quieres priorizar.",
    entry: "fade",
    answer: "text",
    maxLength: 40,
    when: {
      question: "hasEvent",
      equals: "si"
    }
  },
  {
    key: "eventStartDate",
    text: "¿Cuándo empieza?",
    coach: "Con la fecha de inicio puedo planear cómo prepararte.",
    entry: "fade",
    answer: "date",
    when: {
      question: "hasEvent",
      equals: "si"
    }
  },
  {
    key: "goal",
    text: "¿Para qué quieres entrenar fuerza?",
    coach: "Elige lo que más te importa ahora.",
    entry: "fade",
    answer: "single",
    options: [
      {
        key: "rendir_en_su_deporte",
        text: "Rendir más en mi deporte",
        icon: "bolt"
      },
      {
        key: "prevenir_lesiones",
        text: "Prevenir lesiones",
        icon: "shield"
      },
      {
        key: "volver_de_una_lesion",
        text: "Volver de una lesión",
        icon: "arrow.uturn.backward"
      }
    ]
  },
  {
    key: "strengthDays",
    text: "¿Cuántos días puedes entrenar fuerza?",
    coach: "Elige hasta 4 días por semana.",
    entry: "fade",
    answer: "number",
    values: [
      1,
      2,
      3,
      4
    ]
  },
  {
    key: "sessionMinutes",
    text: "¿Cuánto tiempo tienes por sesión?",
    coach: "Ajusto las sesiones al tiempo que tienes.",
    entry: "fade",
    answer: "number",
    values: [
      30,
      45,
      60,
      90
    ]
  },
  {
    key: "place",
    text: "¿Dónde entrenas fuerza?",
    coach: "Así puedo elegir ejercicios para tu espacio.",
    entry: "fade",
    answer: "single",
    options: [
      {
        key: "gimnasio",
        text: "En un gimnasio",
        icon: "dumbbell"
      },
      {
        key: "casa",
        text: "En casa, con poco equipo",
        icon: "house"
      }
    ]
  },
  {
    key: "hasDiscomfort",
    text: "¿Tienes alguna molestia ahora?",
    coach: "Quiero saber si hay algo que debamos tener en cuenta.",
    entry: "fade",
    answer: "single",
    options: [
      {
        key: "si",
        text: "Sí",
        icon: "checkmark"
      },
      {
        key: "no",
        text: "No",
        icon: "xmark"
      }
    ],
    coachWhen: {
      question: "mode",
      equals: "human",
      text: "Tu coach no verá tus respuestas sobre molestias y lesiones."
    }
  },
  {
    key: "discomfortZones",
    text: "¿Dónde sientes la molestia?",
    coach: "Toca el cuerpo o elige de la lista.",
    entry: "slide",
    answer: "single",
    when: {
      question: "hasDiscomfort",
      equals: "si"
    },
    options: [
      {
        key: "hombro_brazo",
        text: "Hombro o brazo",
        icon: "figure.stand"
      },
      {
        key: "espalda_cuello",
        text: "Espalda o cuello",
        icon: "figure.stand"
      },
      {
        key: "cadera",
        text: "Cadera",
        icon: "figure.stand"
      },
      {
        key: "rodilla",
        text: "Rodilla",
        icon: "figure.stand"
      },
      {
        key: "tobillo",
        text: "Tobillo",
        icon: "figure.stand"
      },
      {
        key: "pie",
        text: "Pie",
        icon: "figure.stand"
      },
      {
        key: "otra",
        text: "Otra zona",
        icon: "figure.stand"
      }
    ]
  },
  {
    key: "discomfortDetail",
    text: "¿Cómo es esa molestia?",
    coach: "Cuéntame dónde la sientes y cuándo aparece.",
    entry: "fade",
    answer: "text",
    maxLength: 180,
    when: {
      question: "hasDiscomfort",
      equals: "si"
    }
  },
  {
    key: "hadInjuryLastYear",
    text: "¿Te lesionaste en el último año?",
    coach: "También me ayuda conocer lesiones recientes.",
    entry: "fade",
    answer: "single",
    options: [
      {
        key: "si",
        text: "Sí",
        icon: "checkmark"
      },
      {
        key: "no",
        text: "No",
        icon: "xmark"
      }
    ]
  },
  {
    key: "injuryDetail",
    text: "¿Qué lesión tuviste?",
    coach: "Cuenta qué pasó y cuándo, si lo recuerdas.",
    entry: "fade",
    answer: "text",
    maxLength: 180,
    when: {
      question: "hadInjuryLastYear",
      equals: "si"
    }
  }
] as const satisfies readonly AthleteSurveyQuestion[];

export type AthleteSurveyKey = (typeof athleteSurveyQuestions)[number]["key"];
