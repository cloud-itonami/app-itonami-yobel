export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yobel" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yobel-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yobeldebtrelease" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYobel" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yobel Collective Debt-Release Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for voluntary Shmita/Jubilee-style debt-release rites requiring signed creditor consent, Council ratification, and one-way principal-reduction invariants." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "yobelDebtReleaseToRepositoryAnchor",
    "fromObject": "RiteDeclaration",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "yobelDebtReleaseToCanonicalParent",
    "fromObject": "RiteDeclaration",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 12 as const;
export const SDK_PACKAGE_NAME = "@itonami/yobel-debt-release-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RiteDeclaration": "riteId",
  "DebtorEnrollment": "debtorEnrollmentId",
  "CreditorEnrollment": "creditorEnrollmentId",
  "CouncilRatification": "ratificationId",
  "ReleaseSettlement": "settlementId",
  "AuditWitness": "witnessId"
} as const;
export const ACTION_BINDINGS = {
  "declare-rite": {
    "objectType": "RiteDeclaration",
    "primaryKey": "riteId"
  },
  "enroll-debtor": {
    "objectType": "DebtorEnrollment",
    "primaryKey": "debtorEnrollmentId"
  },
  "enroll-creditor": {
    "objectType": "CreditorEnrollment",
    "primaryKey": "creditorEnrollmentId"
  },
  "ratify-rite": {
    "objectType": "CouncilRatification",
    "primaryKey": "ratificationId"
  },
  "settle-release": {
    "objectType": "ReleaseSettlement",
    "primaryKey": "settlementId"
  },
  "witness-settlement": {
    "objectType": "AuditWitness",
    "primaryKey": "witnessId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
