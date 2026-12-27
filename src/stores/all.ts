import type { Store } from './types';
import s01 from './s01/index';
import s02 from './s02/index';
import s03 from './s03/index';
import s04 from './s04/index';
import s05 from './s05/index';
import s06 from './s06/index';
import s07 from './s07/index';
import s08 from './s08/index';
import s09 from './s09/index';
import s10 from './s10/index';

export const allStores: Store[] = [...s01, ...s02, ...s03, ...s04, ...s05, ...s06, ...s07, ...s08, ...s09, ...s10];

export const cityNames: string[] = [...new Set(allStores.map((s) => s.city))].sort();
