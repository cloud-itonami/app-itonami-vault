import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VaultMember } from './VaultMember.js';
import type { VaultSecret } from './VaultSecret.js';
import type { VaultDeployment } from './VaultDeployment.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SecretVault {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'encryptionAlgorithm'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isLocked'
    | 'updatedAt'
    | 'validationDigest'
    | 'vaultName'
    | 'vaultNamespace';

  export interface Links {
    readonly accessedVaults: $SingleLinkAccessor<VaultMember>;
    readonly containedSecrets: VaultSecret.ObjectSet;
    readonly hostingDeployment: $SingleLinkAccessor<VaultDeployment>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EncryptionAlgorithm'
     */
    readonly encryptionAlgorithm: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsLocked'
     */
    readonly isLocked: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VaultName'
     */
    readonly vaultName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VaultNamespace'
     */
    readonly vaultNamespace: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SecretVault, SecretVault.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SecretVault.Props = keyof SecretVault.Props,
  > = $Osdk.Instance<SecretVault, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SecretVault.Props = keyof SecretVault.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SecretVault extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SecretVault';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SecretVault.ObjectSet;
    props: SecretVault.Props;
    linksType: SecretVault.Links;
    strictProps: SecretVault.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SecretVault';
    description: 'A logical container that holds encrypted secrets and is governed by member access policies.';
    displayName: 'Secret Vault';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      accessedVaults: $ObjectMetadata.Link<VaultMember, false>;
      containedSecrets: $ObjectMetadata.Link<VaultSecret, true>;
      hostingDeployment: $ObjectMetadata.Link<VaultDeployment, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EncryptionAlgorithm'
       */
      encryptionAlgorithm: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsLocked'
       */
      isLocked: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VaultName'
       */
      vaultName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VaultNamespace'
       */
      vaultNamespace: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SecretVault';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SecretVault = {
  type: 'object',
  apiName: 'SecretVault',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SecretVault',
  },
} satisfies SecretVault & { internalDoNotUseMetadata: { rid: string } } as SecretVault;
