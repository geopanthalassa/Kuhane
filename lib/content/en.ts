// ---------------------------------------------------------------------------
// English content dictionary.
//
// Same project rule as lib/site-content.ts: NO INVENTING DATA. Every field
// here is a translation of the verified Spanish content in
// lib/site-content.ts (via lib/content/es.ts) — nothing new is added, no
// price, contact detail, or fact is introduced that isn't already confirmed
// in the Spanish source. Guest reviews (`resenas.testimonios`) are kept in
// their original Spanish, unmodified — translating a direct quote would
// change it, and that conflicts with the "don't invent/alter data" rule.
//
// Shape must match lib/content/es.ts exactly (see `Content` type there).
// ---------------------------------------------------------------------------
import type {
  Habitacion,
  Libro,
  Resena,
  Tour,
} from "@/lib/site-content";
import { es } from "./es";

const TODO_PLACEHOLDER = "[TO BE CONFIRMED]";

const site = {
  name: "Kuhane Etno-Hostal",
  shortName: "Kuhane",
  location: "Hanga Roa, Rapa Nui",
  url: "https://kuhanehostal.com",
  // Updated per Sofía's edit (9/23/2026, confirmed by Andre) — replaces the
  // old Booking.com figure (1.2 km).
  tahaiDistance: "200 m",
  ratings: [
    { value: "9.4", scale: "/10", source: "Booking.com", count: 121 as number | string },
    { value: "4.7", scale: "/5", source: "Google", count: 15 as number | string },
    { value: "4.7", scale: "/5", source: "Tripadvisor", count: 7 as number | string },
  ],
  // Kuhane's definitive WhatsApp Business Platform number (registered with
  // Meta, WABA "Kuhane EtnoHostal") — replaces the temporary +56 9 7766 8288
  // used in the meantime. Confirmed by Andre (10/13/2026).
  whatsapp: "+56 9 9504 5737",
  email: "contacto@kuhanehostal.com",
  address: "Kahu Mahau s/n, Hanga Roa, Easter Island, Chile",
};

const ubicacionGeo = es.ubicacionGeo;

// 10/31/2026: same fix as site-content.ts (es) — "Tours" was missing from
// the nav, on both desktop and mobile.
const nav = [
  { label: "Rapa Nui", href: "#rapa-nui" },
  { label: "Kuhane", href: "#kuhane" },
  { label: "Experiences", href: "#experiencias" },
  { label: "Tours", href: "/tours" },
  { label: "Rooms", href: "#habitaciones" },
  { label: "Culture", href: "#cultura" },
  { label: "Gallery", href: "#galeria" },
  { label: "Reviews", href: "#resenas" },
  { label: "Location", href: "#ubicacion" },
];

const hero = {
  eyebrow: "KUHANE",
  place: "Rapa Nui",
  line1: "Arrive as a traveler.",
  line2: "Connect and feel part of the island.",
  ctaPrimary: "BOOK NOW",
  ctaSecondary: "DISCOVER KUHANE",
  videoSrc: "/media/hero-kuhane.mp4",
  posterSrc: "/images/hero/hero-fallback.jpg",
  posterAlt: "Milky Way over a moai, Rapa Nui",
};

const rapaNui = {
  eyebrow: "The territory",
  // Translated from Sofía's updated Spanish copy (9/23/2026).
  title: "The most remote inhabited place on Earth.",
  body: [
    "Located in the middle of the South Pacific, Rapa Nui is almost 4,000 kilometers from mainland Chile and roughly equidistant from Tahiti. A subtropical island, with spectacular landscapes, a history of grandeur and resilience, and an unmatched living culture.",
  ],
  foto: "/images/rapa-nui/territorio.jpg",
  fotoAlt: "Aerial view of the Rano Kau crater, Rapa Nui",
};

