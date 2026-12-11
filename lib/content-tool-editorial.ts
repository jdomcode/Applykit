import type { Locale } from "@/lib/i18n/config";

export type ToolEditorialContent = Readonly<{
  heading: string;
  intro: string;
  sections: Array<Readonly<{
    heading: string;
    body: string[];
    bullets?: string[];
  }>>;
  example: Readonly<{
    heading: string;
    context: string;
    text: string;
  }>;
}>;

const coverLetterEditorial: Record<Locale, ToolEditorialContent> = {
  en: {
    heading: "How to get more value from your cover letter",
    intro: "The generator gives you a structured draft. The stronger result comes from reviewing that draft against the actual vacancy and replacing broad language with details that are true and relevant to the employer.",
    sections: [
      {
        heading: "Use the vacancy as your filter",
        body: [
          "Choose the experience and skills that support the main responsibilities in the job description. You do not need to include everything from your resume.",
          "A focused letter is more useful than a comprehensive one because the reader can understand the connection between your background and the role quickly."
        ]
      },
      {
        heading: "Keep the claims specific and supportable",
        body: [
          "Replace general statements such as 'I am highly qualified' with concrete information about the work you actually do, the tools you use, or the responsibilities you already manage."
        ],
        bullets: [
          "Name relevant skills instead of using broad labels.",
          "Do not add achievements, certifications, or responsibilities that are not part of your real background.",
          "Use numbers only when you know they are accurate and meaningful."
        ]
      },
      {
        heading: "Edit before sending",
        body: [
          "Check the company name, role title, tone, and closing. Remove any sentence that could be sent unchanged to an unrelated employer. The final letter should sound like your application, not like a generic template."
        ]
      }
    ],
    example: {
      heading: "Quick personalization example",
      context: "Generic: 'I have strong technical skills and believe I would be a good fit.'",
      text: "More specific: 'My current work includes Power BI reporting, SQL-based data validation, and production issue analysis, which aligns with the reporting and data-quality responsibilities in this role.'"
    }
  },
  es: {
    heading: "Cómo obtener más valor de tu carta de presentación",
    intro: "El generador te entrega un borrador estructurado. El resultado mejora cuando comparas ese borrador con la vacante real y sustituyes frases amplias por detalles verdaderos y relevantes para la empresa.",
    sections: [
      {
        heading: "Usa la vacante como filtro",
        body: [
          "Selecciona la experiencia y las habilidades que respaldan las responsabilidades principales descritas en la oferta. No necesitas incluir todo lo que aparece en tu CV.",
          "Una carta enfocada es más útil que una carta exhaustiva porque permite entender rápidamente la relación entre tu experiencia y el puesto."
        ]
      },
      {
        heading: "Mantén afirmaciones específicas y verificables",
        body: [
          "Sustituye frases generales como 'estoy altamente capacitado' por información concreta sobre el trabajo que realizas, las herramientas que utilizas o las responsabilidades que ya manejas."
        ],
        bullets: [
          "Menciona habilidades relevantes en vez de usar etiquetas generales.",
          "No agregues logros, certificaciones o responsabilidades que no formen parte de tu experiencia real.",
          "Usa cifras solo cuando sean correctas y realmente aporten contexto."
        ]
      },
      {
        heading: "Edita antes de enviar",
        body: [
          "Verifica el nombre de la empresa, el puesto, el tono y el cierre. Elimina cualquier oración que puedas enviar sin cambios a una empresa totalmente distinta. La versión final debe sentirse como tu postulación, no como una plantilla genérica."
        ]
      }
    ],
    example: {
      heading: "Ejemplo rápido de personalización",
      context: "Genérico: 'Tengo fuertes habilidades técnicas y considero que encajo bien en la posición.'",
      text: "Más específico: 'Mi trabajo actual incluye reportería en Power BI, validación de datos con SQL y análisis de incidencias en producción, experiencia que se relaciona con las responsabilidades de reportería y calidad de datos de esta posición.'"
    }
  }
};


