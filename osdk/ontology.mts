import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSecretVault = defineObject({
  apiName: "SecretVault",
  displayName: "Secret Vault",
  pluralDisplayName: "Secret Vaults",
  description: "A governed secret vault instance that stores encrypted secrets and enforces access policy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vaultName: str(),
    encryptionAlgorithm: str(),
    isLocked: bool(),
    lockedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVaultMember = defineObject({
  apiName: "VaultMember",
  displayName: "Vault Member",
  pluralDisplayName: "Vault Members",
  description: "An enrolled participant who holds a cryptographic key granting access to a secret vault.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberHandle: str(),
    enrollmentTimestamp: ts(),
    keyRotationCount: int(),
    isActive: bool(),
    lastSeenAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberKey = defineObject({
  apiName: "MemberKey",
  displayName: "Member Key",
  pluralDisplayName: "Member Keys",
  description: "A cryptographic key record bound to a vault member, used for envelope encryption and attestation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    keyFingerprint: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isRevoked: bool(),
    revokedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVaultSecret = defineObject({
  apiName: "VaultSecret",
  displayName: "Vault Secret",
  pluralDisplayName: "Vault Secrets",
  description: "An encrypted secret record stored within a vault, with versioning and rotation metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    secretName: str(),
    currentVersion: int(),
    lastRotatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVaultDeployment = defineObject({
  apiName: "VaultDeployment",
  displayName: "Vault Deployment",
  pluralDisplayName: "Vault Deployments",
  description: "A deployment record tracking the lifecycle of a vault worker instance across environments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentTarget: str(),
    workerName: str(),
    deployedAt: ts(),
    isHealthy: bool(),
    deploymentDurationSeconds: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditEntry = defineObject({
  apiName: "AuditEntry",
  displayName: "Audit Entry",
  pluralDisplayName: "Audit Entrys",
  description: "An immutable audit log record capturing a governed action within the vault domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorHandle: str(),
    occurredAt: ts(),
    success: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVaultHasMember = defineLink({
  apiName: "vaultHasMember",
  one: {
    object: objSecretVault,
    metadata: {
      apiName: "memberRecords",
      displayName: "memberRecords",
      pluralDisplayName: "memberRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultMember,
    metadata: {
      apiName: "parentVault",
      displayName: "parentVault",
      pluralDisplayName: "parentVault",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberHoldsKey = defineLink({
  apiName: "memberHoldsKey",
  one: {
    object: objVaultMember,
    metadata: {
      apiName: "keyRecords",
      displayName: "keyRecords",
      pluralDisplayName: "keyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberKey,
    metadata: {
      apiName: "holderMember",
      displayName: "holderMember",
      pluralDisplayName: "holderMember",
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
      apiName: "secretRecords",
      displayName: "secretRecords",
      pluralDisplayName: "secretRecords",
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

export const linkVaultHasDeployment = defineLink({
  apiName: "vaultHasDeployment",
  one: {
    object: objSecretVault,
    metadata: {
      apiName: "deploymentRecords",
      displayName: "deploymentRecords",
      pluralDisplayName: "deploymentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultDeployment,
    metadata: {
      apiName: "parentVault",
      displayName: "parentVault",
      pluralDisplayName: "parentVault",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploymentProducedAudit = defineLink({
  apiName: "deploymentProducedAudit",
  one: {
    object: objVaultDeployment,
    metadata: {
      apiName: "auditRecords",
      displayName: "auditRecords",
      pluralDisplayName: "auditRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditEntry,
    metadata: {
      apiName: "sourceDeployment",
      displayName: "sourceDeployment",
      pluralDisplayName: "sourceDeployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiVaultToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiVaultGovernedRecords",
      displayName: "itonamiVaultGovernedRecords",
      pluralDisplayName: "itonamiVaultGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecretVault,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiVaultToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiVaultDomainItems",
      displayName: "itonamiVaultDomainItems",
      pluralDisplayName: "itonamiVaultDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecretVault,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionDeployVaultWorker = defineCreateObjectAction({
  objectType: objVaultDeployment,
  apiName: "deploy-vault-worker",
  displayName: "Deploy Vault Worker",
  description: "Creates a new VaultDeployment record and triggers deployment of the Cloudflare Worker to the specified target environment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentTarget: reqStr(),
    workerName: reqStr(),
    deployedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrollVaultMember = defineCreateObjectAction({
  objectType: objVaultMember,
  apiName: "enroll-vault-member",
  displayName: "Enroll Vault Member",
  description: "Enrolls a new participant into the vault by creating a VaultMember record and issuing an initial MemberKey.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberHandle: reqStr(),
    enrollmentTimestamp: reqTs(),
    keyRotationCount: reqInt(),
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
  description: "Sets the isLocked flag to true on the target SecretVault, preventing all secret read/write operations until unlocked.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vaultName: reqStr(),
    encryptionAlgorithm: reqStr(),
    isLocked: reqBool(),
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
  description: "Marks the target MemberKey as revoked, immediately invalidating the holder's vault access.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    keyFingerprint: reqStr(),
    issuedAt: reqTs(),
    expiresAt: reqTs(),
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
  description: "Increments the currentVersion of the target VaultSecret and re-encrypts the secret material with a fresh key.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    secretName: reqStr(),
    currentVersion: reqInt(),
    lastRotatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable audit record capturing the outcome of a governed vault action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorHandle: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