const kuhane = {
  eyebrow: "Kuhane",
  title: "A place to feel at home.",
  // Translated from Sofía's updated Spanish copy (9/23/2026).
  body: [
    "Kuhane, in the Rapanui language, means soul. Designed to help you connect with the best of yourself, it will also be your home for a few days.",
    "From the moment you step off your flight, in every sunrise and sunset, we're with you with practical information and cultural knowledge to help you build a memorable experience.",
  ],
  hosts:
    "Sofía Abarca, founder and host of Kuhane, is a multidisciplinary artist, writer, and researcher of Rapanui history and art — always ready to share the culture and mysteries of Rapa Nui with those who stay.",
  fotos: [
    "/images/experiencias/bienvenida.jpg",
    "/images/kuhane/kuhane_02.jpg",
    "/images/kuhane/kuhane_03.jpg",
    "/images/kuhane/kuhane_04.jpg",
  ],
};

const experiencias = {
  eyebrow: "The experience",
  // Translated from Sofía's updated Spanish copy (9/23/2026).
  title: "Not just a hostel: the best way to explore and understand Rapa Nui and its culture.",
  items: [
    {
      title: "Welcome to Kuhane",
      body: "The moment you arrive, we welcome you with flower necklaces from the island and bring you home.",
      // 10/26/2026: same addition as site-content.ts (es) — a hearty,
      // varied breakfast is included, same wording as
      // habitacionesIntro.incluye / reserva.incluye translated above.
      destacado: "A hearty, varied breakfast is included in your stay.",
      // 24/9/2026: same swap as site-content.ts — garden/red-chair photo
      // out, terrace toast photo in. See note there.
      fotos: [
        "/images/experiencias/bienvenida-05.jpg",
        "/images/experiencias/bienvenida-06.jpg",
        "/images/experiencias/bienvenida-09.jpg",
        "/images/experiencias/bienvenida-08.jpg",
      ],
    },
    {
      title: "Living culture",
      body: "Island flavors, colors, and aromas, soft music, conversation by the sea, and plenty of culture: the daily ritual on Kuhane's terrace.",
      fotos: [
        "/images/experiencias/cultura-viva.jpg",
        "/images/experiencias/cultura-viva-02.jpg",
        "/images/experiencias/cultura-viva-03.jpg",
        "/images/experiencias/cultura-viva-04.jpg",
        // 05–12: same Rapa Nui dance/carving/ceremony photos Andre sent
        // (10/16/2026), mirrored from site-content.ts (es).
        "/images/experiencias/cultura-viva-05.jpg",
        "/images/experiencias/cultura-viva-06.jpg",
        "/images/experiencias/cultura-viva-07.jpg",
        "/images/experiencias/cultura-viva-08.jpg",
        "/images/experiencias/cultura-viva-09.jpg",
        "/images/experiencias/cultura-viva-10.jpg",
        "/images/experiencias/cultura-viva-11.jpg",
        "/images/experiencias/cultura-viva-12.jpg",
      ],
    },
    {
      title: "The sunset",
      // Distances updated per Sofía's edit (9/23/2026, confirmed by Andre),
      // replacing the old Booking.com figure (1.2 km).
      body: "Just 200 meters from the Tahai Ceremonial Complex and only 20 meters from the Akapu Sacred Platform, you'll have the privilege of being at the closest point to the most beautiful sunsets.",
      fotos: [
        "/images/experiencias/atardecer.jpg",
        "/images/experiencias/atardecer-05.jpg",
        "/images/experiencias/atardecer-06.jpg",
        "/images/experiencias/atardecer-07.jpg",
      ],
    },
  ],
};

const otrasExperiencias = {
  eyebrow: "Also",
  title: "Other experiences on the island",
  body: "Kuhane connects you with other adventures.",
  // 9/23/2026 (3): this paragraph used to sit on its own, above this row —
  // split in two and moved as a caption under each matching card (see the
  // Spanish source in site-content.ts for the full explanation). Second
  // half — the list of outside services — goes under the "other
  // experiences" carousel.
  // 9/23/2026 (6): Andre asked to change the opening of the sentence —
  // matches the Spanish edit in site-content.ts (see that file for the
  // full note) — and to have the text span the full width of the
  // carousel instead of being capped narrower.
  footnote:
    "We make the full experience easy by connecting you with horseback riding, diving, sailing, stargazing, hiking, art galleries, cultural shows, restaurants and bars, canoeing, photo sessions, and massages — plus a free cultural induction to help you understand the place you're visiting.",
  fotos: [
    "/images/experiencias/buceo-01.jpg",
    "/images/experiencias/buceo-02.jpg",
    "/images/experiencias/buceo-03.jpg",
    "/images/experiencias/buceo-04.jpg",
    "/images/experiencias/buceo-05.jpg",
    "/images/experiencias/buceo-06.jpg",
    "/images/experiencias/buceo-07.jpg",
    "/images/experiencias/buceo-08.jpg",
    "/images/cabalgatas/cabalgata_01.jpg",
    "/images/cabalgatas/cabalgata_02.jpg",
    "/images/cabalgatas/cabalgata_03.jpg",
  ],
};

