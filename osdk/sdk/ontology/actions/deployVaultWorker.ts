import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployVaultWorker {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    compatibilityDate: {
      displayName: 'CompatibilityDate';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    d1DatabaseId: {
      displayName: 'D1DatabaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deployedAt: {
      displayName: 'DeployedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    deploymentName: {
      displayName: 'DeploymentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isProduction: {
      displayName: 'IsProduction';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a new deployment of the vault worker to Cloudflare Workers, capturing configuration and compatibility settings.
   */
  export interface Params {
    readonly compatibilityDate: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly d1DatabaseId: ActionParam.PrimitiveType<'string'>;

    readonly deployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly deploymentName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProduction?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new deployment of the vault worker to Cloudflare Workers, capturing configuration and compatibility settings.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployVaultWorker.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployVaultWorker.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new deployment of the vault worker to Cloudflare Workers, capturing configuration and compatibility settings.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} compatibilityDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} d1DatabaseId
 * @param {ActionParam.PrimitiveType<"timestamp">} [deployedAt]
 * @param {ActionParam.PrimitiveType<"string">} deploymentName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isProduction]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployVaultWorker extends ActionDefinition<deployVaultWorker.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployVaultWorker';
    description: 'Records a new deployment of the vault worker to Cloudflare Workers, capturing configuration and compatibility settings.';
    displayName: 'Deploy Vault Worker';
    modifiedEntities: {
      VaultDeployment: {
        created: true;
        modified: false;
      };
    };
    parameters: deployVaultWorker.ParamsDefinition;
    rid: 'ri.action.deploy-vault-worker';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-vault-worker';

    signatures: deployVaultWorker.Signatures;
  };
  apiName: 'deployVaultWorker';
  type: 'action';
  unsanitizedApiName: 'deploy-vault-worker';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployVaultWorker: deployVaultWorker = {
  apiName: 'deployVaultWorker',
  type: 'action',
  unsanitizedApiName: 'deploy-vault-worker',
  osdkMetadata: $osdkMetadata,
};
