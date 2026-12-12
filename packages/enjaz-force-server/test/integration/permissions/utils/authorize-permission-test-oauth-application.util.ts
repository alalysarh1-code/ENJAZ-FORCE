import { findOneApplication } from 'test/integration/metadata/suites/application/utils/find-one-application.util';
import { loginAsEnjazForceCli } from 'test/integration/metadata/suites/application/utils/login-as-enjaz-force-cli.util';

import { ENJAZ_FORCE_CLI_APPLICATION_REGISTRATION } from 'src/engine/workspace-manager/enjaz-force-standard-application/constants/enjaz-force-cli-application-registration.constant';

export const authorizePermissionTestOauthApplicationOrThrow = async ({
  accessToken,
}: {
  accessToken: string;
}) => {
  await loginAsEnjazForceCli(accessToken);

  const { data } = await findOneApplication({
    input: {
      universalIdentifier:
        ENJAZ_FORCE_CLI_APPLICATION_REGISTRATION.universalIdentifier,
    },
    gqlFields: 'id',
    expectToFail: false,
    token: accessToken,
  });

  return data.findOneApplication.id;
};
