import { z } from 'zod';

import { CurrencyCode } from 'enjaz-force-shared/constants';

export const currencyCodeSchema = z.enum(CurrencyCode);