const jobApplicationEmailEditorial: Record<Locale, ToolEditorialContent> = {
  en: {
    heading: "How to make your application email easier to review",
    intro: "The generator gives you a concise starting point. Before sending, make sure the subject, role, attachment, and one relevant qualification are immediately clear to the person receiving the message.",
    sections: [
      {
        heading: "Lead with the role",
        body: [
          "State the exact position in the first sentence and use a subject line that identifies the application. This helps recruiters process the message quickly and reduces the chance that your email looks generic."
        ],
        bullets: [
          "Follow any subject format in the vacancy.",
          "When none is given, combine the role and your name.",
          "Check the company and position names before sending."
        ]
      },
      {
        heading: "Add one useful reason to open the resume",
        body: [
          "Mention a skill or responsibility that is central to the role and genuinely part of your experience. One specific sentence is usually more useful than a long summary of your entire career."
        ]
      },
      {
        heading: "Verify the attachment",
        body: [
          "Mention the resume clearly, use a professional filename, and open the attachment before sending to confirm that it is the correct version."
        ],
        bullets: [
          "Use your name in the filename.",
          "Remove labels such as final, new, or version 3.",
          "Attach every document the vacancy explicitly requests."
        ]
      }
    ],
    example: {
      heading: "Quick improvement example",
      context: "Generic: 'Please see my resume. I am interested in working with your company.'",
      text: "More specific: 'I am applying for the QA Analyst position. My current work includes functional testing, API validation, and SQL-based investigation, and I have attached my resume for your review.'"
    }
  },
  es: {
    heading: "Cómo hacer que tu correo de postulación sea más fácil de revisar",
    intro: "El generador te entrega un punto de partida breve. Antes de enviarlo, confirma que el asunto, la posición, el archivo adjunto y una cualificación relevante sean claros desde el primer vistazo.",
    sections: [
      {
        heading: "Comienza por la posición",
        body: [
          "Menciona el nombre exacto del puesto en la primera frase y utiliza un asunto que identifique la aplicación. Esto facilita el trabajo del reclutador y reduce la posibilidad de que el correo parezca genérico."
        ],
        bullets: [
          "Respeta el formato de asunto indicado en la vacante.",
          "Cuando no exista uno, combina el puesto y tu nombre.",
          "Verifica empresa y posición antes de enviar."
        ]
      },
      {
        heading: "Incluye una razón útil para abrir el CV",
        body: [
          "Menciona una habilidad o responsabilidad central para el puesto que realmente forme parte de tu experiencia. Una frase específica suele aportar más que un resumen extenso de toda tu trayectoria."
        ]
      },
      {
        heading: "Comprueba el archivo adjunto",
        body: [
          "Menciona el CV con claridad, utiliza un nombre de archivo profesional y ábrelo antes de enviar para confirmar que es la versión correcta."
        ],
        bullets: [
          "Incluye tu nombre en el archivo.",
          "Elimina etiquetas como final, nuevo o versión 3.",
          "Adjunta todos los documentos que la vacante solicite expresamente."
        ]
      }
    ],
    example: {
      heading: "Ejemplo rápido de mejora",
      context: "Genérico: 'Adjunto mi CV. Me interesa trabajar en su empresa.'",
      text: "Más específico: 'Me postulo a la posición de QA Analyst. Mi trabajo actual incluye pruebas funcionales, validación de APIs e investigación con SQL, y adjunto mi CV para su revisión.'"
    }
  }
};


