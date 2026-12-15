import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rotateVaultSecret {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ciphertextLength: {
      displayName: 'CiphertextLength';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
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
    lastRotatedAt: {
      displayName: 'LastRotatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    secretLabel: {
      displayName: 'SecretLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    secretType: {
      displayName: 'SecretType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    versionCount: {
      displayName: 'VersionCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Generates a new version of an existing secret, re-encrypting it with the current member keys and incrementing the version count.
   */
  export interface Params {
    readonly ciphertextLength: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRotatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly secretLabel: ActionParam.PrimitiveType<'string'>;

    readonly secretType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly versionCount?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a new version of an existing secret, re-encrypting it with the current member keys and incrementing the version count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rotateVaultSecret.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rotateVaultSecret.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a new version of an existing secret, re-encrypting it with the current member keys and incrementing the version count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} ciphertextLength
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRotatedAt]
 * @param {ActionParam.PrimitiveType<"string">} secretLabel
 * @param {ActionParam.PrimitiveType<"string">} secretType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [versionCount]
 */
export interface rotateVaultSecret extends ActionDefinition<rotateVaultSecret.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rotateVaultSecret';
    description: 'Generates a new version of an existing secret, re-encrypting it with the current member keys and incrementing the version count.';
    displayName: 'Rotate Vault Secret';
    modifiedEntities: {
      VaultSecret: {
        created: true;
        modified: false;
      };
    };
    parameters: rotateVaultSecret.ParamsDefinition;
    rid: 'ri.action.rotate-vault-secret';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rotate-vault-secret';

    signatures: rotateVaultSecret.Signatures;
  };
  apiName: 'rotateVaultSecret';
  type: 'action';
  unsanitizedApiName: 'rotate-vault-secret';
  osdkMetadata: typeof $osdkMetadata;
}

export const rotateVaultSecret: rotateVaultSecret = {
  apiName: 'rotateVaultSecret',
  type: 'action',
  unsanitizedApiName: 'rotate-vault-secret',
  osdkMetadata: $osdkMetadata,
};
