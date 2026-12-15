import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-vault under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVaultMember = defineObject({
  apiName: "VaultMember",
  displayName: "Vault Member",
  pluralDisplayName: "Vault Members",
  description: "An authenticated individual who holds access to one or more vaults within the Etzhayyim system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberHandle: str(),
    authnSubject: str(),
    memberRole: str(),
    enrollmentTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSecretVault = defineObject({
  apiName: "SecretVault",
  displayName: "Secret Vault",
  pluralDisplayName: "Secret Vaults",
  description: "A logical container that holds encrypted secrets and is governed by member access policies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vaultName: str(),
    vaultNamespace: str(),
    encryptionAlgorithm: str(),
    isLocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVaultSecret = defineObject({
  apiName: "VaultSecret",
  displayName: "Vault Secret",
  pluralDisplayName: "Vault Secrets",
  description: "An individual encrypted secret stored within a vault, such as an API key, password, or token.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    secretLabel: str(),
    secretType: str(),
    ciphertextLength: int(),
    versionCount: int(),
    lastRotatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberKey = defineObject({
  apiName: "MemberKey",
  displayName: "Member Cryptographic Key",
  pluralDisplayName: "Member Cryptographic Keys",
  description: "A per-member encryption key used to derive or unwrap vault secrets via the member-key endpoint.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    keyFingerprint: str(),
    keyAlgorithm: str(),
    derivedAt: ts(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditEntry = defineObject({
  apiName: "AuditEntry",
  displayName: "Audit Log Entry",
  pluralDisplayName: "Audit Log Entrys",
  description: "An immutable record of a vault operation such as secret access, rotation, or member change.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorHandle: str(),
    occurredAt: ts(),
    resourceRef: str(),
    success: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVaultDeployment = defineObject({
  apiName: "VaultDeployment",
  displayName: "Vault Deployment",
  pluralDisplayName: "Vault Deployments",
  description: "A deployed instance of the vault worker service, tracking Cloudflare Workers configuration and release state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentName: str(),
    compatibilityDate: str(),
    d1DatabaseId: str(),
    deployedAt: ts(),
    isProduction: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberAccessesVault = defineLink({
  apiName: "memberAccessesVault",
  one: {
    object: objVaultMember,
    metadata: {
      apiName: "vaultMembers",
      displayName: "vaultMembers",
      pluralDisplayName: "vaultMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecretVault,
    metadata: {
      apiName: "accessedVaults",
      displayName: "accessedVaults",
      pluralDisplayName: "accessedVaults",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVaultContainsSecret = defineLink({
  apiName: "vaultContainsSecret",
  one: {
    object: objSecretVault,
    metadata: {
      apiName: "containedSecrets",
      displayName: "containedSecrets",
      pluralDisplayName: "containedSecrets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultSecret,
    metadata: {
      apiName: "parentVault",
      displayName: "parentVault",
      pluralDisplayName: "parentVault",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberOwnsKey = defineLink({
  apiName: "memberOwnsKey",
  one: {
    object: objVaultMember,
    metadata: {
      apiName: "ownedKeys",
      displayName: "ownedKeys",
      pluralDisplayName: "ownedKeys",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberKey,
    metadata: {
      apiName: "ownerMember",
      displayName: "ownerMember",
      pluralDisplayName: "ownerMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditRecordsAction = defineLink({
  apiName: "auditRecordsAction",
  one: {
    object: objAuditEntry,
    metadata: {
      apiName: "auditedSecrets",
      displayName: "auditedSecrets",
      pluralDisplayName: "auditedSecrets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultSecret,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploymentHostsVault = defineLink({
  apiName: "deploymentHostsVault",
  one: {
    object: objVaultDeployment,
    metadata: {
      apiName: "hostedVaults",
      displayName: "hostedVaults",
      pluralDisplayName: "hostedVaults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecretVault,
    metadata: {
      apiName: "hostingDeployment",
      displayName: "hostingDeployment",
      pluralDisplayName: "hostingDeployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEnrollVaultMember = defineCreateObjectAction({
  objectType: objVaultMember,
  apiName: "enroll-vault-member",
  displayName: "Enroll Vault Member",
  description: "Registers a new authenticated individual as a member of the vault system, assigning an initial role and generating a member key.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberHandle: reqStr(),
    authnSubject: reqStr(),
    memberRole: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRotateVaultSecret = defineCreateObjectAction({
  objectType: objVaultSecret,
  apiName: "rotate-vault-secret",
  displayName: "Rotate Vault Secret",
  description: "Generates a new version of an existing secret, re-encrypting it with the current member keys and incrementing the version count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    secretLabel: reqStr(),
    secretType: reqStr(),
    ciphertextLength: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeMemberKey = defineCreateObjectAction({
  objectType: objMemberKey,
  apiName: "revoke-member-key",
  displayName: "Revoke Member Key",
  description: "Marks a member's cryptographic key as revoked, preventing further secret unwrapping by that key.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    keyFingerprint: reqStr(),
    keyAlgorithm: reqStr(),
    derivedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLockSecretVault = defineCreateObjectAction({
  objectType: objSecretVault,
  apiName: "lock-secret-vault",
  displayName: "Lock Secret Vault",
  description: "Sets the vault into a locked state, blocking all read and write operations until explicitly unlocked.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vaultName: reqStr(),
    vaultNamespace: reqStr(),
    encryptionAlgorithm: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployVaultWorker = defineCreateObjectAction({
  objectType: objVaultDeployment,
  apiName: "deploy-vault-worker",
  displayName: "Deploy Vault Worker",
  description: "Records a new deployment of the vault worker to Cloudflare Workers, capturing configuration and compatibility settings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentName: reqStr(),
    compatibilityDate: reqStr(),
    d1DatabaseId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
