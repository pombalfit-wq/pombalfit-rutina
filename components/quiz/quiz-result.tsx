
'use client'

import {
  CheckCircle2,
  Download,
  Gift,
  MessageCircle,
  Sparkles,
} from 'lucide-react'
import type { QuizConfig, QuizLink } from '@/lib/quiz/types'
import { primaryButtonClass, screenHeadingClass } from './styles'
import { useFocusOnMount } from './use-focus-on-mount'

function linkProps(link: QuizLink) {
  return link.openInNewTab
    ? { href: link.url, target: '_blank', rel: 'noopener noreferrer' }
    : { href: link.url }
}

export function QuizResult({
  content,
  name,
}: {
  content: QuizConfig['result']
  name: string
}) {
  const headingRef = useFocusOnMount<HTMLHeadingElement>()
  const firstName = name.trim().split(/\s+/)[0] ?? ''
  const title = content.title.replace('{name}', firstName)

  return (
    <div className="flex flex-1 flex-col gap-8 pt-10 sm:pt-14">

      {/* DESCARGA DE LA GUÍA GRATUITA */}

      <section className="text-center" aria-labelledby="result-title">
        <div
          aria-hidden="true"
          className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-accent text-primary animate-in zoom-in-50 duration-500 motion-reduce:animate-none"
        >
          <CheckCircle2 className="size-10" strokeWidth={1.75} />
        </div>

        <h1
          id="result-title"
          ref={headingRef}
          tabIndex={-1}
          className={`${screenHeadingClass} sm:text-4xl`}
        >
          {title}
        </h1>

        <p className="mt-3 text-pretty text-lg text-muted-foreground">
          {content.description}
        </p>

        <a
          {...linkProps(content.primaryCta)}
          className={`${primaryButtonClass} mt-8`}
        >
          <Download className="size-5" aria-hidden="true" />
          {content.primaryCta.label}
        </a>
      </section>

      {/* RETO GRATUITO DE NAVIDAD */}

      <section
        aria-labelledby="christmas-title"
        className="rounded-3xl border border-border bg-secondary p-6 sm:p-8"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
          <Gift className="size-4" aria-hidden="true" />
          Regalo de Navidad PombalFit
        </span>

        <h2
          id="christmas-title"
          className="mt-4 text-balance text-2xl font-bold leading-snug text-foreground sm:text-3xl"
        >
          21 días para volver a ti ✨
        </h2>

        <p className="mt-2 font-semibold text-primary">
          Del 21 de diciembre al 10 de enero
        </p>

        <div className="mt-4 flex flex-col gap-3 text-base leading-relaxed text-muted-foreground">
          <p>
            Esta Navidad queremos regalarte 21 días para volver a cuidarte,
            recuperar tus hábitos y empezar el nuevo año sintiéndote mejor.
          </p>

          <p>
            Durante 21 días recibirás, de forma totalmente gratuita:
          </p>

          <ul className="flex flex-col gap-3">
            <li>🥗 Una receta saludable cada día.</li>
            <li>🏋️ Un ejercicio o rutina de entrenamiento en vídeo.</li>
            <li>💗 Un consejo para cuidarte y mejorar tus hábitos.</li>
          </ul>

          <p>
            Sin exigencias, sin agobios y disfrutando también de la Navidad.
            Porque cuidarte no significa renunciar a disfrutar.
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-border bg-background p-4">
          <div className="flex items-center gap-2 font-bold text-foreground">
            <MessageCircle
              className="size-5 text-primary"
              aria-hidden="true"
            />
            ¿Cómo puedes acceder al reto?
          </div>

          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Compartiremos el enlace de acceso al reto gratuito en nuestro
            canal de WhatsApp, al que acabas de unirte.
            ¡Estate muy pendiente para no perdértelo!
          </p>
        </div>

        {/* OFERTA EXCLUSIVA DE NAVIDAD */}

        <div className="mt-8 border-t border-border pt-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
            <Sparkles className="size-4" aria-hidden="true" />
            Oferta exclusiva de Navidad
          </span>

          <h2 className="mt-4 text-balance text-2xl font-bold leading-snug text-foreground sm:text-3xl">
            Tu regalo de Navidad empieza en enero 🎁
          </h2>

          <div className="mt-4 flex flex-col gap-3 text-base leading-relaxed text-muted-foreground">
            <p>
              ¿Te imaginas llegar al verano habiendo perdido grasa,
              definido tu cuerpo, ganado fuerza y sintiéndote mucho mejor contigo misma?
            </p>

            <p>
              En PombalFit queremos acompañarte con un plan de nutrición
              y entrenamiento personalizado, adaptado a ti, a tus objetivos
              y a tu día a día.
            </p>

            <p>
              Aprovecha nuestra oferta exclusiva de Navidad y reserva
              tu plaza para empezar a trabajar en tus objetivos
              desde el próximo 11 de enero.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-background p-5 text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-primary">
              Plazas limitadas
            </p>

            <p className="mt-2 text-xl font-bold text-foreground">
              Empezamos el 11 de enero de 2027
            </p>

            <p className="mt-3 text-sm text-muted-foreground">
              Elige el plan que mejor se adapte a ti:
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-secondary p-3 font-bold text-foreground">
                3 meses
              </div>

              <div className="rounded-xl bg-secondary p-3 font-bold text-foreground">
                6 meses
              </div>

              <div className="rounded-xl bg-secondary p-3 font-bold text-foreground">
                12 meses
              </div>
            </div>
          </div>

          <a
            {...linkProps(content.upsell.cta)}
            className={`${primaryButtonClass} mt-6`}
          >
            QUIERO RESERVAR MI PLAZA
          </a>
        </div>
      </section>
    </div>
  )
}
