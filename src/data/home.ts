import type { ImageKey } from '../types';

export type HeroSlideId = 'technology' | 'software' | 'hardware' | 'communications' | 'innovation';

export interface HeroSlide {
  id: HeroSlideId;
  image: ImageKey;
  primaryTo: string;
  secondaryTo: string;
}

export const heroSlides: HeroSlide[] = [
  { id: 'technology', image: 'photos/pcb-navy', primaryTo: '/capabilities', secondaryTo: '/contact' },
  { id: 'software', image: 'photos/code-ide', primaryTo: '/capabilities/software-development', secondaryTo: '/projects' },
  { id: 'hardware', image: 'photos/processor-pins', primaryTo: '/capabilities/hardware-engineering', secondaryTo: '/capabilities/electronics-engineering' },
  { id: 'communications', image: 'photos/blue-cables', primaryTo: '/networks', secondaryTo: '/contact' },
  { id: 'innovation', image: 'photos/wafer-gold', primaryTo: '/innovation', secondaryTo: '/training' },
];

export const HERO_INTERVAL = 8;

export const alignmentMarks: { id: 'vision' | 'qudwa'; image: ImageKey; width: number; height: number }[] = [
  { id: 'vision', image: 'brand/vision-2030', width: 612, height: 414 },
  { id: 'qudwa', image: 'brand/kayfa-nakun-qudwa', width: 609, height: 420 },
];

export const softwareTrack = ['software-development', 'enterprise-software-solutions', 'digital-platforms', 'enterprise-management-systems'];

export const hardwareTrack = ['hardware-engineering', 'electronics-engineering', 'prototyping-and-product-engineering', 'technology-product-development'];