const interviewFollowUpEditorial: Record<Locale, ToolEditorialContent> = {
  en: {
    heading: "How to make your interview follow-up more useful",
    intro: "Use the generator as a concise starting point, then adjust the message to the real interview. The strongest follow-up thanks the interviewer, identifies the role, references one genuine discussion point, and respects the employer's timeline.",
    sections: [
      {
        heading: "Separate thank-you from status checking",
        body: [
          "A thank-you can be sent soon after the interview. A request for an update should wait until the timeline shared by the employer has passed or until a reasonable number of business days has elapsed when no timeline was given."
        ],
        bullets: [
          "Use the first message to close the interview professionally.",
          "Do not turn a thank-you into a demand for a decision.",
          "Respect any explicit instruction about when candidates will be contacted."
        ]
      },
      {
        heading: "Reference one real part of the conversation",
        body: [
          "Mentioning a relevant responsibility, project, challenge, or team need discussed during the interview makes the message specific without repeating the entire conversation. One accurate detail is usually enough."
        ]
      },
      {
        heading: "Keep the tone calm",
        body: [
          "Avoid repeated requests, urgent wording, or emotional comments about waiting. A follow-up should make it easier for the hiring team to remember your application and respond when they have an update."
        ]
      }
    ],
    example: {
      heading: "Quick improvement example",
      context: "Generic: 'I am following up to see if there is any news about my interview.'",
      text: "More specific: 'Thank you again for discussing the QA Analyst role with me. I appreciated learning more about the team's API testing and production validation process, and I remain interested in the opportunity.'"
    }
  },
  es: {
    heading: "Cómo hacer más útil tu seguimiento después de una entrevista",
    intro: "Usa el generador como un punto de partida breve y luego adapta el mensaje a la entrevista real. El mejor seguimiento agradece el tiempo, identifica la posición, menciona un punto verdadero de la conversación y respeta los tiempos de la empresa.",
    sections: [
      {
        heading: "Separa el agradecimiento de la consulta de estado",
        body: [
          "Puedes enviar un agradecimiento poco después de la entrevista. Para pedir una actualización, espera a que pase el plazo indicado por la empresa o un número razonable de días laborables cuando no se haya comunicado una fecha."
        ],
        bullets: [
          "Usa el primer mensaje para cerrar profesionalmente la entrevista.",
          "No conviertas el agradecimiento en una exigencia de decisión.",
          "Respeta cualquier instrucción expresa sobre cuándo contactarán a los candidatos."
        ]
      },
      {
        heading: "Menciona un punto real de la conversación",
        body: [
          "Hacer referencia a una responsabilidad, proyecto, reto o necesidad del equipo comentada durante la entrevista vuelve el mensaje específico sin repetir toda la conversación. Un detalle correcto suele ser suficiente."
        ]
      },
      {
        heading: "Mantén un tono calmado",
        body: [
          "Evita solicitudes repetidas, lenguaje urgente o comentarios emocionales sobre la espera. El seguimiento debe facilitar que el equipo recuerde tu postulación y responda cuando tenga una actualización."
        ]
      }
    ],
    example: {
      heading: "Ejemplo rápido de mejora",
      context: "Genérico: 'Doy seguimiento para saber si hay alguna novedad sobre mi entrevista.'",
      text: "Más específico: 'Gracias nuevamente por conversar conmigo sobre la posición de QA Analyst. Aprecié conocer mejor el proceso de pruebas de APIs y validación en producción del equipo, y mantengo mi interés en la oportunidad.'"
    }
  }
};


