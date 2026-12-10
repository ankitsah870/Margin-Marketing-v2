/** Photography from Unsplash (free to use). Credits are listed in the footer. */
const unsplash = (id: string) => `https://images.unsplash.com/${id}`;

export type Photo = { src: string; alt: string; credit: string };

export const photos = {
  hero: {
    src: unsplash("photo-1771054244002-4445dc1da2eb"),
    alt: "A woman smiling while she works on her laptop",
    credit: "Rodrigo Rodrigues",
  },
  reviewer: {
    src: unsplash("photo-1571826867433-29518cc0b091"),
    alt: "A man smiling at his laptop in an open office",
    credit: "Jud Mackrill",
  },
  agencies: {
    src: unsplash("photo-1603195827187-459ab02554a0"),
    alt: "Three people reviewing work together on a laptop",
    credit: "Cherrydeck",
  },
  freelancers: {
    src: unsplash("photo-1581668181500-08c6a6e006f7"),
    alt: "A woman working on a laptop in her home office",
    credit: "Jan Baborák",
  },
  "design-teams": {
    src: unsplash("photo-1600697395780-1cf7ab1fef5b"),
    alt: "A designer holding up printed layouts to compare options",
    credit: "Kumpan Electric",
  },
  "product-teams": {
    src: unsplash("photo-1759884247160-27b8465544b6"),
    alt: "Two people planning with sticky notes on a whiteboard",
    credit: "Compagnons",
  },
} satisfies Record<string, Photo>;

export const photoCredits = Array.from(new Set(Object.values(photos).map((p) => p.credit)));