const experienciasKuhaneTours = {
  eyebrow: "Guided tours",
  title: "Kuhane Experiences",
  body: "Private and group tours run by Kuhane to explore the island with a guide, at your own pace. Each tour's price is confirmed with your reservation, not shown on the page.",
  // 9/23/2026 (3): first half of the paragraph that used to sit on its own
  // above this row — see otrasExperiencias.footnote for the rest and the
  // full explanation.
  footnote: "Kuhane offers its own tours.",
  cta: "See tours",
  foto: es.experienciasKuhaneTours.foto,
  fotoAlt: "Rano Raraku, one of the Kuhane Tours routes",
};

// Tours — translated from the Spanish source in lib/site-content.ts
// (itinerary list sent by Andre, 9/23/2026; each highlighted stop's
// `historia` researched from the same real sources cited there). Slugs are
// kept identical to the Spanish version so the "Add to your reservation"
// link (?tour=<slug>) still resolves correctly regardless of language.
const toursIntro = {
  eyebrow: "Kuhane Experiences",
  title: "Private or group tours around Rapa Nui.",
  body: "Our tours are fun and full of content — an extra service you can add to your reservation.",
  privadosTitle: "Private tours",
  privadosBody: "Small groups, up to 4 people.",
  grupalesTitle: "Group tours",
  grupalesBody: "Up to 14 people in a minibus, with a Spanish/English-speaking guide.",
  agregarCta: "Add to your reservation",
  consultarNota: "This tour's price is confirmed with your reservation and included in the total due at the hostel.",
  paradasPendientes: "Itinerary details — coming soon.",
  volver: "← Back to Kuhane",
};

