export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yobel" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yobel-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yobeldebtrelease" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYobel" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yobel Collective Debt-Release Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for voluntary Shmita/Jubilee-style collective debt-release rites requiring signed creditor consent, Council ratification, and a one-way principal-reduction invariant." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "DebtorEnrollment": "enrollmentId",
  "CreditorEnrollment": "creditorEnrollmentId",
  "ReleaseSettlement": "settlementId",
  "AuditWitness": "witnessId",
  "CouncilRatification": "ratificationId"
} as const;
export const ACTION_BINDINGS = {
  "declare-rite": {
    "objectType": "RiteDeclaration",
    "primaryKey": "riteId"
  },
  "enroll-debtor": {
    "objectType": "DebtorEnrollment",
    "primaryKey": "enrollmentId"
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
