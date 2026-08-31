export type QuestionType = 'text' | 'textarea' | 'number' | 'single' | 'likert' | 'yesno'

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
  'Comentarios finales',
] as const

export const QUESTIONS: Question[] = [
  // Sección 1: Datos generales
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
    label: '¿En qué semestre o año de la carrera te encuentras (o te encontrabas al momento del practicum)?',
    required: true,
  },
  {
    id: 'mencion',
    section: SECTIONS[0],
    type: 'text',
    label: '¿Cuál es tu especialidad o mención?',
    required: false,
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
    label: 'Los cursos de mi carrera abordan la equidad de género de manera transversal.',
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
    label: 'Existen instancias de formación continua sobre género en mi institución formadora.',
    required: true,
    options: LIKERT_OPTIONS,
  },

  // Sección 3: Observaciones durante el Practicum
  {
    id: 'obs_lenguaje_inclusivo',
    section: SECTIONS[2],
    type: 'likert',
    label: 'En el aula donde realicé mi practicum, observé un uso de lenguaje inclusivo por parte del/la docente guía.',
    required: true,
    options: LIKERT_OPTIONS,
  },
  {
    id: 'obs_diferencias_trato',
    section: SECTIONS[2],
    type: 'likert',
    label: 'Percibí diferencias en el trato hacia el estudiantado según su género.',
    required: true,
    options: LIKERT_OPTIONS,
  },
  {
    id: 'obs_materiales',
    section: SECTIONS[2],
    type: 'likert',
    label: 'Los materiales didácticos utilizados representan de manera equitativa a distintos géneros.',
    required: true,
    options: LIKERT_OPTIONS,
  },
  {
    id: 'obs_distribucion_roles',
    section: SECTIONS[2],
    type: 'likert',
    label: 'Observé una distribución equitativa de tareas y roles entre estudiantes de distintos géneros (ej. orden, liderazgo, aseo).',
    required: true,
    options: LIKERT_OPTIONS,
  },
  {
    id: 'obs_participacion_equitativa',
    section: SECTIONS[2],
    type: 'likert',
    label: 'El/la docente guía fomentó la participación equitativa de todo el estudiantado, sin distinción de género.',
    required: true,
    options: LIKERT_OPTIONS,
  },
  {
    id: 'obs_sesgos',
    section: SECTIONS[2],
    type: 'likert',
    label: 'Presencié comentarios o actitudes con sesgos o estereotipos de género en el aula.',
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

  // Sección 6: Comentarios finales
  {
    id: 'mejoras_sugeridas',
    section: SECTIONS[5],
    type: 'textarea',
    label: '¿Qué aspectos de la formación docente sobre género crees que deberían mejorarse?',
    required: false,
  },
  {
    id: 'comentarios_adicionales',
    section: SECTIONS[5],
    type: 'textarea',
    label: 'Comentarios adicionales (opcional)',
    required: false,
  },
]
