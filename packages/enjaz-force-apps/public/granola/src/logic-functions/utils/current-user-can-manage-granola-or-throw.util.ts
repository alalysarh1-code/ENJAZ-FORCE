import { MetadataApiClient } from 'enjaz-force-client-sdk/metadata';

export const currentUserCanManageGranolaOrThrow =
  async (): Promise<boolean> => {
    const { currentUser } = await new MetadataApiClient().query({
      currentUser: { currentUserWorkspace: { permissionFlags: true } },
    });

    return (currentUser.currentUserWorkspace?.permissionFlags ?? []).includes(
      'APPLICATIONS',
    );
  };
