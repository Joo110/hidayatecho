import { common } from './common';
import { forms } from './forms';
import { home } from './home';
import { pages } from './pages';

export const ar = { common, home, pages, forms };

export type Dictionary = typeof ar;