const recruiterMessageEditorial: Record<Locale, ToolEditorialContent> = {
  en: {
    heading: "How to make your recruiter message easier to answer",
    intro: "Use the generator as a concise starting point, then add the real context that explains why you chose that recruiter and what kind of role you are targeting. A useful first message should be specific without becoming a mini resume.",
    sections: [
      {
        heading: "Start with a real reason for reaching out",
        body: [
          "Reference the vacancy, hiring area, recruiter specialty, or previous interaction that makes the contact relevant. This immediately separates your message from mass outreach."
        ],
        bullets: [
          "Name the target role or job family.",
          "Check that the recruiter actually works in that area.",
          "Avoid generic praise that does not explain the connection."
        ]
      },
      {
        heading: "Summarize relevance, not your whole career",
        body: [
          "Mention your current role or experience level and two or three skills that matter for the target position. The purpose is to give the recruiter enough information to decide whether to open your profile or continue the conversation."
        ]
      },
      {
        heading: "Ask for one simple next step",
        body: [
          "A focused question is easier to answer than several requests at once. Ask whether your background could fit a role, whether the recruiter handles that area, or whether you may share a resume."
        ]
      }
    ],
    example: {
      heading: "Quick improvement example",
      context: "Generic: 'Hi, I am looking for a job. Can you help me?'",
      text: "More specific: 'I saw that you recruit for QA roles. I currently work with functional testing, Postman, SQL, and production issue analysis, and I am exploring QA Analyst opportunities where that experience is relevant.'"
    }
  },
  es: {
    heading: "Cómo hacer que tu mensaje a un reclutador sea más fácil de responder",
    intro: "Usa el generador como punto de partida breve y luego añade el contexto real que explique por qué elegiste a ese reclutador y qué tipo de posición buscas. Un buen primer mensaje debe ser específico sin convertirse en un CV reducido.",
    sections: [
      {
        heading: "Comienza con una razón real para escribir",
        body: [
          "Menciona la vacante, área de contratación, especialidad del reclutador o interacción previa que haga relevante el contacto. Esto diferencia tu mensaje de un envío masivo."
        ],
        bullets: [
          "Indica el puesto o familia de roles objetivo.",
          "Comprueba que el reclutador realmente trabaje esa área.",
          "Evita elogios genéricos que no expliquen la conexión."
        ]
      },
      {
        heading: "Resume tu relevancia, no toda tu carrera",
        body: [
          "Menciona tu rol actual o nivel de experiencia y dos o tres habilidades importantes para la posición objetivo. El propósito es aportar suficiente información para que el reclutador decida si abre tu perfil o continúa la conversación."
        ]
      },
      {
        heading: "Pide un solo siguiente paso",
        body: [
          "Una pregunta concreta es más fácil de responder que varias solicitudes a la vez. Pregunta si tu experiencia podría encajar, si maneja posiciones de esa área o si puedes compartir tu CV."
        ]
      }
    ],
    example: {
      heading: "Ejemplo rápido de mejora",
      context: "Genérico: 'Hola, estoy buscando trabajo. ¿Puede ayudarme?'",
      text: "Más específico: 'Vi que trabajas con posiciones de QA. Actualmente realizo pruebas funcionales, validación con Postman, consultas SQL y análisis de incidencias en producción, y estoy explorando oportunidades de QA Analyst donde esa experiencia sea relevante.'"
    }
  }
};


const salaryNegotiationEditorial: Record<Locale, ToolEditorialContent> = {
  en: {
    heading: "How to strengthen a salary negotiation email",
    intro: "Use the generator to create a concise first draft, then make the request specific to the offer you actually received. The strongest negotiation emails confirm interest, state a clear target, and support it with relevant experience rather than pressure or personal expenses.",
    sections: [
      {
        heading: "Confirm interest before negotiating",
        body: [
          "Thank the employer for the offer and make it clear that you remain interested in the role. This frames compensation as one part of a serious employment discussion rather than a rejection of the opportunity."
        ],
        bullets: [
          "Name the role or offer clearly.",
          "Keep the opening brief.",
          "Avoid sounding as though compensation is the only factor that matters."
        ]
      },
      {
        heading: "Use a defensible target",
        body: [
          "A figure or range is easier to discuss when it is connected to the responsibilities of the role, your directly relevant experience, and credible market context. Do not invent competing offers or unsupported salary data."
        ]
      },
      {
        heading: "Leave room for a professional response",
        body: [
          "Ask whether there is flexibility rather than presenting an ultimatum. The employer may accept, counter, keep the salary fixed, or discuss another part of the compensation package."
        ]
      }
    ],
    example: {
      heading: "Quick improvement example",
      context: "Generic: 'The salary is too low. I need more money.'",
      text: "More specific: 'I remain very interested in the role. Based on the responsibilities and my directly relevant Power BI, SQL, and reporting experience, I would like to discuss whether there is flexibility to move the base salary closer to the USD 74,000–78,000 range.'"
    }
  },
  es: {
    heading: "Cómo fortalecer un correo de negociación salarial",
    intro: "Usa el generador para crear un primer borrador breve y luego adapta la solicitud a la oferta que realmente recibiste. Los mejores correos confirman interés, presentan un objetivo claro y lo respaldan con experiencia relevante en lugar de presión o gastos personales.",
    sections: [
      {
        heading: "Confirma tu interés antes de negociar",
        body: [
          "Agradece la oferta y deja claro que sigues interesado en la posición. Esto presenta la compensación como una parte de una conversación laboral seria y no como un rechazo de la oportunidad."
        ],
        bullets: [
          "Menciona claramente la posición u oferta.",
          "Mantén la apertura breve.",
          "Evita transmitir que la compensación es el único factor importante."
        ]
      },
      {
        heading: "Usa un objetivo que puedas defender",
        body: [
          "Una cifra o rango es más fácil de conversar cuando se relaciona con las responsabilidades del puesto, tu experiencia directamente relevante y contexto de mercado confiable. No inventes otras ofertas ni datos salariales sin respaldo."
        ]
      },
      {
        heading: "Deja espacio para una respuesta profesional",
        body: [
          "Pregunta si existe flexibilidad en lugar de presentar un ultimátum. La empresa puede aceptar, hacer una contraoferta, mantener el salario fijo o conversar sobre otro componente del paquete de compensación."
        ]
      }
    ],
    example: {
      heading: "Ejemplo rápido de mejora",
      context: "Genérico: 'El salario es muy bajo. Necesito más dinero.'",
      text: "Más específico: 'Mantengo mucho interés en la posición. Tomando en cuenta las responsabilidades y mi experiencia directamente relacionada con Power BI, SQL y reportes, me gustaría conversar sobre si existe flexibilidad para acercar el salario base al rango de USD 74,000–78,000.'"
    }
  }
};