const toursPrivados: Tour[] = [
  {
    slug: "full-day-rapa-nui",
    nombre: "Full Day Rapa Nui",
    modalidad: "Private tour",
    duracion: "Full day",
    maxPersonas: 4,
    paradas: [
      "Viewpoint over the town of Hanga Roa",
      "Viewpoint of the Rano Kau volcano crater",
      "Orongo ceremonial village",
      "The perfectly cut walls of the Vinapu altar",
      "Vaihu ceremonial center and cove",
      "Ahu Akahanga ceremonial platform",
      "The moai quarry at Rano Raraku volcano",
      "Tongariki platform, with 15 moai",
    ],
    parada: "Rano Raraku",
    historia:
      "The crater that quarried the moai: for about 500 years, until the early 1700s, the volcanic stone for roughly 95% of the island's statues was cut here. Today 887 moai remain in various stages of carving, many buried up to the shoulders — including the largest ever carved, at 21.6 meters.",
    foto: "/images/tours/rano-raraku_full-day.png",
    fotoAlt: "Rano Raraku, on the Full Day Rapa Nui route",
  },
  {
    slug: "half-day-punta-oeste",
    nombre: "Half Day Punta Oeste",
    modalidad: "Private tour",
    duracion: "Half day",
    maxPersonas: 4,
    paradas: [
      "Ana Kai Tangata cave area and surroundings",
      "Viewpoint over the town of Hanga Roa",
      "Viewpoint of the Rano Kau volcano crater",
      "Orongo ceremonial village",
      "The perfectly cut walls of the Vinapu altar",
      "Vaihu ceremonial center and cove",
    ],
    parada: "Orongo",
    historia:
      "Ceremonial village on the rim of the Rano Kau volcano, the center of the birdman cult (tangata manu) between the 18th and 19th centuries. Each year, competitors climbed down the cliff and swam across the sea to the islet of Motu Nui to bring back the first manutara egg — a high-risk race that decided who held authority on the island for the following year.",
    foto: "/images/tours/orongo_punta-oeste.png",
    fotoAlt: "Orongo, on the Half Day Punta Oeste route",
  },
  {
    slug: "half-day-costa-sur",
    nombre: "Half Day Costa Sur",
    modalidad: "Private tour",
    duracion: "Half day",
    maxPersonas: 4,
    paradas: [
      "Ahu Akahanga ceremonial platform",
      "The moai quarry at Rano Raraku volcano",
      "Tongariki platform, with 15 moai",
      "Te Pito Kura, the navel of the world",
      "Papa Vaka petroglyph site",
      "Ahu Nau Nau platform, on Anakena beach",
    ],
    parada: "Ahu Tongariki",
    historia:
      "The largest ceremonial platform on Rapa Nui, with 15 moai lined up facing the sea. It was toppled during the island's internal wars and flattened by the 1960 tsunami; it wasn't restored until the 1990s, in a five-year project led by archaeologists Claudio Cristino and Patricia Vargas, with support from the Chilean government and the Japanese company Tadano.",
    foto: "/images/tours/ahu-tongariki_costa-sur.jpg",
    fotoAlt: "Ahu Tongariki, on the Half Day Costa Sur route",
  },
  {
    slug: "half-day-isla-centro",
    nombre: "Half Day Isla Centro",
    modalidad: "Private tour",
    duracion: "Half day",
    maxPersonas: 4,
    paradas: [
      "The perfectly cut walls of the Vinapu altar",
      "Vaihu ceremonial center and cove",
      "Ahu Huri a Urenga, with the four-fingered moai",
      "Puna Pau, the quarry for the moai's stone topknots (pukao)",
      "Ahu Akivi ceremonial center, with 7 moai",
      "Tahai ceremonial complex",
    ],
    parada: "Ahu Akivi",
    historia:
      "Seven identical moai, unique for facing the sea instead of a village. Their alignment is so precise that they face the setting sun of the spring equinox head-on. They were restored in 1960 by American archaeologist William Mulloy and Chilean archaeologist Gonzalo Figueroa.",
    foto: "/images/tours/ahu-akivi_isla-centro.png",
    fotoAlt: "Ahu Akivi, on the Half Day Isla Centro route",
  },
];

const toursGrupales: Tour[] = [
  {
    slug: "fullday-dream",
    nombre: "Fullday Dream",
    modalidad: "Group tour",
    maxPersonas: 14,
    descripcion:
      "You'll get to know a large part of the island through the historical narrative of the moai cult and visit replica villages. You'll enjoy Anakena beach, a landmark of great importance where the first Polynesians came ashore.",
    paradas: ["Vaihu", "Akahanga", "Rano Raraku", "Ahu Tongariki", "Te Pito Kura", "Ahu Nau Nau", "Anakena"],
    parada: "Ahu Nau Nau, Anakena",
    historia:
      "The white-sand beach where, according to Rapanui tradition, Hotu Matu'a, the island's first settler, came ashore. It's home to Ahu Nau Nau, with restored moai — one of the most photographed postcard views of Rapa Nui.",
    foto: "/images/tours/ahu-nau-nau_dream.png",
    fotoAlt: "Ahu Nau Nau, on the Fullday Dream group tour",
  },
  {
    slug: "fullday-explore",
    nombre: "Fullday Explore",
    modalidad: "Group tour",
    maxPersonas: 14,
    descripcion:
      "You'll see a different side of the island, exploring archaeological sites tied to everyday life, cultural development, and the ancient traditions of Rapa Nui. The Orongo ceremonial village, where the famous tangata manu (birdman) competition took place, the Rano Kau crater, and other sites of great historical and archaeological importance.",
    paradas: ["Rano Kau", "Orongo", "Vinapu", "Ahu Akivi", "Puna Pau", "Ahu Huri a Urenga", "Tahai"],
    parada: "Tahai",
    historia:
      "Ceremonial complex just a 200-meter walk from Hanga Roa, restored by archaeologist William Mulloy in 1974. It brings together three platforms aligned north to south and, thanks to its closeness to town, is one of the island's favorite spots to watch the sunset.",
    foto: "/images/tours/tahai_explore.jpg",
    fotoAlt: "Tahai, on the Fullday Explore group tour",
  },
];

