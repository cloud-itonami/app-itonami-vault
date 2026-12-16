export const REPO_FULL_NAME = "cloud-itonami/app-itonami-vault" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-vault-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamivault" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiVault" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Vault Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Itonami secret vault platform covering vault lifecycle, member key management, secret rotation, deployment orchestration, and audit trail." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiVaultToRepositoryAnchor",
    "fromObject": "SecretVault",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiVaultToCanonicalParent",
    "fromObject": "SecretVault",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-vault-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SecretVault": "entityId",
  "VaultMember": "entityId",
  "MemberKey": "entityId",
  "VaultSecret": "entityId",
  "VaultDeployment": "entityId",
  "AuditEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "deploy-vault-worker": {
    "objectType": "VaultDeployment",
    "primaryKey": "entityId"
  },
  "enroll-vault-member": {
    "objectType": "VaultMember",
    "primaryKey": "entityId"
  },
  "lock-secret-vault": {
    "objectType": "SecretVault",
    "primaryKey": "entityId"
  },
  "revoke-member-key": {
    "objectType": "MemberKey",
    "primaryKey": "entityId"
  },
  "rotate-vault-secret": {
    "objectType": "VaultSecret",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