const resignationLetterEditorial: Record<Locale, ToolEditorialContent> = {
  en: {
    heading: "How to make your resignation letter clear and professional",
    intro: "Use the generator as a starting point, then confirm that the final working day and any notice requirements are correct for your actual employment situation. A strong resignation letter documents the decision without turning the message into an argument or a long explanation.",
    sections: [
      {
        heading: "Confirm the date before sending",
        body: [
          "Check your contract, workplace policy, and any applicable local requirements before stating the final working day. A template cannot determine the notice period that applies to every employment arrangement."
        ],
        bullets: [
          "Make the final working day explicit.",
          "Do not assume the same notice period applies everywhere.",
          "Resolve contractual or legal uncertainty before committing to a date."
        ]
      },
      {
        heading: "Keep the reason optional",
        body: [
          "You can include a brief neutral reason when it helps, but a routine resignation letter usually does not need a detailed explanation. Avoid emotional language, accusations, or confidential information that belongs in another process."
        ]
      },
      {
        heading: "Offer only realistic transition support",
        body: [
          "A short statement about documenting open work or supporting a reasonable handover can be useful. Do not promise indefinite availability after your employment ends unless you intend to make a separate arrangement."
        ]
      }
    ],
    example: {
      heading: "Quick improvement example",
      context: "Overexplained: 'I am leaving because several things have gone wrong and I have been unhappy for months.'",
      text: "More professional: 'Please accept this letter as formal notice of my resignation. My final working day will be August 28, 2026. I appreciate the experience gained during my time with the company and will support a reasonable handover during my remaining time.'"
    }
  },
  es: {
    heading: "Cómo hacer que tu carta de renuncia sea clara y profesional",
    intro: "Usa el generador como punto de partida y luego confirma que el último día laboral y cualquier requisito de aviso sean correctos para tu situación real. Una buena carta documenta la decisión sin convertir el mensaje en una discusión ni en una explicación extensa.",
    sections: [
      {
        heading: "Confirma la fecha antes de enviar",
        body: [
          "Revisa tu contrato, políticas laborales y cualquier requisito local aplicable antes de indicar el último día. Una plantilla no puede determinar el período de aviso que corresponde a todas las relaciones laborales."
        ],
        bullets: [
          "Indica claramente el último día laboral.",
          "No asumas que el mismo período de aviso aplica en todos los lugares.",
          "Resuelve cualquier duda contractual o legal antes de comprometerte con una fecha."
        ]
      },
      {
        heading: "Mantén el motivo como algo opcional",
        body: [
          "Puedes incluir una razón neutral y breve cuando aporte contexto, pero una renuncia rutinaria normalmente no necesita una explicación detallada. Evita lenguaje emocional, acusaciones o información confidencial que deba manejarse mediante otro proceso."
        ]
      },
      {
        heading: "Ofrece solo una transición realista",
        body: [
          "Una frase sobre documentar asuntos abiertos o apoyar una entrega razonable puede ser útil. No prometas disponibilidad indefinida después de terminar el empleo salvo que realmente quieras acordar algo por separado."
        ]
      }
    ],
    example: {
      heading: "Ejemplo rápido de mejora",
      context: "Con demasiada explicación: 'Me voy porque muchas cosas han salido mal y llevo meses inconforme.'",
      text: "Más profesional: 'Por medio de la presente presento formalmente mi renuncia. Mi último día laboral será el 28 de agosto de 2026. Agradezco la experiencia adquirida durante mi tiempo en la empresa y apoyaré una entrega razonable durante el período restante.'"
    }
  }
};

