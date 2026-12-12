import { isNonEmptyString } from '@sniptt/guards';
import { fromNodeProviderChain } from '@aws-sdk/credential-providers';
import { type EnjazForceConfigService } from 'src/engine/core-modules/enjaz-force-config/enjaz-force-config.service';
import { type LambdaConnectionOptions } from 'src/engine/core-modules/logic-function/logic-function-drivers/drivers/lambda/types/lambda-driver.type';
import { getLambdaResourceNamespace } from 'src/engine/core-modules/logic-function/logic-function-drivers/drivers/lambda/utils/get-lambda-resource-namespace.util';
import {
  LogicFunctionException,
  LogicFunctionExceptionCode,
} from 'src/engine/metadata-modules/logic-function/logic-function.exception';

export const getLambdaConnectionOptions = (
  enjazForceConfigService: EnjazForceConfigService,
): LambdaConnectionOptions => {
  const region = enjazForceConfigService.get('LOGIC_FUNCTION_LAMBDA_REGION');
  const accessKeyId = enjazForceConfigService.get(
    'LOGIC_FUNCTION_LAMBDA_ACCESS_KEY_ID',
  );
  const secretAccessKey = enjazForceConfigService.get(
    'LOGIC_FUNCTION_LAMBDA_SECRET_ACCESS_KEY',
  );
  const lambdaRole = enjazForceConfigService.get('LOGIC_FUNCTION_LAMBDA_ROLE');
  const subhostingRole = enjazForceConfigService.get(
    'LOGIC_FUNCTION_LAMBDA_SUBHOSTING_ROLE',
  );
  const layerBucket =
    enjazForceConfigService.get('LOGIC_FUNCTION_LAMBDA_LAYER_BUCKET') ||
    enjazForceConfigService.get('STORAGE_S3_NAME');

  if (!isNonEmptyString(layerBucket)) {
    throw new LogicFunctionException(
      'LOGIC_FUNCTION_LAMBDA_LAYER_BUCKET or STORAGE_S3_NAME must be set to use the Lambda logic function driver',
      LogicFunctionExceptionCode.LOGIC_FUNCTION_PLATFORM_EXECUTION_ERROR,
    );
  }

  const layerBucketRegion =
    enjazForceConfigService.get('LOGIC_FUNCTION_LAMBDA_LAYER_BUCKET_REGION') ??
    region;
  const resourceTags =
    enjazForceConfigService.get('LOGIC_FUNCTION_LAMBDA_RESOURCE_TAGS') ?? {};
  const resourceNamespace = getLambdaResourceNamespace({
    lambdaRoleArn: lambdaRole,
  });

  return {
    credentials: isNonEmptyString(accessKeyId)
      ? { accessKeyId, secretAccessKey }
      : fromNodeProviderChain({ clientConfig: { region } }),
    region,
    endpoint: enjazForceConfigService.get('LOGIC_FUNCTION_LAMBDA_ENDPOINT'),
    lambdaRole,
    subhostingRole,
    layerBucket,
    layerBucketRegion,
    resourceNamespace,
    resourceTags:
      Object.keys(resourceTags).length > 0 ? resourceTags : undefined,
  };
};
