/**
 * SAMPLE CONTENT — project names, places, figures, descriptions and photographs
 * are placeholders. Replace them with real work before publishing.
 * Images live in /public/projects.
 */
export type Category = "residential" | "commercial";

export type Plate = { src: string; w: number; h: number; caption: string };

export type Project = {
  slug: string;
  title: string;
  category: Category;
  type: string;
  location: string;
  year: string;
  area: string;
  duration: string;
  scope: string[];
  summary: string;
  brief: string;
  approach: string[];
  outcome: string;
  materials: { name: string; color: string; use: string }[];
  plates: Plate[];
};

const img = (n: string, w: number, h: number, caption: string): Plate => ({
  src: `/projects/p${n}.jpg`,
  w,
  h,
  caption,
});

export const projects: Project[] = [
  {
    slug: "the-arched-house",
    title: "The Arched House",
    category: "residential",
    type: "Family Villa",
    location: "Jaipur",
    year: "2026",
    area: "4,800 sq ft",
    duration: "11 months",
    scope: ["Space planning", "Custom joinery", "Lighting", "Styling"],
    summary: "Tall arches, limewashed walls and timber beams set a calm rhythm for three generations under one roof.",
    brief: "The family wanted a home generous enough for celebrations and quiet enough for an ordinary Tuesday. The existing shell had height and light, but no centre.",
    approach: [
      "We made the hearth the anchor and arranged seating in two conversational clusters, so the room works for four people or fourteen.",
      "Arched openings were kept and framed in slim dark metal. Everything around them was softened with limewash, linen and pale oak.",
      "The kitchen moves to a deeper olive-grey, giving the working heart of the house its own character.",
    ],
    outcome: "A house that reads as one continuous composition, with rooms that each hold their own mood.",
    materials: [
      { name: "Limewash", color: "#ece5d8", use: "Walls" },
      { name: "Aged oak", color: "#8a6a47", use: "Beams, floor" },
      { name: "Blackened steel", color: "#24252a", use: "Arches, lights" },
      { name: "Olive lacquer", color: "#575a50", use: "Kitchen" },
    ],
    plates: [
      img("30", 1600, 2133, "The great room, framed by twin arches"),
      img("32", 1600, 2133, "Olive-grey kitchen with open oak shelving"),
      img("43", 1600, 1600, "Primary suite against a charcoal wall"),
      img("44", 1600, 900, "Dining room with emerald seating"),
      img("45", 1600, 2844, "Entry console and round mirror"),
      img("25", 1600, 1067, "Bath with glass enclosure and stone counter"),
    ],
  },
  {
    slug: "verdant-apartment",
    title: "Verdant Apartment",
    category: "residential",
    type: "City Apartment",
    location: "Bengaluru",
    year: "2026",
    area: "1,650 sq ft",
    duration: "5 months",
    scope: ["Interior design", "Furniture selection", "Planting plan"],
    summary: "A compact apartment opened up with sage tones, layered planting and furniture that earns its footprint.",
    brief: "Two working professionals needed a home office, room for friends and far more greenery than the floor plate seemed to allow.",
    approach: [
      "A single soft palette runs through the apartment so that the eye does not stop at thresholds.",
      "The study takes a deep green wall, marking a change of pace without building a partition.",
      "Plants are planned as part of the architecture, with shelves, hooks and floor positions drawn from the start.",
    ],
    outcome: "The apartment feels larger than it measures and shifts easily from work to evening.",
    materials: [
      { name: "Sage", color: "#b9c4b4", use: "Living walls" },
      { name: "Forest", color: "#3f5e45", use: "Study" },
      { name: "Honey wood", color: "#a9743f", use: "Floor, tables" },
      { name: "Oat linen", color: "#ddd3c2", use: "Upholstery" },
    ],
    plates: [
      img("24", 1600, 2400, "Living corner in dove grey and sage"),
      img("41", 1600, 1600, "Bedroom with a gallery of prints and trailing green"),
      img("33", 1600, 1200, "The study, wrapped in forest green"),
      img("06", 1600, 1067, "Reading nook among the plants"),
      img("13", 1600, 2399, "Powder room in white with living accents"),
      img("26", 1600, 1412, "A single ochre chair as punctuation"),
    ],
  },
  {
    slug: "courtyard-residence",
    title: "Courtyard Residence",
    category: "residential",
    type: "Independent House",
    location: "Pune",
    year: "2025",
    area: "5,200 sq ft",
    duration: "14 months",
    scope: ["Architecture coordination", "Interiors", "Outdoor living"],
    summary: "Glass, timber and water arranged so that every main room borrows from the garden.",
    brief: "The clients asked for a house that would not turn its back on the site, with its mature tree and long evenings outdoors.",
    approach: [
      "Living, dining and kitchen open in one line towards the courtyard through full-height glazing.",
      "A timber feature wall and open-tread stair bring warmth to the crisp architecture.",
      "Outdoor furniture follows the same proportions as indoor pieces, so the terrace reads as another room.",
    ],
    outcome: "Indoors and outdoors work as one plan, and the house changes character with the light.",
    materials: [
      { name: "Teak cladding", color: "#8b5a36", use: "Feature walls" },
      { name: "Graphite frame", color: "#2b2e33", use: "Glazing" },
      { name: "Grey terrazzo", color: "#b5b2ab", use: "Hearth" },
      { name: "Pool blue", color: "#4f8a96", use: "Water" },
    ],
    plates: [
      img("36", 1600, 1067, "The house at dusk"),
      img("37", 1600, 1088, "Open living with a timber-lined wall"),
      img("34", 1600, 1067, "Double-height lounge and open stair"),
      img("35", 1600, 1067, "Stair and glazing facing the pool"),
      img("39", 1600, 1067, "Poolside elevation"),
    ],
  },
  {
    slug: "ochre-penthouse",
    title: "Ochre Penthouse",
    category: "residential",
    type: "Penthouse",
    location: "Mumbai",
    year: "2025",
    area: "3,100 sq ft",
    duration: "8 months",
    scope: ["Full interiors", "Art curation", "Custom furniture"],
    summary: "Clay walls, cognac leather and brass arcs for a home made to be lived in after sunset.",
    brief: "An art-collecting client wanted warmth and depth, not another white box above the city.",
    approach: [
      "A clay-toned envelope lets pale upholstery and framed work stand forward.",
      "Lighting is layered low, with arc lamps, table lamps and concealed coves in place of ceiling glare.",
      "Orange and navy appear in measured doses in the bedroom, tying back to the collection.",
    ],
    outcome: "An intimate interior with a strong point of view, built around the client's own objects.",
    materials: [
      { name: "Clay plaster", color: "#8d7a62", use: "Walls" },
      { name: "Cognac leather", color: "#9a5a32", use: "Seating" },
      { name: "Brushed brass", color: "#b8975a", use: "Lighting" },
      { name: "Ink navy", color: "#232c48", use: "Bedroom" },
    ],
    plates: [
      img("46", 1600, 844, "Lounge beneath a clerestory band"),
      img("31", 1600, 1200, "Framed collection above leather seating"),
      img("12", 1600, 1083, "Bedroom in navy and burnt orange"),
      img("42", 1600, 900, "Family room with collected wall pieces"),
      img("17", 1600, 959, "Kitchen with veined stone island"),
      img("20", 1600, 1067, "Sitting area overlooking the city"),
    ],
  },
  {
    slug: "the-quiet-flat",
    title: "The Quiet Flat",
    category: "residential",
    type: "Apartment Renovation",
    location: "Delhi",
    year: "2024",
    area: "1,200 sq ft",
    duration: "4 months",
    scope: ["Renovation", "Storage design", "Styling"],
    summary: "An ivory and cane renovation that trades clutter for light, texture and well-hidden storage.",
    brief: "A first home on a careful budget, where every change had to do more than one job.",
    approach: [
      "Storage was pulled into full-width low units to free the walls above.",
      "Cane, boucle and pampas add texture while the colour stays quiet.",
      "Existing floors were restored rather than replaced.",
    ],
    outcome: "A serene flat with generous storage and a budget spent where it is felt daily.",
    materials: [
      { name: "Ivory paint", color: "#f1ebdf", use: "Walls" },
      { name: "Cane", color: "#c4a272", use: "Accents" },
      { name: "Boucle", color: "#e6dfd2", use: "Chairs" },
      { name: "Herringbone oak", color: "#a87c4f", use: "Floor" },
    ],
    plates: [
      img("47", 1600, 1172, "Living room with woven mirrors"),
      img("40", 1600, 1600, "Pendants in rattan over a layered lounge"),
      img("02", 1600, 1068, "Restored herringbone floor and low storage"),
      img("28", 1600, 1067, "Bedroom in soft white"),
      img("10", 1600, 1067, "Open kitchen and dining"),
      img("29", 1600, 1067, "Family lounge in layered greys"),
    ],
  },
  {
    slug: "atelier-workspace",
    title: "Atelier Workspace",
    category: "commercial",
    type: "Creative Office",
    location: "Gurugram",
    year: "2026",
    area: "7,500 sq ft",
    duration: "7 months",
    scope: ["Workplace strategy", "Acoustics", "Furniture", "Lighting"],
    summary: "A studio office of glass rooms, green seating and ring lights, designed for focus and exchange.",
    brief: "A growing design-led company needed meeting space and quiet corners without losing its open, collaborative habit.",
    approach: [
      "Glazed rooms sit along the core so that daylight reaches the middle of the floor.",
      "Lounge clusters double as informal meeting points between teams.",
      "Acoustic ceilings and soft seating temper the hard surfaces.",
    ],
    outcome: "A workplace with a clear map: loud at the centre, quiet at the edges.",
    materials: [
      { name: "Blond ash", color: "#cfa97a", use: "Floor, screens" },
      { name: "Deep teal", color: "#1f4d46", use: "Seating" },
      { name: "Fluted glass", color: "#b8c8c6", use: "Partitions" },
      { name: "Charcoal", color: "#34373c", use: "Corridors" },
    ],
    plates: [
      img("38", 1600, 1067, "Collaboration floor with ring lighting"),
      img("11", 1600, 1067, "Reception lounge and timber screens"),
      img("05", 1600, 1068, "Boardroom within a glazed bay"),
      img("04", 1600, 1068, "The charcoal gallery corridor"),
      img("03", 1600, 1067, "Window bar for solo work"),
    ],
  },
  {
    slug: "ember-and-oak",
    title: "Ember & Oak",
    category: "commercial",
    type: "Restaurant & Café",
    location: "Mumbai",
    year: "2025",
    area: "3,400 sq ft",
    duration: "6 months",
    scope: ["Concept", "Hospitality interiors", "Bar design"],
    summary: "Dark timber, brass screens and pendant light for a dining room that moves from coffee to dinner.",
    brief: "The owners wanted one space with two personalities: bright and easy by day, enveloping at night.",
    approach: [
      "Brass lattice screens break the room into intimate zones without closing it.",
      "Tables vary in size and height to keep the floor lively and flexible.",
      "Lighting scenes shift the mood through the day.",
    ],
    outcome: "A layered room that holds its atmosphere whether half full or packed.",
    materials: [
      { name: "Ebonised oak", color: "#1d1a17", use: "Floor, bar" },
      { name: "Antique brass", color: "#9c7a3c", use: "Screens" },
      { name: "Natural beech", color: "#c29a68", use: "Chairs" },
      { name: "Midnight velvet", color: "#1f2a3d", use: "Banquettes" },
    ],
    plates: [
      img("08", 1600, 1067, "Evening dining behind brass screens"),
      img("15", 1600, 1200, "Daytime café with mezzanine stair"),
      img("14", 1600, 1097, "The counter and coffee wall"),
      img("09", 1600, 1067, "Communal tables by the bar"),
    ],
  },
  {
    slug: "maison-suites",
    title: "Maison Suites",
    category: "commercial",
    type: "Boutique Hotel",
    location: "Goa",
    year: "2025",
    area: "12,000 sq ft",
    duration: "16 months",
    scope: ["Guest rooms", "Public areas", "Landscape styling"],
    summary: "Boutique rooms with drapery, carved timber and poolside calm, each a little different from the next.",
    brief: "The hotelier wanted guests to feel they were staying in a collected house rather than a chain.",
    approach: [
      "A shared kit of materials ties the property together, while each room category has its own accent.",
      "Bathrooms and storage are standardised behind the scenes to keep upkeep simple.",
      "The pool deck extends the timber language of the interiors.",
    ],
    outcome: "A small hotel with a recognisable identity and rooms guests can tell apart.",
    materials: [
      { name: "Rosewood", color: "#5d2f22", use: "Furniture" },
      { name: "Sage drapery", color: "#66735f", use: "Curtains" },
      { name: "Terracotta", color: "#a8412f", use: "Accents" },
      { name: "Sandstone", color: "#cdb795", use: "Deck" },
    ],
    plates: [
      img("27", 1600, 1200, "Signature suite with tufted seating"),
      img("21", 1600, 1067, "Pool deck at golden hour"),
      img("23", 1600, 1067, "Garden room opening to the balcony"),
      img("07", 1600, 1067, "Classic room with upholstered headboard"),
    ],
  },
  {
    slug: "thread-boutique",
    title: "Thread Boutique",
    category: "commercial",
    type: "Retail Store",
    location: "Kolkata",
    year: "2024",
    area: "900 sq ft",
    duration: "3 months",
    scope: ["Retail planning", "Display systems", "Signage"],
    summary: "A modular retail fit-out where the shelving is as considered as the collection on it.",
    brief: "A small fashion label needed to show more without feeling crowded, and to restyle the floor each season.",
    approach: [
      "A pipe-and-timber system allows rails and shelves to move without tools.",
      "Pendants are aligned over display tables to guide the eye from the door.",
      "A compact lounge corner gives companions somewhere to wait.",
    ],
    outcome: "A flexible shop floor that the team can rearrange in an afternoon.",
    materials: [
      { name: "Blackened pipe", color: "#222326", use: "Rails" },
      { name: "Raw pine", color: "#b98d5c", use: "Shelves" },
      { name: "Mustard", color: "#d9a21b", use: "Lounge" },
      { name: "Chalk", color: "#e9e6df", use: "Walls" },
    ],
    plates: [
      img("01", 1600, 1068, "Main display wall and table"),
      img("22", 1600, 1067, "Modular rails and shelving"),
      img("26", 1600, 1412, "The waiting corner"),
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