const linkedinBioEditorial: Record<Locale, ToolEditorialContent> = {
  en: {
    heading: "How to turn a generated LinkedIn bio into a credible profile summary",
    intro: "Use the generator to create a concise starting point, then make the result specific to your real role, skills, and direction. Your LinkedIn About section should help a recruiter understand your professional identity without reading like a list of buzzwords.",
    sections: [
      {
        heading: "Lead with what you actually do",
        body: [
          "State your role, professional area, or core type of work near the beginning. Replace broad labels such as 'results-driven professional' with a description that helps someone categorize your experience quickly."
        ],
        bullets: [
          "Name your current role or strongest professional area.",
          "Mention only skills you can support with real experience.",
          "Keep internal company terminology out unless outsiders can understand it."
        ]
      },
      {
        heading: "Use skills inside context",
        body: [
          "Keywords are more useful when they are connected to responsibilities. Instead of listing SQL, Power BI, Postman, and Dynamics 365 in isolation, explain whether you use them for testing, reporting, investigation, automation, or application support."
        ]
      },
      {
        heading: "Keep the profile consistent",
        body: [
          "Check that the generated summary agrees with your headline, job history, skills, and experience level. Remove exaggerated seniority, tools, or achievements that the rest of your profile does not support."
        ]
      }
    ],
    example: {
      heading: "Quick improvement example",
      context: "Generic: 'I am a passionate technology professional with strong problem-solving skills.'",
      text: "More specific: 'I am a Systems Analyst focused on application QA, production support, reporting, and data validation, with hands-on work in SQL, Postman, Dynamics 365, and Power BI.'"
    }
  },
  es: {
    heading: "Cómo convertir una bio generada en un resumen creíble para LinkedIn",
    intro: "Usa el generador para obtener un punto de partida breve y luego vuelve el resultado específico para tu rol, habilidades y dirección reales. La sección Acerca de debe ayudar a un reclutador a entender tu identidad profesional sin parecer una lista de frases genéricas.",
    sections: [
      {
        heading: "Comienza por lo que realmente haces",
        body: [
          "Indica tu rol, área profesional o tipo principal de trabajo desde el inicio. Sustituye etiquetas como 'profesional orientado a resultados' por una descripción que permita clasificar tu experiencia rápidamente."
        ],
        bullets: [
          "Menciona tu rol actual o área profesional más fuerte.",
          "Incluye únicamente habilidades que puedas respaldar con experiencia real.",
          "Evita términos internos de tu empresa cuando una persona externa no pueda entenderlos."
        ]
      },
      {
        heading: "Usa habilidades dentro de contexto",
        body: [
          "Las palabras clave aportan más cuando están conectadas con responsabilidades. En lugar de enumerar SQL, Power BI, Postman y Dynamics 365 sin contexto, explica si los utilizas para pruebas, reportería, investigación, automatización o soporte de aplicaciones."
        ]
      },
      {
        heading: "Mantén coherencia con el perfil",
        body: [
          "Comprueba que el resumen generado coincida con tu titular, historial laboral, habilidades y nivel de experiencia. Elimina seniority, herramientas o logros exagerados que el resto del perfil no pueda respaldar."
        ]
      }
    ],
    example: {
      heading: "Ejemplo rápido de mejora",
      context: "Genérico: 'Soy un profesional apasionado por la tecnología con fuertes habilidades para resolver problemas.'",
      text: "Más específico: 'Soy Analista de Sistemas con enfoque en QA de aplicaciones, soporte a producción, reportería y validación de datos, con experiencia práctica en SQL, Postman, Dynamics 365 y Power BI.'"
    }
  }
};

