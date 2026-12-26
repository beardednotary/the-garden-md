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
  /** Cause slugs, in the order a gardener should check them. */
  commonCauses: string[];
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

/** One section of a full symptom guide. Set only the parts the section needs. */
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
};

export type Cause = {
  slug: string;
  name: string;
  /** Search-result title, without the site name. Keep to 49 characters. */
  metaTitle: string;
  category: string;
  description: string;
  symptoms: string[];
  typicalPlants: string[];
  confirmationSteps: string[];
  fixes: string[];
  tools: string[];
  sources: string[];
  image?: ContentImage;
};

export type Solution = {
  slug: string;
  name: string;
  /** Search-result title, without the site name. Keep to 49 characters. */
  metaTitle: string;
  difficulty: string;
  time: string;
  cost: string;
  summary: string;
  steps: string[];
  requiredTools: string[];
  helpsWith: string[];
  sources: string[];
  video?: VideoEmbed;
};

export type ToolEntry = {
  slug: string;
  name: string;
  /** Search-result title, without the site name. Keep to 49 characters. */
  metaTitle: string;
  category: string;
  typicalPrice: string;
  useCases: string[];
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
  slug: string;
  name: string;
  /** Search-result title, without the site name. Keep to 49 characters. */
  metaTitle: string;
  season: string;
  difficulty: string;
  commonProblems: string[];
  recommendedSystems: string[];
  summary: string;
};

export type VolumeCalculatorConfig = {
  kind: "volume";
  bagSizeCubicFeet: number;
  bagLabel: string;
  showMelsMixBreakdown?: boolean;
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
  summary: string;
  idealFor: string[];
  watchFor: string[];
  relatedTools: string[];
};
