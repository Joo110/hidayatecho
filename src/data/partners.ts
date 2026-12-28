import type { Partner, PartnerCategory } from '../types';

export const partners: Partner[] = [
  { id: 'uzbekistan-airways', category: 'group', name: { ar: 'طيران الهداية الأوزبكي', en: 'Al Hidaya Uzbekistan Airways' }, logo: 'partners/uzbekistan-airways' },
  { id: 'construction', category: 'group', name: { ar: 'شركة الهداية للمقاولات', en: 'Al Hidaya Construction Co.' }, logo: 'partners/construction' },
  { id: 'hajj-umrah-tourism', category: 'group', name: { ar: 'شركة الهداية للحج والعمرة والسياحة', en: 'Al Hidaya Hajj, Umrah & Tourism Co.' }, logo: 'partners/hajj-umrah-tourism' },
  { id: 'marssad-environment', category: 'group', name: { ar: 'شركة مرصد البيئة للاستشارات البيئية', en: 'Marssad Environment Consultation Co.' }, logo: 'partners/marssad-environment' },
  { id: 'al-qalzam-sea', category: 'group', name: { ar: 'شركة بحر القلزم الدولية المحدودة', en: 'Al-Qalzam Sea Global Co. Ltd.' }, logo: 'partners/al-qalzam-sea' },
  { id: 'medical', category: 'group', name: { ar: 'شركة الهداية الطبية', en: 'Al Hidaya Medical Co.' }, logo: 'partners/medical' },

  { id: 'al-hidaya-global-group', category: 'client', name: { ar: 'مجموعة الهداية الدولية', en: 'Al Hidaya Global Group' }, url: 'https://alhidaya.com/' },
  { id: 'iffhs', category: 'client', name: { ar: 'الاتحاد الدولي لتاريخ وإحصاءات كرة القدم (IFFHS)', en: 'IFFHS' }, url: 'https://iffhs.com/' },
  { id: 'football-family', category: 'client', name: { ar: 'Football Family', en: 'Football Family' }, url: 'https://football-family.net' },
  { id: 'jeddah-rivage', category: 'client', name: { ar: 'جدة ريفاج', en: 'Jeddah Rivage' }, url: 'https://jeddahrivage.com/' },
  { id: 'uzbekistan-airlines', category: 'client', name: { ar: 'طيران الهداية الأوزبكي', en: 'Al Hidaya Uzbekistan Airlines' }, url: 'https://alhidayauzairlines.com/' },
  { id: 'engineering-consulting', category: 'client', name: { ar: 'الهداية المتحدة للاستشارات الهندسية', en: 'Hidaya United Engineering Consulting' }, url: 'https://hidaya-eng.com/' },
];

export const openPartnerCategories: Exclude<PartnerCategory, 'group' | 'client'>[] = [
  'strategic',
  'technology',
  'corporate',
  'academic',
  'research',
];

export function partnersIn(category: PartnerCategory): Partner[] {
  return partners.filter((item) => item.category === category);
}
