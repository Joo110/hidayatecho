import type { Localized, SocialAccount, Stat } from '../types';

export const company = {
  name: {
    ar: 'مركز الهداية التقني للاتصالات وتقنية المعلومات',
    en: 'Hidaya Techo Center for Communication & Information Technology',
  } satisfies Localized,
  shortName: { ar: 'مركز الهداية التقني', en: 'Hidaya Techo Center' } satisfies Localized,
  descriptor: { ar: 'للاتصالات وتقنية المعلومات', en: 'Communication & Information Technology' } satisfies Localized,
  tagline: { ar: 'مشاريع تقنية وأكثر', en: 'Technology projects and more' } satisfies Localized,

  city: { ar: 'جدة', en: 'Jeddah' } satisfies Localized,
  address: {
    ar: 'شارع فيصل بن فهد، جدة، المملكة العربية السعودية',
    en: 'Faisal Bin Fahd Street, Jeddah, Saudi Arabia',
  } satisfies Localized,
  phones: ['+966 12 6589030', '+966 12 6552309'],

  email: 'info@hidayatech.com',

  webmail: 'https://hidayatecho.com/webmail',
  website: 'https://hidayatecho.com',

  map: {
    lat: 21.5924197,
    lng: 39.1098447,
    link: 'https://maps.google.com/?cid=12512266439676063725',
    embed: 'https://www.google.com/maps?q=21.5924197,39.1098447&z=16&output=embed',
  },

  group: {
    name: { ar: 'مجموعة الهداية الدولية', en: 'Al Hidaya Global Group' } satisfies Localized,
    url: 'https://alhidaya.com/',
  },

  social: [
    { platform: 'x', url: '' },
    { platform: 'facebook', url: '' },
    { platform: 'instagram', url: '' },
    { platform: 'linkedin', url: '' },
  ] satisfies SocialAccount[],
};

export const stats: Stat[] = [
  { id: 'websites', value: 30, icon: 'code', label: { ar: 'موقعًا إلكترونيًا', en: 'Websites' } },
  { id: 'technical-projects', value: 18, icon: 'cloud', label: { ar: 'مشروعًا تقنيًا', en: 'Technical projects' } },
  { id: 'employees', value: 1000, icon: 'users', label: { ar: 'موظف', en: 'Employees' } },
];

export const highlights: Localized[] = [
  { ar: 'اثنان وعشرون مجالًا تقنيًا في خمسة محاور', en: 'Twenty-two technical disciplines in five pillars' },
  { ar: 'مواقع ومنصات منشورة لشركات المجموعة ولجهات دولية', en: 'Published websites and platforms for group companies and international organisations' },
  { ar: 'واجهات عربية وإنجليزية في أعمالنا', en: 'Arabic and English interfaces across our work' },
];
