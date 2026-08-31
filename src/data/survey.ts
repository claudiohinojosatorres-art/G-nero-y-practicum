export type QuestionType = 'text' | 'email' | 'textarea' | 'number' | 'single' | 'likert' | 'yesno'

export interface QuestionOption {
  value: string
  label: string
}

export interface Question {
  id: string
  section: string
  type: QuestionType
  label: string
  helperText?: string
  options?: QuestionOption[]
  required?: boolean
  /** Only shown when the referenced question has one of the given values */
  showWhen?: { questionId: string; equals: string }
}

export const LIKERT_OPTIONS: QuestionOption[] = [
  { value: '1', label: 'Totalmente en desacuerdo' },
  { value: '2', label: 'En desacuerdo' },
  { value: '3', label: 'Ni de acuerdo ni en desacuerdo' },
  { value: '4', label: 'De acuerdo' },
  { value: '5', label: 'Totalmente de acuerdo' },
]

export const YESNO_OPTIONS: QuestionOption[] = [
  { value: 'si', label: 'Sí' },
  { value: 'no', label: 'No' },
]

export const SECTIONS = [
  'Datos generales',
  'Formación docente recibida',
  'Observaciones durante el Practicum',
  'Percepciones y actitudes personales',
  'Experiencias personales',
  'Experiencias y reflexiones en Educación Física',
  'Comentarios finales',
] as const

/**
 * Texto introductorio por sección, adaptado del cuestionario "Experiencias y
 * reflexiones sobre la enseñanza con perspectiva de género en la práctica
 * profesional de Educación Física" que dio origen a esa sección.
 */
export const SECTION_INTROS: Partial<Record<(typeof SECTIONS)[number], string>> = {
  'Experiencias y reflexiones en Educación Física':
    'Esta sección busca comprender cómo el futuro profesorado de Educación Física enfrenta, ' +
    'interpreta y gestiona las situaciones vinculadas a la perspectiva de género durante su ' +
    'práctica profesional. Interesan tus experiencias, percepciones y estrategias concretas: ' +
    'no existen respuestas correctas o incorrectas. Lee con calma cada pregunta y responde con ' +
    'la mayor profundidad posible, relatando situaciones reales cuando puedas.',
}

