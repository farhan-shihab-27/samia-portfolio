export interface ImageAsset { src: string; alt: string }
export interface LinkAsset { label: string; href: string }
export interface Metric { value: string; label: string }
export interface TitledItem { title: string; context: string }
export interface VideoSlot { url?: string; poster?: ImageAsset }

export interface Person {
  name: string;
  monogram: string;
  eyebrow: string[];
  headline: { lead: string; highlight: string };
  subheadline: string;
  portrait: ImageAsset;
}

export interface About {
  narrative: string;
  academic: { university: string; faculty: string; degree: string; department: string; batch: string; cgpa?: string };
}

export interface CaseStudy {
  name: string;
  program: string;
  tagline: string;
  story: { heading: string; body: string }[];
  traction: Metric[];
  video: VideoSlot;
  deck: LinkAsset;
  gallery: ImageAsset[];
}

export interface Venture {
  id: "rivalin" | "handwash";
  title: string;
  summary: string;
  gallery: ImageAsset[];
}

export interface StageEvent { title: string; date?: string; description: string; video?: VideoSlot }

export type PublicationCategory = "CUCC" | "Hult Prize CU" | "YSSE Blogs";
export interface Publication {
  title: string;
  category: PublicationCategory;
  excerpt?: string;
  body?: string;
  url?: string;
}

export type DesignCategory =
  | "Marico Over The Wall" | "Management 37th" | "Nakshika" | "Rivalin" | "George & Festivals";
export interface Artwork extends ImageAsset { category?: DesignCategory; caption?: string }

export interface Certificate { title: string; issuer: string; image: ImageAsset }
export interface Activation { title: string; date?: string }

export interface Contact {
  heading: string;
  email: string;
  linkedinUrl?: string;
  facebookUrl?: string;
  web3formsAccessKey: string;
}

export interface PortfolioData {
  person: Person;
  nav: LinkAsset[];
  cta: { work: LinkAsset; contact: LinkAsset; cv?: LinkAsset };
  heroBadges: TitledItem[];
  metrics: Metric[];
  organizations: string[];
  about: About;
  honors: TitledItem[];
  nakshika: CaseStudy;
  ventures: Venture[];
  stage: { events: StageEvent[]; gallery: ImageAsset[] };
  writing: { publications: Publication[]; portfolioPdf: LinkAsset };
  design: { categories: DesignCategory[]; highlights: string[]; artworks: Artwork[] };
  vault: {
    certificates: Certificate[];
    ambassadorRoles: string[];
    ambassadorGallery: ImageAsset[];
    activations: Activation[];
    activationGallery: ImageAsset[];
  };
  contact: Contact;
}