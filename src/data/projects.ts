export type ProjectCategory = "Experience" | "Identity" | "Spatial" | "Film";

export interface Project {
  slug: string;
  number: string;
  title: string;
  client: string;
  sector: string;
  year: string;
  category: ProjectCategory;
  tagline: string;
  summary: string;
  intro: string;
  challenge: string;
  approach: string;
  outcome: string;
  cover: string;
  coverAlt: string;
  coverPosition?: string;
  secondary: string;
  secondaryAlt: string;
  detail: string;
  detailAlt: string;
  accent: string;
  accentInk: string;
  services: string[];
  credits: { role: string; name: string }[];
  stats: { value: string; label: string }[];
  quote: { text: string; author: string; role: string };
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "iris",
    number: "01",
    title: "Iris",
    client: "Maison Iris",
    sector: "Scent / Beauty",
    year: "2026",
    category: "Experience",
    tagline: "The scent before the word.",
    summary:
      "An immaterial flagship for a new kind of fragrance house, where scent is translated into colour, movement and light.",
    intro:
      "Maison Iris asked us to launch a fragrance you cannot smell through a screen. So we didn't try. Instead, we built a synesthetic world that lets you feel the perfume before you meet it.",
    challenge:
      "Fragrance is deeply personal and almost impossible to digitise. Traditional ecommerce flattens it into product shots and notes. The challenge was to create anticipation without representation — and to give a young maison a language that felt as nuanced as its first scent.",
    approach:
      "We worked with the perfumer to translate each note into a visual behaviour: bergamot became an electric flash, orris an iris-coloured veil, ambrette a slow metallic warmth. The result is a generative identity that responds to cursor movement, scroll velocity and time of day.",
    outcome:
      "The launch sold through its first allocation in 72 hours and introduced a new model for digital scent storytelling. The generative system now grows with every fragrance in the collection.",
    cover: "/assets/images/project-iris.jpg",
    coverAlt: "Violet and lilac abstract wave forms with a soft metallic sheen",
    secondary: "/assets/images/project-texture.jpg",
    secondaryAlt: "Deep blue rippling texture with fine luminous lines",
    detail: "/assets/images/project-chroma.jpg",
    detailAlt: "Soft colour field gradients in orange, lilac and electric blue",
    accent: "#b8a4ff",
    accentInk: "#0c0914",
    services: ["Creative Direction", "Digital Design", "WebGL", "Motion System", "Sound"],
    credits: [
      { role: "Creative Direction", name: "Noema Studio" },
      { role: "Perfumer", name: "Élise Marchand" },
      { role: "Generative Art", name: "Noema Lab" },
      { role: "Sound", name: "Slowform" },
    ],
    stats: [
      { value: "72h", label: "First allocation sold out" },
      { value: "4.2m", label: "Immersive sessions" },
      { value: "3", label: "International design awards" },
    ],
    quote: {
      text: "They gave the fragrance a body made of light. People understood it before they ever opened the bottle.",
      author: "Camille Duret",
      role: "Founder, Maison Iris",
    },
    featured: true,
  },
  {
    slug: "monolith",
    number: "02",
    title: "Monolith",
    client: "Forma Group",
    sector: "Architecture / Urbanism",
    year: "2025",
    category: "Spatial",
    tagline: "Architecture for the senses.",
    summary:
      "A living digital archive for a radical architecture practice, built around scale, shadow and the poetry of raw material.",
    intro:
      "Some buildings are best understood before they exist. Monolith is a digital twin of Forma's practice: a place to walk through ideas that are still being poured, welded and imagined.",
    challenge:
      "Forma's work is spatial, tactile and often unbuilt. A conventional portfolio — grids, flat renders, polite case studies — would have stripped the work of its physical force. We needed a digital experience with gravity.",
    approach:
      "We built a cinematic archive that treats the browser as a room. Projects emerge from darkness, material studies respond to movement, and a bespoke type system echoes the geometry of the practice. Every transition is paced like a walk through a building.",
    outcome:
      "Monolith became Forma's primary new-business tool and a permanent public archive. It has since been used as a teaching reference for spatial design in three universities.",
    cover: "/assets/images/project-monolith.jpg",
    coverAlt: "Looking up at a cluster of geometric glass skyscrapers",
    secondary: "/assets/images/studio-architecture.jpg",
    secondaryAlt: "Angular white contemporary architecture against a pale sky",
    detail: "/assets/images/story-castle.jpg",
    detailAlt: "A historic stone castle emerging from mist above still water",
    accent: "#d8d4ca",
    accentInk: "#10100f",
    services: ["Brand Strategy", "Digital Design", "3D Direction", "Development", "Type Design"],
    credits: [
      { role: "Creative Direction", name: "Noema Studio" },
      { role: "Architecture", name: "Forma Group" },
      { role: "3D Direction", name: "Atelier Nord" },
      { role: "Type Design", name: "Grave Type" },
    ],
    stats: [
      { value: "240", label: "Archived projects" },
      { value: "31%", label: "Increase in qualified enquiries" },
      { value: "1", label: "Permanent digital home" },
    ],
    quote: {
      text: "They understood that architecture is not a picture. It is a sequence of feelings.",
      author: "Jonas Reiter",
      role: "Partner, Forma Group",
    },
    featured: true,
  },
  {
    slug: "orbit",
    number: "03",
    title: "Orbit",
    client: "Orbit Foundation",
    sector: "Science / Climate",
    year: "2025",
    category: "Experience",
    tagline: "Earth, from a new angle.",
    summary:
      "A poetic data experience that asks us to reconsider our home — one atmospheric layer at a time.",
    intro:
      "Orbit is a public window above the Earth. Commissioned by a climate research foundation, it transforms open satellite data into a slow, moving portrait of a planet under pressure.",
    challenge:
      "Climate data is abundant, urgent and frequently invisible. The foundation wanted to reach people beyond the already-concerned without simplifying the science or resorting to another wall of alarming numbers.",
    approach:
      "We designed the experience around the perspective of an astronaut: awe first, understanding second. Real atmospheric readings are visualised as breathing layers of colour and particulate. Scrolling becomes a form of descent, moving from orbit to street level.",
    outcome:
      "Orbit reached 1.6 million people in its first month and is now used in classrooms across twelve countries. A physical installation version opened at the foundation's Berlin headquarters in 2026.",
    cover: "/assets/images/project-orbit.jpg",
    coverAlt: "An astronaut floating above clouds under a dense field of stars",
    secondary: "/assets/images/project-iris.jpg",
    secondaryAlt: "Soft violet and blue forms that suggest a planetary atmosphere",
    detail: "/assets/images/project-nocturne.jpg",
    detailAlt: "A city street at night bathed in electric blue and magenta light",
    accent: "#ffb176",
    accentInk: "#140d08",
    services: ["Concept", "Data Narrative", "3D Visualisation", "Interactive Design", "Sound"],
    credits: [
      { role: "Creative Direction", name: "Noema Studio" },
      { role: "Science", name: "Dr. Anya Weiss" },
      { role: "Data Visualisation", name: "Field Office" },
      { role: "Sound", name: "Low Atlas" },
    ],
    stats: [
      { value: "1.6m", label: "People reached in month one" },
      { value: "12", label: "Countries using the education edition" },
      { value: "2", label: "Major international awards" },
    ],
    quote: {
      text: "For once, the data did not shout. It made us look up.",
      author: "Mara Lind",
      role: "Director, Orbit Foundation",
    },
    featured: true,
  },
  {
    slug: "nocturne",
    number: "04",
    title: "Nocturne",
    client: "Nocturne Radio",
    sector: "Music / Culture",
    year: "2024",
    category: "Identity",
    tagline: "After-dark frequencies.",
    summary:
      "A midnight identity and listening platform for the music that happens when the city goes quiet.",
    intro:
      "Nocturne is an independent radio station for the hours between midnight and six. We created an identity that lives in that liminal space — analogue warmth, electric edges, and a little beautiful instability.",
    challenge:
      "The station already had a devoted underground audience but looked like everyone else. It needed a visual language that could hold 24-hour broadcasts, thousands of hours of archive, and a growing live events programme without losing its intimacy.",
    approach:
      "We designed around the idea of a signal drifting in and out. The identity is a toolkit of generative waveforms, degraded type and a near-black palette lifted by sodium orange. Every show becomes a unique composition generated from its audio signature.",
    outcome:
      "Listenership grew by 46% in six months, and Nocturne's visual system now stretches across posters, screens and a touring club installation without repeating itself.",
    cover: "/assets/images/project-nocturne.jpg",
    coverAlt: "An empty city street at night illuminated by cyan and magenta light",
    secondary: "/assets/images/project-texture.jpg",
    secondaryAlt: "A deep blue abstract texture formed from fine interlaced waves",
    detail: "/assets/images/project-chroma.jpg",
    detailAlt: "Fluid, saturated colour forms that evoke sound and movement",
    accent: "#ff5b35",
    accentInk: "#120a07",
    services: ["Brand Identity", "Art Direction", "Digital Design", "Generative System", "Film"],
    credits: [
      { role: "Creative Direction", name: "Noema Studio" },
      { role: "Type Design", name: "New Glyph" },
      { role: "Motion", name: "Noema Studio" },
      { role: "Photography", name: "Rue Kato" },
    ],
    stats: [
      { value: "46%", label: "Growth in listenership" },
      { value: "24/7", label: "Generative identity" },
      { value: "9", label: "Cities on the live tour" },
    ],
    quote: {
      text: "It feels like the station finally looks the way it sounds at 3am.",
      author: "Dex Marlowe",
      role: "Programme Director, Nocturne",
    },
    featured: true,
  },
  {
    slug: "second-nature",
    number: "05",
    title: "Second Nature",
    client: "The Climate Archive",
    sector: "Art / Research",
    year: "2024",
    category: "Film",
    tagline: "When data becomes pigment.",
    summary:
      "A generative film and digital archive turning five decades of environmental records into living colour.",
    intro:
      "Second Nature is an attempt to make climate history visible as something other than a line on a graph. Commissioned by an independent research archive, the project treats data as raw pigment.",
    challenge:
      "The archive held one of the world's most complete records of environmental change, but it was only accessible to researchers. The material needed to reach artists, students and the public without losing its nuance or becoming decorative.",
    approach:
      "We mapped decades of temperature, rainfall and species data to fluid dynamics. The result is a continuously evolving film, a browsable archive and a set of projection works. No two viewings are the same, but every image remains traceable to a real record.",
    outcome:
      "The film premiered at three international festivals and the archive now receives more public visits than academic ones. Selected frames have been acquired by a major contemporary art collection.",
    cover: "/assets/images/project-second-nature.jpg",
    coverAlt: "Vivid red and cyan ink blooming through water",
    secondary: "/assets/images/project-chroma.jpg",
    secondaryAlt: "Layered gradients of orange, lilac and blue",
    detail: "/assets/images/project-iris.jpg",
    detailAlt: "A soft violet wave of colour with a warm glow",
    accent: "#ff4925",
    accentInk: "#130704",
    services: ["Concept", "Data Translation", "Generative Film", "Archive Design", "Spatial"],
    credits: [
      { role: "Creative Direction", name: "Noema Studio" },
      { role: "Research", name: "Climate Archive Lab" },
      { role: "Generative Systems", name: "Noema Lab" },
      { role: "Sound", name: "Held Sound" },
    ],
    stats: [
      { value: "50", label: "Years of data translated" },
      { value: "1.2m", label: "Archive visits" },
      { value: "3", label: "International premieres" },
    ],
    quote: {
      text: "They found the human pulse inside the dataset.",
      author: "Ruth Okafor",
      role: "Curator, The Climate Archive",
    },
    featured: false,
  },
  {
    slug: "chroma",
    number: "06",
    title: "Chroma",
    client: "Chroma Festival",
    sector: "Arts / Events",
    year: "2023",
    category: "Identity",
    tagline: "A festival without a single colour.",
    summary:
      "A mutable identity for a festival exploring the space between sound and colour, designed to be played rather than read.",
    intro:
      "Chroma is a festival for audiovisual art. Its first edition needed an identity that could behave less like a logo and more like an instrument.",
    challenge:
      "Every cultural festival arrives with a poster grid and a bookmark-ready website. Chroma wanted to feel like an experience before you booked a ticket, while still communicating a dense programme of installations and performances.",
    approach:
      "We created a colour engine driven by the festival's lineup. Each artist contributes a frequency, each frequency becomes a colour, and every piece of communication is a unique composition. A simple digital toy lets visitors generate their own Chroma.",
    outcome:
      "The campaign generated more than 18,000 unique artworks by the public, sold out the first edition, and gave the festival a recognised identity with almost no static assets.",
    cover: "/assets/images/project-chroma.jpg",
    coverAlt: "Smooth digital wave forms in vivid blue, orange, violet and pink",
    secondary: "/assets/images/project-nocturne.jpg",
    secondaryAlt: "Neon-lit city street at midnight",
    detail: "/assets/images/project-second-nature.jpg",
    detailAlt: "Colourful ink dispersing in clear water",
    accent: "#ffa9ee",
    accentInk: "#140813",
    services: ["Identity Strategy", "Generative Identity", "Digital Experience", "Campaign", "Motion"],
    credits: [
      { role: "Creative Direction", name: "Noema Studio" },
      { role: "Generative Design", name: "Noema Lab" },
      { role: "Development", name: "Noema Studio" },
      { role: "Campaign Photography", name: "Ivo Lenz" },
    ],
    stats: [
      { value: "18k", label: "Public artworks generated" },
      { value: "100%", label: "First edition sold out" },
      { value: "0", label: "Static campaign assets" },
    ],
    quote: {
      text: "The identity did not announce the festival. It invited people inside it.",
      author: "Lena Voss",
      role: "Creative Director, Chroma",
    },
    featured: false,
  },
];

export const categories: ("All" | ProjectCategory)[] = ["All", "Experience", "Identity", "Spatial", "Film"];

export const getProject = (slug?: string) => projects.find((project) => project.slug === slug);

export const getNextProject = (slug: string) => {
  const current = projects.findIndex((project) => project.slug === slug);
  return projects[(current + 1) % projects.length];
};
