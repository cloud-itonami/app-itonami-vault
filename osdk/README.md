<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-vault — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-vault-v1`
- **Display Name**: Itonami Vault Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiVaultToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiVaultToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SecretVault` (PK: `entityId`) — A governed secret vault instance that stores encrypted secrets and enforces access policy.
- `VaultMember` (PK: `entityId`) — An enrolled participant who holds a cryptographic key granting access to a secret vault.
- `MemberKey` (PK: `entityId`) — A cryptographic key record bound to a vault member, used for envelope encryption and attestation.
- `VaultSecret` (PK: `entityId`) — An encrypted secret record stored within a vault, with versioning and rotation metadata.
- `VaultDeployment` (PK: `entityId`) — A deployment record tracking the lifecycle of a vault worker instance across environments.
- `AuditEntry` (PK: `entityId`) — An immutable audit log record capturing a governed action within the vault domain.
