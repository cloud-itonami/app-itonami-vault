import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace lockSecretVault {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    encryptionAlgorithm: {
      displayName: 'EncryptionAlgorithm';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isLocked: {
      displayName: 'IsLocked';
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
    vaultName: {
      displayName: 'VaultName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vaultNamespace: {
      displayName: 'VaultNamespace';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Sets the vault into a locked state, blocking all read and write operations until explicitly unlocked.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly encryptionAlgorithm: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vaultName: ActionParam.PrimitiveType<'string'>;

    readonly vaultNamespace: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the vault into a locked state, blocking all read and write operations until explicitly unlocked.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: lockSecretVault.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<lockSecretVault.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the vault into a locked state, blocking all read and write operations until explicitly unlocked.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} encryptionAlgorithm
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLocked]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vaultName
 * @param {ActionParam.PrimitiveType<"string">} vaultNamespace
 */
export interface lockSecretVault extends ActionDefinition<lockSecretVault.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'lockSecretVault';
    description: 'Sets the vault into a locked state, blocking all read and write operations until explicitly unlocked.';
    displayName: 'Lock Secret Vault';
    modifiedEntities: {
      SecretVault: {
        created: true;
        modified: false;
      };
    };
    parameters: lockSecretVault.ParamsDefinition;
    rid: 'ri.action.lock-secret-vault';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'lock-secret-vault';

    signatures: lockSecretVault.Signatures;
  };
  apiName: 'lockSecretVault';
  type: 'action';
  unsanitizedApiName: 'lock-secret-vault';
  osdkMetadata: typeof $osdkMetadata;
}

export const lockSecretVault: lockSecretVault = {
  apiName: 'lockSecretVault',
  type: 'action',
  unsanitizedApiName: 'lock-secret-vault',
  osdkMetadata: $osdkMetadata,
};
