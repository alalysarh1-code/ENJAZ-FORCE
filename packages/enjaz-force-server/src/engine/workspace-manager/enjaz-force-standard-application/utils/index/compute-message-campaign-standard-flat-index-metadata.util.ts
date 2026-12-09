import { type FlatIndexMetadata } from 'src/engine/metadata-modules/flat-index-metadata/types/flat-index-metadata.type';
import { IndexType } from 'enjaz-force-shared/types';
import { type AllStandardObjectIndexName } from 'src/engine/workspace-manager/enjaz-force-standard-application/types/all-standard-object-index-name.type';
import {
  type CreateStandardIndexArgs,
  createStandardIndexFlatMetadata,
} from 'src/engine/workspace-manager/enjaz-force-standard-application/utils/index/create-standard-index-flat-metadata.util';

export const buildMessageCampaignStandardFlatIndexMetadatas = ({
  now,
  objectName,
  workspaceId,
  standardObjectMetadataRelatedEntityIds,
  dependencyFlatEntityMaps,
  enjazForceStandardApplicationId,
}: Omit<CreateStandardIndexArgs<'messageCampaign'>, 'context'>): Record<
  AllStandardObjectIndexName<'messageCampaign'>,
  FlatIndexMetadata
> => ({
  unsubscribeTopicIdIndex: createStandardIndexFlatMetadata({
    objectName,
    workspaceId,
    context: {
      indexName: 'unsubscribeTopicIdIndex',
      relatedFieldNames: ['unsubscribeTopicId'],
    },
    standardObjectMetadataRelatedEntityIds,
    dependencyFlatEntityMaps,
    enjazForceStandardApplicationId,
    now,
  }),
  listIdIndex: createStandardIndexFlatMetadata({
    objectName,
    workspaceId,
    context: {
      indexName: 'listIdIndex',
      relatedFieldNames: ['list'],
    },
    standardObjectMetadataRelatedEntityIds,
    dependencyFlatEntityMaps,
    enjazForceStandardApplicationId,
    now,
  }),
  searchVectorGinIndex: createStandardIndexFlatMetadata({
    objectName,
    workspaceId,
    context: {
      indexName: 'searchVectorGinIndex',
      relatedFieldNames: ['searchVector'],
      indexType: IndexType.GIN,
      hasDeterministicUniversalIdentifier: true,
    },
    standardObjectMetadataRelatedEntityIds,
    dependencyFlatEntityMaps,
    enjazForceStandardApplicationId,
    now,
  }),
});