const cultura = {
  eyebrow: "Culture",
  title: "Rapa Nui, told from within.",
  body: "Stories, books, and Rapanui music, through more than 30 years of work by Sofía Abarca, founder of Kuhane.",
};

const sofia = {
  eyebrow: "Founder of Kuhane",
  foto: "/images/sofia/sofia-abarca.jpg",
  fotoAlt: "Sofía Abarca, founder of Kuhane",
  title: "Sofía Abarca",
  subtitle: "Polymath of Rapa Nui memory and heritage",
  summary:
    "Musician, ethnomusicological researcher and collector, cultural manager, and writer from Easter Island, specializing in the cultural expressions of the Rapanui people — its ancestral music and chants, its craftsmanship and sculptural art, and its culinary heritage. She is recognized as the only contemporary collector of Rapa Nui's musical heritage: more than 450 recordings of oral tradition and ancient chant delivered to the National Library of Chile, and 64 albums released through her label Nuku te Mango Rec., the first of its kind on the island.",
  stats: [
    { value: "30+", label: "years of work" },
    { value: "450+", label: "heritage recordings preserved" },
    { value: "64", label: "albums released" },
  ],
  ctaLabel: "Discover her story",
  ctaHref: "/sofia-abarca",
};

const libros: Libro[] = [
  {
    titulo: "Ríu: El Canto Primal de Rapa Nui",
    anio: "2015 (LOM Ediciones) · 2026 (Rapa Nui Press)",
    descripcion:
      "An ethnomusicological album and companion book collecting the ancestral Ríu chants, the fruit of years of work alongside masters Papá Kiko Paté and María Elena Hotus.",
    fragmento: TODO_PLACEHOLDER,
    enlace: TODO_PLACEHOLDER,
    portada: "/images/libros/riu.jpg",
  },
  {
    titulo: "Kai-kai Rapanui: Ideograma de Hilos",
    anio: "2006",
    descripcion:
      "An object-book with CD collecting the hand-woven Kai-kai ideograms and their ancestral Pata'u-ta'u recitations, made together with master weaver Isabel Pakarati Tepano.",
    fragmento: TODO_PLACEHOLDER,
    enlace: TODO_PLACEHOLDER,
    portada: "/images/libros/kai-kai.jpg",
  },
  {
    titulo: "Manos del Alma: Arte Escultórico Rapanui",
    anio: "2015",
    descripcion:
      "A study of traditional Rapanui wood carving, through the work of master sculptor Tomás Tuki Tepano.",
    fragmento: TODO_PLACEHOLDER,
    enlace: TODO_PLACEHOLDER,
    portada: "/images/libros/manos-del-alma.jpg",
  },
];

