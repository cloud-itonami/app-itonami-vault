import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enrollVaultMember {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authnSubject: {
      displayName: 'AuthnSubject';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enrollmentTimestamp: {
      displayName: 'EnrollmentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    memberHandle: {
      displayName: 'MemberHandle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    memberRole: {
      displayName: 'MemberRole';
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
   * Registers a new authenticated individual as a member of the vault system, assigning an initial role and generating a member key.
   */
  export interface Params {
    readonly authnSubject: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrollmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memberHandle: ActionParam.PrimitiveType<'string'>;

    readonly memberRole: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new authenticated individual as a member of the vault system, assigning an initial role and generating a member key.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enrollVaultMember.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enrollVaultMember.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new authenticated individual as a member of the vault system, assigning an initial role and generating a member key.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authnSubject
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enrollmentTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} memberHandle
 * @param {ActionParam.PrimitiveType<"string">} memberRole
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enrollVaultMember extends ActionDefinition<enrollVaultMember.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enrollVaultMember';
    description: 'Registers a new authenticated individual as a member of the vault system, assigning an initial role and generating a member key.';
    displayName: 'Enroll Vault Member';
    modifiedEntities: {
      VaultMember: {
        created: true;
        modified: false;
      };
    };
    parameters: enrollVaultMember.ParamsDefinition;
    rid: 'ri.action.enroll-vault-member';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enroll-vault-member';

    signatures: enrollVaultMember.Signatures;
  };
  apiName: 'enrollVaultMember';
  type: 'action';
  unsanitizedApiName: 'enroll-vault-member';
  osdkMetadata: typeof $osdkMetadata;
}

export const enrollVaultMember: enrollVaultMember = {
  apiName: 'enrollVaultMember',
  type: 'action',
  unsanitizedApiName: 'enroll-vault-member',
  osdkMetadata: $osdkMetadata,
};
