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
  description: "Common governed interface for cloud-itonami/app-itonami-yobel under ADR-2608130100 and ADR-0093.",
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

export const objRiteDeclaration = defineObject({
  apiName: "RiteDeclaration",
  displayName: "Rite Declaration",
  pluralDisplayName: "Rite Declarations",
  description: "A formal declaration initiating a Shmita or Jubilee debt-release rite cycle, carrying jurisdictional and temporal parameters.",
  primaryKeyPropertyApiName: "riteId",
  titlePropertyApiName: "riteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    riteId: str(),
    riteType: str(),
    jurisdictionCode: str(),
    declaredAt: ts(),
    ratified: bool(),
    ratificationThresholdMet: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDebtorEnrollment = defineObject({
  apiName: "DebtorEnrollment",
  displayName: "Debtor Enrollment",
  pluralDisplayName: "Debtor Enrollments",
  description: "An enrollment record for a debtor participating in a debt-release rite, capturing identity and outstanding obligation state.",
  primaryKeyPropertyApiName: "enrollmentId",
  titlePropertyApiName: "enrollmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    enrollmentId: str(),
    debtorAddress: str(),
    erc725IdentityHash: str(),
    outstandingPrincipal: dbl(),
    enrolledAt: ts(),
    consentSigned: bool(),
    riteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCreditorEnrollment = defineObject({
  apiName: "CreditorEnrollment",
  displayName: "Creditor Enrollment",
  pluralDisplayName: "Creditor Enrollments",
  description: "An enrollment record for a creditor consenting to debt release, with signed attestation and jurisdictional eligibility.",
  primaryKeyPropertyApiName: "creditorEnrollmentId",
  titlePropertyApiName: "creditorEnrollmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    creditorEnrollmentId: str(),
    creditorAddress: str(),
    erc725IdentityHash: str(),
    consentSignature: str(),
    consentSignedAt: ts(),
    eligibleByRiteType: bool(),
    riteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReleaseSettlement = defineObject({
  apiName: "ReleaseSettlement",
  displayName: "Release Settlement",
  pluralDisplayName: "Release Settlements",
  description: "A settlement record capturing the outcome of a debt-release event, enforcing the one-way principal-reduction invariant.",
  primaryKeyPropertyApiName: "settlementId",
  titlePropertyApiName: "settlementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    settlementId: str(),
    riteId: str(),
    debtorEnrollmentId: str(),
    creditorEnrollmentId: str(),
    principalReduced: dbl(),
    settledAt: ts(),
    onChainTxHash: str(),
    enrollmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditWitness = defineObject({
  apiName: "AuditWitness",
  displayName: "Audit Witness",
  pluralDisplayName: "Audit Witnesses",
  description: "An immutable audit witness record attesting to the correctness and governance compliance of a release settlement.",
  primaryKeyPropertyApiName: "witnessId",
  titlePropertyApiName: "witnessId",
  implementsInterfaces: interfaceMapping,
  properties: {
    witnessId: str(),
    settlementId: str(),
    witnessAddress: str(),
    attestationSignature: str(),
    attestedAt: ts(),
    compliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCouncilRatification = defineObject({
  apiName: "CouncilRatification",
  displayName: "Council Ratification",
  pluralDisplayName: "Council Ratifications",
  description: "A governance record capturing Council ratification of a rite declaration, including threshold evaluation and jurisdictional tax warnings.",
  primaryKeyPropertyApiName: "ratificationId",
  titlePropertyApiName: "ratificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ratificationId: str(),
    riteId: str(),
    ratifyingMembers: int(),
    requiredThreshold: int(),
    taxWarningIssued: bool(),
    ratifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRiteHasDebtorEnrollment = defineLink({
  apiName: "riteHasDebtorEnrollment",
  one: {
    object: objRiteDeclaration,
    metadata: {
      apiName: "debtorEnrollments",
      displayName: "debtorEnrollments",
      pluralDisplayName: "debtorEnrollments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDebtorEnrollment,
    metadata: {
      apiName: "riteDeclaration",
      displayName: "riteDeclaration",
      pluralDisplayName: "riteDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "riteId",
});

export const linkRiteHasCreditorEnrollment = defineLink({
  apiName: "riteHasCreditorEnrollment",
  one: {
    object: objRiteDeclaration,
    metadata: {
      apiName: "creditorEnrollments",
      displayName: "creditorEnrollments",
      pluralDisplayName: "creditorEnrollments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCreditorEnrollment,
    metadata: {
      apiName: "riteDeclaration",
      displayName: "riteDeclaration",
      pluralDisplayName: "riteDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "riteId",
});

export const linkDebtorEnrollmentHasReleaseSettlement = defineLink({
  apiName: "debtorEnrollmentHasReleaseSettlement",
  one: {
    object: objDebtorEnrollment,
    metadata: {
      apiName: "releaseSettlements",
      displayName: "releaseSettlements",
      pluralDisplayName: "releaseSettlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReleaseSettlement,
    metadata: {
      apiName: "debtorEnrollment",
      displayName: "debtorEnrollment",
      pluralDisplayName: "debtorEnrollment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "enrollmentId",
});

export const linkReleaseSettlementHasAuditWitness = defineLink({
  apiName: "releaseSettlementHasAuditWitness",
  one: {
    object: objReleaseSettlement,
    metadata: {
      apiName: "auditWitnesses",
      displayName: "auditWitnesses",
      pluralDisplayName: "auditWitnesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditWitness,
    metadata: {
      apiName: "releaseSettlement",
      displayName: "releaseSettlement",
      pluralDisplayName: "releaseSettlement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "settlementId",
});

export const linkRiteDeclarationHasCouncilRatification = defineLink({
  apiName: "riteDeclarationHasCouncilRatification",
  one: {
    object: objRiteDeclaration,
    metadata: {
      apiName: "ratifications",
      displayName: "ratifications",
      pluralDisplayName: "ratifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCouncilRatification,
    metadata: {
      apiName: "riteDeclaration",
      displayName: "riteDeclaration",
      pluralDisplayName: "riteDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "riteId",
});

export const actionDeclareRite = defineCreateObjectAction({
  objectType: objRiteDeclaration,
  apiName: "declare-rite",
  displayName: "Declare Rite",
  description: "Initiate a new Shmita or Jubilee debt-release rite declaration with jurisdictional parameters.",
  status: "active",
  parameterConfiguration: {
    riteId: reqStr(),
    riteType: reqStr(),
    jurisdictionCode: reqStr(),
    declaredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrollDebtor = defineCreateObjectAction({
  objectType: objDebtorEnrollment,
  apiName: "enroll-debtor",
  displayName: "Enroll Debtor",
  description: "Register a debtor for participation in a declared rite with EIP-712 consent signing.",
  status: "active",
  parameterConfiguration: {
    enrollmentId: reqStr(),
    debtorAddress: reqStr(),
    erc725IdentityHash: reqStr(),
    outstandingPrincipal: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrollCreditor = defineCreateObjectAction({
  objectType: objCreditorEnrollment,
  apiName: "enroll-creditor",
  displayName: "Enroll Creditor",
  description: "Register a creditor with signed consent for debt release under the declared rite.",
  status: "active",
  parameterConfiguration: {
    creditorEnrollmentId: reqStr(),
    creditorAddress: reqStr(),
    erc725IdentityHash: reqStr(),
    consentSignature: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRatifyRite = defineCreateObjectAction({
  objectType: objCouncilRatification,
  apiName: "ratify-rite",
  displayName: "Ratify Rite",
  description: "Record Council ratification of a rite declaration, evaluating threshold and tax warnings.",
  status: "active",
  parameterConfiguration: {
    ratificationId: reqStr(),
    riteId: reqStr(),
    ratifyingMembers: reqInt(),
    requiredThreshold: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleRelease = defineCreateObjectAction({
  objectType: objReleaseSettlement,
  apiName: "settle-release",
  displayName: "Settle Release",
  description: "Execute a debt-release settlement enforcing the one-way principal-reduction invariant.",
  status: "active",
  parameterConfiguration: {
    settlementId: reqStr(),
    riteId: reqStr(),
    debtorEnrollmentId: reqStr(),
    creditorEnrollmentId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionWitnessSettlement = defineCreateObjectAction({
  objectType: objAuditWitness,
  apiName: "witness-settlement",
  displayName: "Witness Settlement",
  description: "Record an immutable audit attestation for a completed release settlement.",
  status: "active",
  parameterConfiguration: {
    witnessId: reqStr(),
    settlementId: reqStr(),
    witnessAddress: reqStr(),
    attestationSignature: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
