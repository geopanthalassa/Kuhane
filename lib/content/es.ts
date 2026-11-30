// ---------------------------------------------------------------------------
// Diccionario de contenido en español — es el idioma por defecto del sitio.
// Reexporta el contenido real ya verificado de lib/site-content.ts (misma
// regla NO INVENTAR DATOS) y le suma un puñado de textos de interfaz que
// antes estaban escritos directo en los componentes (título de los grupos
// de Habitaciones, botones del lightbox, etc.) para que también puedan
// traducirse en en.ts.
// ---------------------------------------------------------------------------
import {
  site,
  ubicacionGeo,
  nav,
  hero,
  rapaNui,
  kuhane,
  experiencias,
  otrasExperiencias,
  experienciasKuhaneTours,
  toursIntro,
  toursPrivados,
  toursGrupales,
  cultura,
  sofia,
  libros,
  habitaciones,
  habitacionesIntro,
  huespedes,
  galeria,
  tourVirtual,
  resenas,
  kuhaneEspera,
  cta,
  reserva,
  aeropuerto,
  footer,
  ubicacion,
  whatsappWidget,
  TODO_PLACEHOLDER,
} from "@/lib/site-content";

const ui = {
  consultarDisponibilidad: "Consultar disponibilidad",
  habitacionesGroupTitle: "Habitaciones",
  // 26/10/2026, pedido de Andre: mismo cambio que en site-content.ts —
  // "frente al mar" no es preciso para los bungalows.
  bungalowsGroupTitle: "Bungalows a metros de la plataforma costera",
  cerrar: "Cerrar",
  fotoAnterior: "Foto anterior",
  fotoSiguiente: "Foto siguiente",
  abrirMenu: "Abrir menú",
  reservarNav: "Reservar",
  elegirFechasError: "Elige fechas de llegada y salida para continuar.",
  // Sumados al construir el switch ES/EN (7/9/2026): textos que antes
  // estaban escritos directo en los componentes.
  exploreLabel: "Explorar",
  contactLabel: "Contacto",
  sernaturCertLabel: "Certificado SERNATUR",
  cancellationLabel: "Política de cancelación",
  almaLabel: "Alma, en lengua rapanui",
  // 24/9/2026: crédito al pie de página, pedido de Andre — enlaza a
  // https://www.nukumarketing.com/ (URL confirmada por Andre, no inventada).
  developedByLabel: "Desarrollado por Nuku Marketing",
  librosLabel: "Libros",
  llegadaLabel: "Llegada",
  anterior: "Anterior",
  siguiente: "Siguiente",
  reviewsCountSuffix: "reseñas",
  disponibleProximamente: "Disponible próximamente",
  activarSonido: "Activar sonido",
  silenciar: "Silenciar",
  // 4/10/2026: conversor de moneda a USD (pedido de Andre: "la gente de
  // afuera pueda ver el precio directamente en dólares"). Va al lado del
  // precio en CLP, nunca lo reemplaza — y solo se muestra si se pudo
  // obtener un tipo de cambio real (ver lib/useUsdRate.ts).
  aproxUsdPrefix: "≈ US$",
  aproxUsdSuffix: "aprox. · tipo de cambio referencial del día",
};

export const es = {
  site,
  ubicacionGeo,
  nav,
  hero,
  rapaNui,
  kuhane,
  experiencias,
  otrasExperiencias,
  experienciasKuhaneTours,
  toursIntro,
  toursPrivados,
  toursGrupales,
  cultura,
  sofia,
  libros,
  habitaciones,
  habitacionesIntro,
  huespedes,
  galeria,
  tourVirtual,
  resenas,
  kuhaneEspera,
  cta,
  reserva,
  aeropuerto,
  footer,
  ubicacion,
  whatsappWidget,
  ui,
  TODO_PLACEHOLDER,
};

export type Content = typeof es;
