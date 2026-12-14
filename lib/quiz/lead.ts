
import type {
  LeadContact,
  LeadPayload,
  QuizConfig,
  UtmParams,
} from './types'
import { normalizePhone } from './validation'

const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
] as const

export function readUtmParams(search: string): UtmParams {
  const params = new URLSearchParams(search)

  return Object.fromEntries(
    UTM_KEYS.map((key) => [
      key,
      params.get(key)?.trim().slice(0, 200) || null,
    ]),
  ) as UtmParams
}

export function buildLeadPayload(
  config: QuizConfig,
  answers: Record<string, string>,
  contact: LeadContact,
  utm: UtmParams,
  pageUrl: string | null,
): LeadPayload {
  const detailed = config.questions.map((question) => {
    const value = answers[question.id] ?? ''
    const option = question.options.find(
      (o) => o.value === value,
    )

    return {
      questionId: question.id,
      question: question.title,
      answer: option?.label ?? '',
      answerValue: value,
    }
  })

  // Buscar las respuestas por su identificador.
  const getAnswer = (questionId: string): string | null =>
    detailed.find(
      (item) => item.questionId === questionId,
    )?.answer || null

  return {
    quizId: config.id,

    name: contact.name.trim(),
    email: contact.email.trim().toLowerCase(),
    whatsapp: normalizePhone(contact.whatsapp.trim()),

    // Mantener la estructura original de RUTINA.
    answer_1: getAnswer('edad'),
    answer_2: getAnswer('objetivo'),
    answer_3: getAnswer('entrenamientoActual'),
    answer_4: getAnswer('experiencia'),
    answer_5: getAnswer('dificultad'),
    answer_6: getAnswer('lugar'),
    answer_7: getAnswer('material'),
    answer_8: getAnswer('tiempo'),
    answer_9: getAnswer('etapa'),
    answer_10: getAnswer('tipoAyuda'),

    // Situación actual con PombalFit (columna AA).
    situacionPombalfit: getAnswer('situacionPombalfit') ?? '',

    answers: detailed,

    registeredAt: new Date().toISOString(),
    pageUrl,

    ...utm,
  }
}

/**
 * Envía los datos a la API del proyecto,
 * que posteriormente los reenvía al destino configurado.
 */
export async function submitLead(payload: LeadPayload) {
  const response = await fetch('/api/leads', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error('No se pudo enviar el formulario')
  }
}

