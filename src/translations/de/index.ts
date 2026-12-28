import type { LanguageBundle } from '..';
import { common } from './common';
import { content } from './content';
import { forms } from './forms';
import { home } from './home';
import { pages } from './pages';

export const bundle: LanguageBundle = { dictionary: { common, home, pages, forms }, catalog: content };
