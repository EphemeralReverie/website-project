export type Project = {
  slug: string;
  title: string;
  description: string;
  thumbnail: string;
  /** Bunny.net Stream library ID */
  libraryId: string;
  /** Bunny.net Stream video GUID */
  videoId: string;
  /**
   * This film's Stripe Payment Link (customer chooses the price). In Stripe, set
   * its after-payment redirect to https://<site>/projects/<slug>?unlocked=true so
   * that people who pay land back on this film, unlocked.
   */
  stripeLink: string;
};

/**
 * Add new short films here — the gallery (/projects) and the watch page
 * (/projects/[slug]) are both generated from this list. Newest first.
 */
export const projects: Project[] = [
  {
    slug: "never-disturb-nosferatu",
    title: "Never Disturb Nosferatu | Uncensored",
    description:
      "There is an ancient castle where the organ plays at night, and a vampire who does not like to be interrupted. In tonight's tale, a lone hunter learns this the hard way. Never disturb Nosferatu. Independent horror short film. Contains graphic violence. Duration: 1 min, 22 sec.",
    thumbnail:
      "https://vz-8b01c340-1ec.b-cdn.net/adda2dfb-b426-4c47-8d39-dbfee7dedd8b/thumbnail_1a7b156b.jpg",
    libraryId: "792798",
    videoId: "adda2dfb-b426-4c47-8d39-dbfee7dedd8b",
    stripeLink: "https://buy.stripe.com/28E4gA5Oi8FegSucST0sU01",
  },
  {
    slug: "the-curse-of-the-miller",
    title: "The Curse of the Miller | Uncensored & Uncut",
    description:
      "A gaunt miller is cursed by the full moon. Independent horror short film. Contains graphic violence. Duration: 2 min 47 sec.",
    thumbnail:
      "https://vz-8b01c340-1ec.b-cdn.net/a3f50d21-4f0c-439d-8424-e5a00fb70f4a/thumbnail_9652666e.jpg",
    libraryId: "792798",
    videoId: "a3f50d21-4f0c-439d-8424-e5a00fb70f4a",
    stripeLink: "https://buy.stripe.com/14A8wQ0tY6x68lY9GH0sU00",
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const socials = [
  { name: "YouTube", href: "https://www.youtube.com/@TalesFromEphemeralReverie" },
  { name: "X", href: "https://x.com/ephemeral_rev" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/nicolailadegaard/" },
  { name: "Instagram", href: "https://www.instagram.com/talesfromephemeralreverie/?hl=da" },
  { name: "TikTok", href: "https://www.tiktok.com/@ephemeralreverie_" },
] as const;
