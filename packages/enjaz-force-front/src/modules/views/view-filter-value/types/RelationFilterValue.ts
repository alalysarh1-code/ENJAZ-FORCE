import { type jsonRelationFilterValueSchema } from 'enjaz-force-shared/utils';
import { type z } from 'zod';

export type RelationFilterValue = z.infer<typeof jsonRelationFilterValueSchema>;