// tipoCodigo stays the same language-independent value as the Spanish
// source ("habitacion" / "bungalow") — only the display text changes.
const habitaciones: Habitacion[] = [
  {
    tipo: "Room",
    tipoCodigo: "habitacion",
    nombre: "Mahatu",
    capacidad: "2 guests",
    camas: "1 double bed",
    bano: "Private, with bathtub",
    servicios: ["Hot water", "Fan", "Wifi", "Towels and linens included"],
    caracteristicas: "Large window facing the terrace and garden",
    // 4/10/2026: matches lib/site-content.ts — updated to Andre's new rate
    // table ("Web directo" column), flat rate per person/night. Replaces
    // the old two-tier price from the previous Booking-based calculation.
    precio: "From $80,000 CLP per person, per night (lower for more guests and longer stays)",
    precioPersonaCLP: 80000,
    fotos: ["/images/habitaciones/mahatu/mahatu_01.jpg", "/images/habitaciones/mahatu/mahatu_02.jpg"],
  },
  {
    tipo: "Room",
    tipoCodigo: "habitacion",
    nombre: "Vaiana",
    capacidad: "2 guests",
    camas: "1 double bed",
    bano: "Private, with shower",
    servicios: ["Hot water", "Fan", "Wifi", "Towels and linens included"],
    caracteristicas: "Large window facing the terrace and garden",
    // 4/10/2026: same rate as Mahatu — see that entry.
    precio: "From $80,000 CLP per person, per night (lower for more guests and longer stays)",
    precioPersonaCLP: 80000,
    fotos: ["/images/habitaciones/vaiana/vaiana_01.jpg", "/images/habitaciones/vaiana/vaiana_02.jpg"],
    sceneId: "qm4nM0jAXD",
  },
  {
    tipo: "Room",
    tipoCodigo: "habitacion",
    nombre: "Ohana",
    capacidad: "6 guests",
    camas: "1 double bed + 2 bunk beds (4 single mattresses)",
    bano: "Private, with a new, spacious, comfortable shower",
    servicios: ["Hot water", "Wifi", "Towels and linens included"],
    caracteristicas: "2 connected rooms · window facing the terrace and garden",
    // 4/10/2026: Andre's new rate table confirms $90,000 per person for 2,
    // 4, and 6 guests (same flat rate as the other rooms) — see
    // lib/site-content.ts. No 1-guest row, consistent with the real
    // minimum of 2.
    precio: "From $80,000 CLP per person, per night (lower for more guests and longer stays)",
    precioPersonaCLP: 80000,
    fotos: [
      "/images/habitaciones/ohana/ohana_02.jpg",
      "/images/habitaciones/ohana/ohana_01.jpg",
      "/images/habitaciones/ohana/ohana_03.jpg",
      "/images/habitaciones/ohana/ohana_04.jpg",
    ],
    sceneId: "U9tjKTiL_d",
  },
  {
    tipo: "Room",
    tipoCodigo: "habitacion",
    // 24/9/2026: sin tilde, igual que en site-content.ts — ver nota ahí.
    nombre: "Hare",
    capacidad: "3 guests",
    camas: "1 single bed + 1 double bed",
    bano: "Private, with bathtub",
    servicios: ["Fan", "Wifi", "Towels and linens included"],
    caracteristicas: "View of the garden and interior patio",
    // 4/10/2026: no longer blocked — Andre's new rate table brings a real
    // figure for Hare: $90,000 per person for 1, 2, and 3 guests (same
    // flat rate as the other rooms). See lib/site-content.ts.
    precio: "From $80,000 CLP per person, per night (lower for more guests and longer stays)",
    precioPersonaCLP: 80000,
    fotos: ["/images/habitaciones/hare/hare_04.jpg", "/images/habitaciones/hare/hare_05.jpg"],
    sceneId: "ybcsFeWhe",
  },
  {
    tipo: "Bungalow",
    tipoCodigo: "bungalow",
    nombre: "Calipso",
    capacidad: "3 guests",
    camas: "1 king bed + 1 single-and-a-half bed",
    bano: "Private, with bathtub",
    servicios: ["Hot water", "Air conditioning", "Wifi", "Towels and linens included"],
    // 10/26/2026: same change as site-content.ts (es) — "beachfront" isn't
    // accurate for the bungalows.
    caracteristicas: "Bungalow a few meters from the coastal platform, with terrace",
    // 4/10/2026: matches lib/site-content.ts (Calipso) — Andre's new rate
    // table, flat rate for 1, 2, and 3 guests.
    precio: "From $100,000 CLP per person, per night (lower for more guests and longer stays)",
    precioPersonaCLP: 100000,
    fotos: ["/images/habitaciones/calipso/calipso_01.jpg", "/images/habitaciones/calipso/calipso_02.jpg"],
    sceneId: "b1G_5z-z2lx",
  },
  {
    tipo: "Bungalow",
    tipoCodigo: "bungalow",
    nombre: "Uta",
    capacidad: "3 guests",
    camas: "1 king bed + 1 single-and-a-half bed",
    bano: "Private, with bathtub",
    servicios: ["Hot water", "Air conditioning", "Wifi", "Towels and linens included"],
    // 10/26/2026: same change as site-content.ts (es) — "beachfront" isn't
    // accurate for the bungalows.
    caracteristicas: "Bungalow a few meters from the coastal platform, with terrace",
    // 4/10/2026: same rate as Calipso — see that entry.
    precio: "From $100,000 CLP per person, per night (lower for more guests and longer stays)",
    precioPersonaCLP: 100000,
    fotos: ["/images/habitaciones/uta/uta_01.jpg", "/images/habitaciones/uta/uta_02.jpg"],
    sceneId: "XYNd2mLPYCT",
  },
  {
    tipo: "Bungalow",
    tipoCodigo: "bungalow",
    nombre: "Moana",
    capacidad: "4 guests",
    camas: "1 double bed + trundle bed (2 single-and-a-half mattresses)",
    bano: "Private, with bathtub",
    servicios: ["Hot water", "Air conditioning", "Wifi", "Towels and linens included"],
    // 10/26/2026: same change as site-content.ts (es) — "beachfront" isn't
    // accurate for the bungalows.
    caracteristicas: "Bungalow a few meters from the coastal platform, with terrace",
    // 4/10/2026: matches lib/site-content.ts (Moana) — Andre's new rate
    // table, flat rate for 1, 2, 3, and 4 guests.
    precio: "From $100,000 CLP per person, per night (lower for more guests and longer stays)",
    precioPersonaCLP: 100000,
    fotos: ["/images/habitaciones/moana/moana_02.jpg", "/images/habitaciones/moana/moana_01.jpg"],
    sceneId: "yZnH7bktDU",
  },
];