export const QUESTIONS: Question[] = [
  // Sección 1: Datos generales
  {
    id: 'email',
    section: SECTIONS[0],
    type: 'email',
    label: 'Correo electrónico',
    required: true,
  },
  {
    id: 'edad',
    section: SECTIONS[0],
    type: 'number',
    label: '¿Cuál es tu edad?',
    required: true,
  },
  {
    id: 'genero',
    section: SECTIONS[0],
    type: 'single',
    label: '¿Con qué género te identificas?',
    required: true,
    options: [
      { value: 'femenino', label: 'Femenino' },
      { value: 'masculino', label: 'Masculino' },
      { value: 'no_binario', label: 'No binario' },
      { value: 'prefiero_no_decir', label: 'Prefiero no decir' },
      { value: 'otro', label: 'Otro' },
    ],
  },
  {
    id: 'semestre',
    section: SECTIONS[0],
    type: 'text',
    label: '¿En qué semestre o año de la carrera te encuentras?',
    required: true,
  },
  {
    id: 'tipo_establecimiento',
    section: SECTIONS[0],
    type: 'single',
    label: '¿En qué tipo de establecimiento realizaste el practicum?',
    required: true,
    options: [
      { value: 'municipal', label: 'Municipal / público' },
      { value: 'particular_subvencionado', label: 'Particular subvencionado' },
      { value: 'particular_pagado', label: 'Particular pagado' },
      { value: 'otro', label: 'Otro' },
    ],
  },
  {
    id: 'nivel_practicum',
    section: SECTIONS[0],
    type: 'single',
    label: '¿En qué nivel educativo realizaste el practicum?',
    required: true,
    options: [
      { value: 'parvularia', label: 'Educación Parvularia' },
      { value: 'basica', label: 'Educación Básica' },
      { value: 'media', label: 'Educación Media' },
      { value: 'otro', label: 'Otro' },
    ],
  },

  // Sección 2: Formación docente recibida
  {
    id: 'form_contenidos_genero',
    section: SECTIONS[1],
    type: 'likert',
    label: 'Durante mi formación como docente he recibido contenidos específicos sobre perspectiva de género.',
    required: true,
    options: LIKERT_OPTIONS,
  },
  {
    id: 'form_transversalidad',
    section: SECTIONS[1],
    type: 'likert',
    label: 'Los cursos de mi carrera abordan la perspectiva de género de manera transversal.',
    required: true,
    options: LIKERT_OPTIONS,
  },
  {
    id: 'form_preparacion',
    section: SECTIONS[1],
    type: 'likert',
    label: 'Me siento preparado/a para incorporar la perspectiva de género en mi práctica docente.',
    required: true,
    options: LIKERT_OPTIONS,
  },
  {
    id: 'form_continua',
    section: SECTIONS[1],
    type: 'likert',
    label: 'Existen instancias de formación sobre perspectiva de género en mi institución formadora.',
    required: true,
    options: LIKERT_OPTIONS,
  },

  // Sección 3: Observaciones durante el Practicum
  {
    id: 'obs_lenguaje_inclusivo',
    section: SECTIONS[2],
    type: 'likert',
    label: 'En mi aula me preocupo de utilizar un lenguaje inclusivo para comunicarme con los estudiantes.',
    required: true,
    options: LIKERT_OPTIONS,
  },
  {
    id: 'obs_diferencias_trato',
    section: SECTIONS[2],
    type: 'likert',
    label: 'Tengo diferencias de trato hacia el estudiantado según su género.',
    required: true,
    options: LIKERT_OPTIONS,
  },
  {
    id: 'obs_materiales',
    section: SECTIONS[2],
    type: 'likert',
    label: 'Los materiales didácticos utilizados representan equitativamente las distintas perspectivas de género.',
    required: true,
    options: LIKERT_OPTIONS,
  },
  {
    id: 'obs_distribucion_roles',
    section: SECTIONS[2],
    type: 'likert',
    label: 'Las tareas y roles se distribuyen de manera equitativa en el estudiantado, sin distinción de género.',
    required: true,
    options: LIKERT_OPTIONS,
  },
  {
    id: 'obs_sesgos',
    section: SECTIONS[2],
    type: 'likert',
    label: 'Como profesor/a, evito hacer comentarios o tener actitudes con sesgos o estereotipos de género en el aula.',
    required: true,
    options: LIKERT_OPTIONS,
  },

  // Sección 4: Percepciones y actitudes personales
  {
    id: 'perc_relevancia',
    section: SECTIONS[3],
    type: 'likert',
    label: 'Considero que la perspectiva de género es relevante para la formación docente.',
    required: true,
    options: LIKERT_OPTIONS,
  },
  {
    id: 'perc_comodidad',
    section: SECTIONS[3],
    type: 'likert',
    label: 'Me siento cómodo/a abordando temas de género con mi curso.',
    required: true,
    options: LIKERT_OPTIONS,
  },
  {
    id: 'perc_modificacion_practica',
    section: SECTIONS[3],
    type: 'likert',
    label: 'He modificado mi práctica pedagógica para incorporar un enfoque de género.',
    required: true,
    options: LIKERT_OPTIONS,
  },
  {
    id: 'perc_barreras',
    section: SECTIONS[3],
    type: 'likert',
    label: 'Creo que existen barreras institucionales para aplicar la perspectiva de género en el aula.',
    required: true,
    options: LIKERT_OPTIONS,
  },

  // Sección 5: Experiencias personales
  {
    id: 'exp_discriminacion',
    section: SECTIONS[4],
    type: 'yesno',
    label: '¿Has presenciado o vivido alguna situación de discriminación de género durante tu proceso de practicum?',
    required: true,
    options: YESNO_OPTIONS,
  },
  {
    id: 'exp_discriminacion_detalle',
    section: SECTIONS[4],
    type: 'textarea',
    label: 'Si respondiste que sí, ¿podrías describir brevemente la situación? (opcional)',
    required: false,
    showWhen: { questionId: 'exp_discriminacion', equals: 'si' },
  },
  {
    id: 'exp_apoyo_institucional',
    section: SECTIONS[4],
    type: 'single',
    label: '¿Has recibido apoyo de tu institución (universidad o centro de práctica) para abordar situaciones relacionadas con género?',
    required: true,
    options: [
      { value: 'si', label: 'Sí' },
      { value: 'no', label: 'No' },
      { value: 'no_aplica', label: 'No aplica' },
    ],
  },

  // Sección 6: Experiencias y reflexiones en Educación Física
  {
    id: 'ef_definicion_perspectiva_genero',
    section: SECTIONS[5],
    type: 'textarea',
    label:
      '¿Qué entiendes por "perspectiva de género"? ¿Cómo se relaciona la perspectiva de género con la enseñanza de la Educación Física?',
    required: true,
  },
  {
    id: 'ef_situacion_concreta',
    section: SECTIONS[5],
    type: 'textarea',
    label:
      'Piensa en una situación concreta ocurrida durante una clase de tu práctica profesional de Educación Física que hayas relacionado con cuestiones de género. Describe qué ocurrió y explica qué hizo que interpretaras esa situación de esa manera.',
    required: true,
  },
  {
    id: 'ef_acciones_estrategias',
    section: SECTIONS[5],
    type: 'textarea',
    label: '¿Cómo actuaste ante esa situación? Describe las acciones, decisiones o estrategias que utilizaste y qué buscabas lograr con ellas.',
    required: true,
  },
  {
    id: 'ef_resultado_efecto',
    section: SECTIONS[5],
    type: 'textarea',
    label:
      '¿Qué ocurrió después de tu actuación? Describe los efectos que observaste, si los hubo, en los estudiantes, en la dinámica de la clase o en tu propia forma de entender la situación.',
    required: true,
  },
  {
    id: 'ef_origen_criterios',
    section: SECTIONS[5],
    type: 'textarea',
    label:
      '¿De dónde provenían las ideas, conocimientos o criterios que orientaron tu forma de actuar en esa situación? Por ejemplo, puedes considerar tu formación universitaria, experiencias previas, conversaciones con otras personas, conocimientos adquiridos fuera de la universidad o criterios personales.',
    required: true,
  },
  {
    id: 'ef_aprendizajes_reflexiones',
    section: SECTIONS[5],
    type: 'textarea',
    label:
      'A partir de esta experiencia, ¿qué aprendiste o qué comenzaste a cuestionarte sobre tu manera de enseñar Educación Física desde una perspectiva de género?',
    required: true,
  },
  {
    id: 'ef_otras_experiencias',
    section: SECTIONS[5],
    type: 'textarea',
    label:
      'Más allá de la situación que describiste, ¿has vivido otras experiencias durante tu práctica profesional que hayan influido en tu manera de entender o abordar el género en la enseñanza de la Educación Física? Si es así, describe alguna que consideres especialmente significativa.',
    required: true,
  },

  // Sección 7: Comentarios finales
  {
    id: 'mejoras_sugeridas',
    section: SECTIONS[6],
    type: 'textarea',
    label: '¿Qué aspectos de la formación docente sobre género crees que deberían mejorarse?',
    required: false,
  },
  {
    id: 'comentarios_adicionales',
    section: SECTIONS[6],
    type: 'textarea',
    label: 'Comentarios adicionales (opcional)',
    required: false,
  },
]
