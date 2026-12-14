
import type { QuizConfig } from '../types'

export const rutinaQuiz: QuizConfig = {
  id: 'rutina-pombalfit',
  brand: 'PombalFit',

  welcome: {
    title: 'Rutina PombalFit',
    headline: '¿Quieres empezar a entrenar después de los 40 y no sabes por dónde empezar?',
    description:
      'Responde 5 preguntas rápidas y recibe GRATIS nuestra Guía definitiva para empezar a entrenar a partir de los 40, con un entrenamiento de 30 minutos para que puedas empezar desde casa.',
    cta: 'QUIERO MI RUTINA GRATIS',
    highlights: [
      'Especial mujeres +40',
      'Entrenamiento de fuerza',
      'Desde casa',
    ],
  },

  questions: [
    {
      id: 'objetivo',
      title: '¿Qué te gustaría conseguir principalmente con el entrenamiento?',
      options: [
        { value: 'perder_grasa', label: 'Perder grasa' },
        { value: 'tonificar', label: 'Tonificar y verme más firme' },
        { value: 'piernas_gluteos', label: 'Mejorar piernas y glúteos' },
        { value: 'fuerza_musculo', label: 'Ganar fuerza y masa muscular' },
        { value: 'energia', label: 'Tener más energía' },
        { value: 'forma_fisica', label: 'Mejorar mi forma física' },
        { value: 'sentirme_mejor', label: 'Cuidarme y sentirme mejor' },
      ],
    },

    {
      id: 'experiencia',
      title: '¿Qué experiencia tienes entrenando?',
      options: [
        {
          value: 'principiante',
          label: 'Prácticamente ninguna, quiero empezar desde cero',
        },
        {
          value: 'abandono',
          label: 'He empezado varias veces, pero termino dejándolo',
        },
        {
          value: 'dudas',
          label: 'Entreno, pero no sé si estoy haciendo lo correcto',
        },
        {
          value: 'sin_resultados',
          label: 'Entreno regularmente, pero no consigo los resultados que busco',
        },
        {
          value: 'constante',
          label: 'Tengo experiencia y soy bastante constante',
        },
      ],
    },

    {
      id: 'dificultad',
      title: '¿Qué es lo que MÁS te está costando?',
      options: [
        { value: 'ejercicios', label: 'No sé qué ejercicios hacer' },
        { value: 'constancia', label: 'Me cuesta ser constante' },
        { value: 'tiempo', label: 'No tengo tiempo' },
        { value: 'sin_resultados', label: 'Entreno, pero no veo resultados' },
        { value: 'motivacion', label: 'Me falta motivación' },
        {
          value: 'progresar',
          label: 'No sé qué pesos utilizar ni cómo progresar',
        },
        {
          value: 'alimentacion',
          label: 'Siento que la alimentación está frenando mis resultados',
        },
        {
          value: 'no_se_empezar',
          label: 'Simplemente no sé por dónde empezar',
        },
      ],
    },

    {
      id: 'tipoAyuda',
      title: '¿Qué tipo de ayuda estás buscando en este momento? 💗',
      options: [
        {
          value: 'solo_rutina',
          label: 'Solo quiero una rutina para entrenar por mi cuenta',
        },
        {
          value: 'orientacion',
          label: 'Me gustaría tener algo de orientación para entrenar mejor',
        },
        {
          value: 'plan_personalizado',
          label: 'Busco un plan de nutrición y entrenamiento adaptado a mí',
        },
        {
          value: 'asesoramiento',
          label: 'Me gustaría que me asesoraseis para saber qué opción me conviene',
        },
        {
          value: 'quiero_contacto',
          label: 'Quiero que me contactéis para recibir información',
        },
      ],
    },

    {
      id: 'situacionPombalfit',
      title: '¿Cuál es tu situación actual con PombalFit? 💗',
      options: [
        {
          value: 'clienta_actual',
          label: '💗 Soy clienta actual y tengo un plan activo con PombalFit',
        },
        {
          value: 'antigua_clienta',
          label: '🌸 Fui clienta de PombalFit, pero ahora mismo no tengo ningún plan activo',
        },
        {
          value: 'nueva_clienta',
          label: '✨ Nunca he tenido un plan con PombalFit',
        },
      ],
    },
  ],

  leadForm: {
    title: '¡Ya casi tienes tu guía! 💗',
    description:
      'Déjanos tus datos para guardar tus respuestas y acceder gratis a tu guía de entrenamiento PombalFit.',
    submitLabel: 'CONTINUAR Y CONSEGUIR MI GUÍA',
    privacyConsentLabel: 'He leído y acepto la Política de Privacidad.',
    privacyPolicy: {
      label: 'Política de Privacidad',
      url: 'https://pombalfit.com/politica-de-privacidad',
      openInNewTab: true,
    },
  },

  result: {
    title: '¡Tu guía está preparada, {name}! 💗',
    description:
      'Ya puedes acceder a tu Guía definitiva para empezar a entrenar a partir de los 40.',

    primaryCta: {
      label: 'DESCARGAR MI GUÍA GRATIS',
      url: 'https://drive.google.com/file/d/1mJD1goPtnKHQpjEVbEz4NabKcR__IT9R/view?usp=sharing',
      openInNewTab: true,
    },

    upsell: {
      title: '21 días para volver a ti ✨',
      paragraphs: [
        'Del 21 de diciembre al 10 de enero, disfruta de 21 días de recetas, entrenamientos en vídeo y consejos totalmente gratuitos.',
        'Encuentra el acceso al reto en nuestro canal de WhatsApp.',
        'Reserva tu plaza con nuestra oferta exclusiva de Navidad y empieza tu plan personalizado el 11 de enero. ¡Plazas limitadas!',
      ],

      cta: {
        label: 'QUIERO RESERVAR MI PLAZA',
        url: 'https://pombalfit.com/planes-pombalfit/',
        openInNewTab: true,
      },
    },
  },
}

