// ---------------------------------------------------------------------------
// PRINTS — the single source of truth for the shop.
//
// To change what's for sale: edit this array. To add/remove a print, add or
// remove an entry (the grid and detail pages update automatically).
//
// `image` is a path inside /public — drop your photo in public/images and
// point to it here (e.g. "/images/first-light.jpg").
// ---------------------------------------------------------------------------

export type PrintSize = {
  /** e.g. "8 × 10 in" */
  label: string;
  /** e.g. "$40.00" */
  price: string;
};

export type Print = {
  slug: string;
  title: string;
  /** Shown on the card, e.g. "from $40.00" */
  priceFrom: string;
  image: string;
  alt: string;
  description: string;
  sizes: PrintSize[];
};

// Reusable default size ladder. Override per-print if a photo differs.
const defaultSizes: PrintSize[] = [
  { label: "8 × 10 in", price: "$40.00" },
  { label: "11 × 14 in", price: "$65.00" },
  { label: "16 × 20 in", price: "$120.00" },
  { label: "24 × 36 in", price: "$240.00" },
];

export const prints: Print[] = [
  {
    slug: "first-light",
    title: "First Light",
    priceFrom: "from $40.00",
    image: "/images/first-light.svg",
    alt: "Empty lineup glowing under a soft dawn sky",
    description:
      "The ocean before anyone arrives — a quiet lineup catching the first warmth of the day. Printed on archival matte paper for a soft, painterly finish.",
    sizes: defaultSizes,
  },
  {
    slug: "glass-lines",
    title: "Glass Lines",
    priceFrom: "from $40.00",
    image: "/images/glass-lines.svg",
    alt: "Clean glassy swell lines rolling toward shore",
    description:
      "Windless morning, clean corduroy swell stacking to the horizon. A minimal study of texture and light on still water.",
    sizes: defaultSizes,
  },
  {
    slug: "offshore",
    title: "Offshore",
    priceFrom: "from $40.00",
    image: "/images/offshore.svg",
    alt: "Spray feathering off the back of a breaking wave",
    description:
      "Spray lifting off the lip as the wind holds it open. Shot at the headland on a cold, clean offshore morning.",
    sizes: defaultSizes,
  },
  {
    slug: "headland",
    title: "Headland",
    priceFrom: "from $40.00",
    image: "/images/headland.svg",
    alt: "Rugged coastal headland meeting the sea",
    description:
      "Where the land runs out. A wide, muted landscape of cliff, fog and water — built to anchor a quiet room.",
    sizes: defaultSizes,
  },
  {
    slug: "low-tide",
    title: "Low Tide",
    priceFrom: "from $40.00",
    image: "/images/low-tide.svg",
    alt: "Wet sand flats reflecting an overcast sky at low tide",
    description:
      "Mirror-flat sand at the bottom of the tide, sky doubled in the wet. Negative space and a long, calm horizon.",
    sizes: defaultSizes,
  },
  {
    slug: "last-set",
    title: "Last Set",
    priceFrom: "from $40.00",
    image: "/images/last-set.svg",
    alt: "Final wave of the day silhouetted against dusk",
    description:
      "The last wave before dark, lit from behind. A warm, fading frame to close out the collection.",
    sizes: defaultSizes,
  },
];

export function getAllPrints(): Print[] {
  return prints;
}

export function getPrintBySlug(slug: string): Print | undefined {
  return prints.find((print) => print.slug === slug);
}