const habitacionesIntro = {
  title: "Every room, part of the experience.",
  // 10/26/2026: same change as above — "beachfront" isn't accurate.
  bodyPrefix: "4 rooms and 3 bungalows a few meters from the coastal platform — total capacity for",
  capacidadTotal: 23,
  bodySuffix: "guests.",
  // 24/9/2026: breakfast is "abundant and varied", not "continental" — see
  // matching note in site-content.ts (habitacionesIntro.incluye).
  incluye: "A hearty, varied breakfast and airport transfer both ways are included in your stay.",
};

const huespedes = {
  eyebrow: "Community",
  title: "Rapa Nui through our guests",
  cta: "Share your Rapa Nui",
  body: "Soon you'll be able to share your photos, videos, and stories right here.",
};

const galeria = {
  eyebrow: "Gallery",
  title: "The island, in pictures.",
  fotos: es.galeria.fotos,
  tourVirtualCta: "View 360° virtual tour",
};

// Kuhane's 360° virtual tour (Tourify platform) — see the matching note
// in site-content.ts (es). The embed link is the same real one Andre
// shared; only the surrounding text is translated here.
const tourVirtual = {
  eyebrow: "Virtual tour",
  title: "Explore Kuhane before you arrive.",
  body: "Take a 360° walk through the hostel — the rooms, the common areas, and the surroundings — from your phone or computer.",
  embedUrl: es.tourVirtual.embedUrl,
  tourBaseUrl: es.tourVirtual.tourBaseUrl,
  volver: "← Back to Kuhane",
};

// Reviews stay in their original Spanish — see the file header note.
const resenas: { eyebrow: string; title: string; testimonios: Resena[] } = {
  eyebrow: "What people say",
  title: "Voices of those who've been here.",
  testimonios: es.resenas.testimonios,
};

const kuhaneEspera = {
  title: "Kuhane awaits you.",
  body: "In the heart of Hanga Roa, with the garden, the sunset and the house always ready to welcome you.",
  videoSrc: es.kuhaneEspera.videoSrc,
  posterSrc: es.kuhaneEspera.posterSrc,
  posterAlt: "Moai and sunset over the ocean, Rapa Nui",
};

const cta = {
  title: "Come live your Rapa Nui.",
  body: "Write to us and we'll help you plan your stay at Kuhane — with airport transfer both ways included in your booking.",
  ctaPrimary: "BOOK NOW",
  foto: "/images/cta/reserva.jpg",
  fotoAlt: "Ahu Tongariki at sunset, Rapa Nui",
};

