/** Single place to rename the product. Every screen reads the name from here. */
export const brand = {
  name: "Musfir Learn",
  /** Lower-case form for file names, e.g. data exports. */
  slug: "musfir-learn",
  /** Musfir (مُسفِر) is Arabic for "shining, bright": the same family as Musfir Play. */
  meaning: "shining, bright",
  tagline: "A learning universe that grows with your child",
  mascot: "Muchi",
  supportEmail: "hello@musfirplay.com",
  /** The sister site: activity games teachers and parents make and share. Shown in the header and footer. */
  family: { name: "Musfir Play", description: "Games made by teachers and parents" },
} as const;
