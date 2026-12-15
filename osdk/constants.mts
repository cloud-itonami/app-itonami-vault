export const REPO_FULL_NAME = "cloud-itonami/app-itonami-vault" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-vault-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamivault" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiVault" as const;
export const ONTOLOGY_DISPLAY_NAME = "Etzhayyim Vault Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Etzhayyim encrypted secret vault service, modeling members, vaults, secrets, cryptographic keys, and audit trails within the Itonami platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-vault-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VaultMember": "entityId",
  "SecretVault": "entityId",
  "VaultSecret": "entityId",
  "MemberKey": "entityId",
  "AuditEntry": "entityId",
  "VaultDeployment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "enroll-vault-member": {
    "objectType": "VaultMember",
    "primaryKey": "entityId"
  },
  "rotate-vault-secret": {
    "objectType": "VaultSecret",
    "primaryKey": "entityId"
  },
  "revoke-member-key": {
    "objectType": "MemberKey",
    "primaryKey": "entityId"
  },
  "lock-secret-vault": {
    "objectType": "SecretVault",
    "primaryKey": "entityId"
  },
  "deploy-vault-worker": {
    "objectType": "VaultDeployment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