const professionalBioEditorial: Record<Locale, ToolEditorialContent> = {
  en: {heading: "Write a bio for the reader, not a second resume", intro: "Use the draft to communicate a role, relevant responsibilities and a focus appropriate to the audience.", sections: [
    {heading: "Select the context", body: ["A directory bio identifies your function. A conference bio explains your connection to the topic. A portfolio bio describes your work and can point toward evidence."]},
    {heading: "Choose facts that can be verified", body: ["Use a current job title or professional focus and one or two real projects or responsibilities. Avoid confidential client names and remove generic claims you cannot support."]},
    {heading: "Adjust the voice and length", body: ["First person can suit a personal site; third person is common for a speaker introduction. Confirm the host's instructions and retain a shorter version for directory use."]}
  ],example:{heading:"Illustrative portfolio bio",context:"An operations analyst introducing a portfolio of process-improvement work.",text:"I help operations teams document recurring workflows and identify reporting discrepancies. My portfolio shows examples of process maps, validation checks and dashboards designed to make day-to-day decisions clearer."}},
  es: {heading: "Escribe una biografía para el lector, no otro CV", intro: "Usa el borrador para comunicar puesto, responsabilidades relevantes y enfoque apropiado al público.", sections:[
    {heading:"Selecciona el contexto",body:["Una bio de directorio identifica tu función. Una de conferencia explica conexión con el tema. Una de portafolio describe el trabajo y puede remitir a evidencias."]},
    {heading:"Elige hechos verificables",body:["Usa cargo actual o enfoque profesional y uno o dos proyectos o responsabilidades reales. Evita nombres confidenciales de clientes y elimina afirmaciones genéricas que no puedas respaldar."]},
    {heading:"Adapta voz y extensión",body:["La primera persona encaja en sitio personal; la tercera es frecuente para presentar ponentes. Confirma instrucciones del anfitrión y conserva versión más breve para directorio."]}
  ],example:{heading:"Biografía ilustrativa para portafolio",context:"Un analista operativo presenta su portafolio de mejora de procesos.",text:"Ayudo a equipos de operaciones a documentar flujos recurrentes e identificar discrepancias de reportes. Mi portafolio muestra ejemplos de mapas de procesos, validaciones y tableros orientados a clarificar decisiones diarias."}}
};

export function getToolEditorialContent(slug: string, locale: Locale): ToolEditorialContent | null {
  if (slug === "cover-letter-generator") {
    return coverLetterEditorial[locale];
  }
  if (slug === "job-application-email-generator") {
    return jobApplicationEmailEditorial[locale];
  }
  if (slug === "follow-up-email-generator") {
    return interviewFollowUpEditorial[locale];
  }
  if (slug === "recruiter-message-generator") {
    return recruiterMessageEditorial[locale];
  }
  if (slug === "resignation-letter-generator") {
    return resignationLetterEditorial[locale];
  }
  if (slug === "salary-negotiation-email-generator") {
    return salaryNegotiationEditorial[locale];
  }
  if (slug === "linkedin-bio-generator") {
    return linkedinBioEditorial[locale];
  }
  if (slug === "professional-bio-generator") return professionalBioEditorial[locale];
  return null;
}