const reserva = {
  nukuOsUrl: es.reserva.nukuOsUrl,
  nukuOsAccountId: es.reserva.nukuOsAccountId,
  eyebrow: "Availability",
  helper:
    "Choose your dates and number of guests. It takes you to Kuhane's booking system, where your reservation is recorded and you get your confirmation email right away — payment is made directly at the hostel.",
  dates: "Dates",
  guests: "Guests",
  guestSingular: "guest",
  guestPlural: "guests",
  departure: "Departure",
  arrivalDeparture: "Arrival — Departure",
  checkAvailabilityAria: "Check availability",
  fewerGuestsAria: "Fewer guests",
  moreGuestsAria: "More guests",
  promoQuestion: "Promo code?",
  promoPlaceholder: "Promo code",
  promoChecking: "Checking…",
  promoValid: "Valid code — it will be applied when you confirm your booking.",
  promoInvalid: "That code isn't valid or has expired.",
  flightsCta: "Search flights to Easter Island",
  flightsHelper:
    "Suggested departure from Santiago — change the origin in the search if you're flying from another city.",
  paymentNote:
    "Payment is made at the hostel — we accept cash, and debit or credit cards (Chilean or international).",
  incluye: "Your booking includes a hearty, varied breakfast and airport transfer both ways.",
  // Cancellation policy — confirmed by Andre (10/14/2026): same terms as
  // the Spanish version in site-content.ts.
  cancelacionNote:
    "Your booking is confirmed with a 50% deposit of the total. If you cancel more than 30 days in advance, it's fully refunded. Between 30 and 8 days before, half of the deposit is refunded. With 7 days or less, or if you don't show up, the deposit is forfeited.",
  cancelacionLink: "See full cancellation policy",
  monthsShort: [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ],
};

const aeropuerto = {
  title: "Your arrival and departure, taken care of.",
  body: "The transfer from the airport to Kuhane, and back to the airport after check-out, is included in your booking — at no extra cost.",
  foto: "/images/experiencias/aeropuerto.jpg",
  fotoAlt: "Airport transfer — Kuhane",
};

const footer = {
  tagline: "Kuhane Etno-Hostal — Hanga Roa, Rapa Nui",
};

const whatsappWidget = {
  heading: "Message us on WhatsApp",
  subtext: "Leave us your number and we'll reach out, or message us directly right now.",
  phonePlaceholder: "Your number (optional)",
  continueBtn: "Continue to WhatsApp",
  sending: "One moment…",
  skipBtn: "Message directly",
  openAria: "Open WhatsApp",
  chatMessage: "Hi, I'd like to ask about availability at Kuhane.",
};

const ubicacion = {
  eyebrow: "How to get here",
  title: "Find us in Hanga Roa.",
  body: "Kuhane is steps from the center of Hanga Roa, near Ahu Tahai — and the airport transfer is already included in your booking.",
  directionsCta: "Directions (Google Maps)",
};

const ui = {
  consultarDisponibilidad: "Check availability",
  habitacionesGroupTitle: "Rooms",
  // 10/26/2026: same change as site-content.ts (es) — "beachfront" isn't
  // accurate for the bungalows.
  bungalowsGroupTitle: "Bungalows a few meters from the coastal platform",
  cerrar: "Close",
  fotoAnterior: "Previous photo",
  fotoSiguiente: "Next photo",
  abrirMenu: "Open menu",
  reservarNav: "Book now",
  elegirFechasError: "Choose arrival and departure dates to continue.",
  exploreLabel: "Explore",
  contactLabel: "Contact",
  sernaturCertLabel: "SERNATUR Certificate",
  cancellationLabel: "Cancellation policy",
  almaLabel: "Alma, in the Rapanui language",
  // 24/9/2026: footer credit, requested by Andre — links to
  // https://www.nukumarketing.com/ (URL confirmed by Andre, not invented).
  developedByLabel: "Developed by Nuku Marketing",
  librosLabel: "Books",
  llegadaLabel: "Arrival",
  anterior: "Previous",
  siguiente: "Next",
  reviewsCountSuffix: "reviews",
  disponibleProximamente: "Coming soon",
  activarSonido: "Turn on sound",
  silenciar: "Mute",
  // 4/10/2026: currency converter to USD — see matching note in es.ts.
  aproxUsdPrefix: "≈ US$",
  aproxUsdSuffix: "approx. · today's reference exchange rate",
};

export const en = {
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
