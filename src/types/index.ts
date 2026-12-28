import type { LanguageCode } from '../i18n/languages';

export type Lang = LanguageCode;
export type Dir = 'rtl' | 'ltr';

export type Localized<T = string> = { ar: T; en: T };

export type IconName =
  | 'activity'
  | 'app-window'
  | 'badge-check'
  | 'blocks'
  | 'book-open'
  | 'boxes'
  | 'briefcase'
  | 'building'
  | 'cable'
  | 'circuit'
  | 'clipboard-check'
  | 'clipboard-list'
  | 'cloud'
  | 'code'
  | 'compass'
  | 'cpu'
  | 'dashboard'
  | 'database'
  | 'drafting'
  | 'eye'
  | 'factory'
  | 'file-text'
  | 'flask'
  | 'gauge'
  | 'git-branch'
  | 'graduation'
  | 'handshake'
  | 'hard-drive'
  | 'headset'
  | 'landmark'
  | 'layers'
  | 'lightbulb'
  | 'list-checks'
  | 'map'
  | 'messages'
  | 'microchip'
  | 'microscope'
  | 'milestone'
  | 'network'
  | 'package-check'
  | 'pen-tool'
  | 'pencil-ruler'
  | 'presentation'
  | 'puzzle'
  | 'refresh'
  | 'router'
  | 'scale'
  | 'school'
  | 'server'
  | 'server-cog'
  | 'settings'
  | 'shield-check'
  | 'target'
  | 'terminal'
  | 'ticket'
  | 'trending-up'
  | 'users'
  | 'waypoints'
  | 'workflow'
  | 'wrench'
  | 'zap';

export type ImageKey = string;

export interface ImageRef {
  key: ImageKey;
  alt: Localized;
}

export interface NavLink {
  id: string;
  label: Localized;
  to: string;
  description?: Localized;
  external?: boolean;
}

export interface NavGroup {
  id: string;
  title: Localized;
  links: NavLink[];
}

export interface NavItem {
  id: string;
  label: Localized;
  to: string;
  children?: NavLink[];
  groups?: NavGroup[];
}

export type CapabilityGroupId = 'software' | 'hardware' | 'infrastructure' | 'transformation' | 'knowledge';

export interface CapabilityGroup {
  id: CapabilityGroupId;
  icon: IconName;
  image: ImageKey;
  title: Localized;
  description: Localized;
}

export interface Capability {
  slug: string;
  group: CapabilityGroupId;
  icon: IconName;
  image: ImageKey;
  title: Localized;
  summary: Localized;
  description: Localized<string[]>;
  scope: Localized<string[]>;
  outcomes: Localized<string[]>;
  related: string[];
}

export interface Service {
  slug: string;
  icon: IconName;
  title: Localized;
  summary: Localized;
  points: Localized<string[]>;
  capability?: string;
}

export interface Technology {
  name: string;
  kind: Localized;
}

export interface InfoItem {
  id: string;
  icon: IconName;
  title: Localized;
  description: Localized;
}

export interface ProcessStage extends InfoItem {
  outputs?: Localized<string[]>;
}

export type InventionStatus = 'concept' | 'prototype' | 'filed' | 'granted';

export interface Invention {
  slug: string;
  title: Localized;
  summary: Localized;
  status: InventionStatus;
  year?: number;
  reference?: string;
  image?: ImageKey;
}

export type ShowcaseCategoryId =
  | 'inventions'
  | 'research-projects'
  | 'prototypes'
  | 'innovative-products'
  | 'engineering-solutions'
  | 'product-development'
  | 'innovation-lifecycle'
  | 'demonstrations';

export interface ShowcaseCategory {
  id: ShowcaseCategoryId;
  icon: IconName;
  image: ImageKey;
  title: Localized;
  description: Localized;
  to: string;
}

export type ShowcaseStage = 'research' | 'concept' | 'prototype' | 'pilot' | 'released';

export interface ShowcaseEntry {
  slug: string;
  category: ShowcaseCategoryId;
  title: Localized;
  summary: Localized;
  stage: ShowcaseStage;
  year?: number;
  image?: ImageKey;
  link?: string;
}

export interface TrainingProgram {
  slug: string;
  icon: IconName;
  image: ImageKey;
  title: Localized;
  summary: Localized;
  description: Localized<string[]>;
  audience: Localized;
  topics: Localized<string[]>;
  format: Localized;
  outcomes: Localized<string[]>;
}

export type ProductStatus = 'released' | 'pilot' | 'in-development' | 'internal';

export interface Product {
  slug: string;
  name: Localized;
  tagline: Localized;
  icon: IconName;
  logo?: ImageKey;
  image?: ImageKey;
  description: Localized<string[]>;
  features: Localized<string[]>;
  benefits: Localized<string[]>;
  industries: Localized<string[]>;
  technologies: string[];
  status: ProductStatus;
  images: ImageRef[];
  screenshots: ImageRef[];
  link?: string;
}

export type ProjectCategory =
  | 'software'
  | 'digital-platforms'
  | 'technology'
  | 'infrastructure'
  | 'innovation'
  | 'training'
  | 'digital-transformation';

export type ProjectStatus = 'completed' | 'in-progress';

export type ClientGroupId = 'al-hidaya' | 'iffhs' | 'football-family';

export interface Project {
  slug: string;
  title: Localized;
  client: Localized;
  clientGroup: ClientGroupId;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  cover: ImageKey;
  gallery: ImageRef[];
  overview: Localized<string[]>;
  scope: Localized<string[]>;
  objectives?: Localized<string[]>;
  technologies?: string[];
  deliverables?: Localized<string[]>;
  outcomes?: Localized<string[]>;
  link?: string;
}

export interface Industry {
  slug: string;
  icon: IconName;
  image: ImageKey;
  title: Localized;
  description: Localized;
  offerings: Localized<string[]>;
}

export type PartnerCategory = 'group' | 'client' | 'strategic' | 'technology' | 'corporate' | 'academic' | 'research';

export interface Partner {
  id: string;
  category: PartnerCategory;
  name: Localized;
  logo?: ImageKey;
  url?: string;
}

export interface Stat {
  id: string;
  value: number;
  suffix?: string;
  icon: IconName;
  label: Localized;
}

export type NewsCategory =
  | 'company'
  | 'projects'
  | 'products'
  | 'events'
  | 'training'
  | 'innovation'
  | 'partnerships';

export interface NewsItem {
  slug: string;
  category: NewsCategory;
  date: string;
  image: ImageKey;
  title: Localized;
  summary: Localized;
  body: Localized<string[]>;
}

export interface JobOpening {
  slug: string;
  title: Localized;
  location: Localized;
  type: Localized;
  summary: Localized;
}

export interface LegalSection {
  heading: Localized;
  paragraphs?: Localized<string[]>;
  list?: Localized<string[]>;
}

export interface LegalDocument {
  title: Localized;
  intro: Localized;
  updated: string;
  sections: LegalSection[];
}

export type SocialPlatform = 'x' | 'facebook' | 'instagram' | 'linkedin';

export interface SocialAccount {
  platform: SocialPlatform;
  url: string;
}

export type InquiryType = 'general' | 'business' | 'partnership' | 'consultation' | 'training' | 'careers';
