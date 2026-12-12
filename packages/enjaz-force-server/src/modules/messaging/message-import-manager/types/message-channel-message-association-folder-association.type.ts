import { type ActorMetadata } from 'enjaz-force-shared/types';

export type MessageChannelMessageAssociationFolderAssociation = {
  messageChannelMessageAssociationId: string;
  messageFolderIds: string[];
  createdBy?: ActorMetadata;
};
