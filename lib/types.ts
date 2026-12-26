export type Source = {
  id: string;
  organization: string;
  /** Title of the specific article, as the publisher shows it. */
  title: string;
  /** Date shown on the article. Omit when the page does not show one. */
  updated?: string;
  /** Must be the article itself, never the organization homepage. */
  url: string;
};

export type ContentImage = {
  /** Path under /public, e.g. "/images/diagnose/yellow-leaves.jpg". Self-hosted only, no hotlinking. */
  src: string;
  alt: string;
  credit?: string;
  creditUrl?: string;
};

export type VideoEmbed = {
  youtubeId: string;
  title: string;
  channel?: string;
};

export type Symptom = {
  slug: string;
  name: string;
  /** Search-result title, without the site name. Keep to 49 characters. */
  metaTitle: string;
  questionTitle?: string;
  description: string;
  quickAnswer: string;
  aliases: string[];
  bodyArea: string;
  urgency: string;
  relatedSymptoms: string[];
  recommendedTools: string[];
  fieldCheck: string;
  firstSteps: string[];
  patterns: Array<{
    observation: string;
    likelyCause: string;
    checkFirst: string;
  }>;
  sources: string[];
  images?: ContentImage[];
  video?: VideoEmbed;
};

/** One section of a guide. Set only the parts the section needs. */
export type GuideSection = {
  /** Page anchor. lib/mergedPages.ts redirects old pages to these, so change both together. */
  id: string;
  eyebrow: string;
  title: string;
  effort?: { difficulty: string; time: string; cost: string };
  paragraphs?: string[];
  /** First cell of each row is its label. */
  table?: { headers: string[]; rows: string[][] };
  steps?: Array<{ title: string; body: string }>;
  bullets?: string[];
  note?: string;
  links?: Array<{ href: string; label: string }>;
  /** Tool slugs to show as product cards. Each card's anchor is the tool slug. */
  products?: string[];
};

export type ToolEntry = {
  slug: string;
  name: string;
  /** Search-result title, without the site name. Keep to 49 characters. */
  metaTitle: string;
  category: string;
  typicalPrice: string;
  useCases: string[];
  /** Symptom slugs. */
  worksFor: string[];
  avoidIf: string[];
  features: string[];
  description: string;
  featuredProduct: string;
  affiliateUrl: string;
  context?: string;
  sources?: string[];
  relatedContent?: Array<{ href: string; label: string }>;
};

export type Plant = {
  /** Anchor on the /plants page. */
  slug: string;
  name: string;
  season: string;
  summary: string;
  problems: Array<{
    sign: string;
    cause: string;
    /** Guide that covers the fix, and the text for its link. */
    href: string;
    action: string;
  }>;
  sources: string[];
};

export type VolumeCalculatorConfig = {
  kind: "volume";
  inputTitle: string;
  /** What's being bought, as it reads mid-sentence. */
  material: string;
  /** Starting measurements, in feet, feet, and inches. */
  defaults: { length: number; width: number; depth: number };
  presetLabel: string;
  depthPresets: Array<{ label: string; inches: number }>;
  /** Bag sizes sold, in cubic feet, most common first. */
  bagSizes: number[];
  showSoilMixes?: boolean;
};

export type ContainerCalculatorConfig = {
  kind: "container";
};

export type DripCalculatorConfig = {
  kind: "drip";
};

export type SeedStartingCalculatorConfig = {
  kind: "seedStarting";
};

export type CalculatorConfig =
  | VolumeCalculatorConfig
  | ContainerCalculatorConfig
  | DripCalculatorConfig
  | SeedStartingCalculatorConfig;

export type Calculator = {
  slug: string;
  name: string;
  /** Search-result title, without the site name. Keep to 49 characters. */
  metaTitle: string;
  description: string;
  relatedTools: string[];
  formulaLabel: string;
  config: CalculatorConfig;
  context?: string;
  sources?: string[];
  relatedContent?: Array<{ href: string; label: string }>;
};

export type SystemEntry = {
  slug: string;
  name: string;
  /** Search-result title, without the site name. Keep to 49 characters. */
  metaTitle: string;
  title: string;
  /** Search-result description and card text. */
  summary: string;
  intro: string;
  relatedTools: string[];
  sources: string[];
};
