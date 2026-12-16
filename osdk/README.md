<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-yobel — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-yobel-v1`
- **Display Name**: Yobel Collective Debt-Release Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `yobelDebtReleaseToRepositoryAnchor` -> `gov.RepositoryAnchor`, `yobelDebtReleaseToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 12 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `RiteDeclaration` (PK: `riteId`) — A formal declaration initiating a Shmita or Jubilee debt-release rite cycle, binding jurisdiction and rite type to a specific calendar year.
- `DebtorEnrollment` (PK: `debtorEnrollmentId`) — An enrollment record for a debtor seeking debt release under a declared rite, carrying signed consent and principal-reduction eligibility.
- `CreditorEnrollment` (PK: `creditorEnrollmentId`) — An enrollment record for a creditor who has signed consent to participate in a debt-release rite.
- `CouncilRatification` (PK: `ratificationId`) — A governance record capturing Council ratification of a rite declaration, including threshold validation and jurisdictional eligibility.
- `ReleaseSettlement` (PK: `settlementId`) — A settlement record executing the one-way principal reduction for a debtor under a ratified rite, with on-chain registry anchoring.
- `AuditWitness` (PK: `witnessId`) — An immutable audit witness record attesting to the integrity of a rite lifecycle, capturing validation digests and execution-mode posture.
