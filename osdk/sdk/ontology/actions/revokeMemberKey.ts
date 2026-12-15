import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeMemberKey {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    derivedAt: {
      displayName: 'DerivedAt';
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
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    keyAlgorithm: {
      displayName: 'KeyAlgorithm';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    keyFingerprint: {
      displayName: 'KeyFingerprint';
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
  };

  /**
   * Marks a member's cryptographic key as revoked, preventing further secret unwrapping by that key.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly derivedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly keyAlgorithm: ActionParam.PrimitiveType<'string'>;

    readonly keyFingerprint: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a member's cryptographic key as revoked, preventing further secret unwrapping by that key.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeMemberKey.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeMemberKey.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a member's cryptographic key as revoked, preventing further secret unwrapping by that key.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} derivedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevoked]
 * @param {ActionParam.PrimitiveType<"string">} keyAlgorithm
 * @param {ActionParam.PrimitiveType<"string">} keyFingerprint
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeMemberKey extends ActionDefinition<revokeMemberKey.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeMemberKey';
    description: "Marks a member's cryptographic key as revoked, preventing further secret unwrapping by that key.";
    displayName: 'Revoke Member Key';
    modifiedEntities: {
      MemberKey: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeMemberKey.ParamsDefinition;
    rid: 'ri.action.revoke-member-key';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-member-key';

    signatures: revokeMemberKey.Signatures;
  };
  apiName: 'revokeMemberKey';
  type: 'action';
  unsanitizedApiName: 'revoke-member-key';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeMemberKey: revokeMemberKey = {
  apiName: 'revokeMemberKey',
  type: 'action',
  unsanitizedApiName: 'revoke-member-key',
  osdkMetadata: $osdkMetadata,
};
