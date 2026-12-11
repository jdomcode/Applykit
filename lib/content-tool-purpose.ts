import type { Locale } from "@/lib/i18n/config";

type ToolPurpose = Readonly<{ when: string; check: string }>;

const purpose: Readonly<Partial<Record<string, Record<Locale, ToolPurpose>>>> = {
  "cover-letter-generator": {
    es: {
      when: "Cuando la vacante pide una carta aparte o necesitas explicar por qué tu experiencia encaja con ese puesto.",
      check: "Elige un requisito del anuncio y vincúlalo con un logro real. Si solo vas a adjuntar el CV, usa el correo de postulación."
    },
    en: {
      when: "When the posting asks for a separate letter or you need room to explain why your experience fits that role.",
      check: "Pick one requirement and connect it to a real accomplishment. If you're just attaching a résumé, use the application email instead."
    }
  },
  "job-application-email-generator": {
    es: {
      when: "Cuando la vacante acepta el CV por correo. Identifica el puesto y explica en una frase por qué tu perfil encaja.",
      check: "Revisa el asunto que pide el anuncio y adjunta el archivo correcto. El generador prepara el texto, pero no adjunta ni envía tu CV."
    },
    en: {
      when: "When the employer accepts résumés by email. Name the role and give one sentence on why you fit.",
      check: "Check the posting's subject-line instructions and attach the right file. The generator drafts the text but does not attach or send your résumé."
    }
  },
  "follow-up-email-generator": {
    es: {
      when: "Cuando ya tuviste una entrevista y quieres consultar el próximo paso. Si te dieron una fecha de respuesta, espera a que pase antes de pedir novedades.",
      check: "Añade un detalle de la conversación que la otra persona reconozca. Pide una actualización concreta, sin volver a enviar tu presentación completa."
    },
    en: {
      when: "After an interview, when you want to ask about the next step. If they gave you a response date, wait until it passes before asking for an update.",
      check: "Mention one detail from the conversation they will recognize. Ask for a specific update instead of sending your full introduction again."
    }
  },
  "recruiter-message-generator": {
    es: {
      when: "Para el primer contacto con un reclutador, por ejemplo, para preguntar si sigue abierta una vacante concreta.",
      check: "Menciona una habilidad con un ejemplo breve y pide un solo siguiente paso. Si ya tuviste una entrevista, usa el correo de seguimiento."
    },
    en: {
      when: "For the first contact with a recruiter, such as asking whether a specific opening is still available.",
      check: "Mention one skill with a short example and ask for one next step. If you've already interviewed, use the follow-up email instead."
    }
  },
  "resignation-letter-generator": {
    es: {
      when: "Cuando ya decidiste renunciar y necesitas dejar por escrito la fecha de tu último día de trabajo.",
      check: "Verifica el plazo de aviso que te aplica antes de fijar la fecha. La carta no calcula el preaviso ni sustituye las reglas de tu contrato."
    },
    en: {
      when: "When you have decided to resign and need to put your last working day in writing.",
      check: "Check the notice period that applies before setting the date. The letter does not calculate notice or override your contract."
    }
  },
  "salary-negotiation-email-generator": {
    es: {
      when: "Cuando conoces la oferta o el rango del puesto y quieres proponer una compensación distinta sin cerrar la conversación.",
      check: "Indica moneda y período (mensual o anual) y aclara si hablas de sueldo base o compensación total. Usa cifras comparables."
    },
    en: {
      when: "When you know the offer or range and want to propose different compensation while keeping the conversation open.",
      check: "State the currency and pay period, and specify whether you mean base pay or total compensation. Compare like with like."
    }
  },
  "linkedin-bio-generator": {
    es: {
      when: "Para actualizar la sección Acerca de de LinkedIn cuando buscas un nuevo puesto o quieres que te encuentren por una especialidad.",
      check: "Abre con tu especialidad y añade una prueba concreta de tu trabajo. Si necesitas dos o tres líneas para un CV, usa la bio profesional."
    },
    en: {
      when: "For updating your LinkedIn About section when targeting a new role or making your specialty easier to find.",
      check: "Lead with your specialty and add one example of your work. If you need two or three lines for a résumé, use the short professional bio."
    }
  },
  "professional-bio-generator": {
    es: {
      when: "Para una presentación breve en un CV, portafolio o página de equipo, donde hay poco espacio para explicar qué haces.",
      check: "Nombra tu rol, a quién ayudas y un resultado que puedas respaldar. Ajusta la voz al lugar: una página de equipo puede pedir tercera persona."
    },
    en: {
      when: "For a short introduction on a résumé, portfolio, or team page where you have little space to explain your work.",
      check: "Name your role, who you help, and one result you can support. Match the voice to the venue: a team page may call for third person."
    }
  }
};

export function getToolPurpose(slug: string, locale: Locale): ToolPurpose | undefined {
  return purpose[slug]?.[locale];
}
