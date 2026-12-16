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

export const objRiteDeclaration = defineObject({
  apiName: "RiteDeclaration",
  displayName: "Rite Declaration",
  pluralDisplayName: "Rite Declarations",
  description: "A formal declaration initiating a Shmita or Jubilee debt-release rite cycle, binding jurisdiction and rite type to a specific calendar year.",
  primaryKeyPropertyApiName: "riteId",
  titlePropertyApiName: "riteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    riteId: str(),
    riteType: str(),
    jurisdiction: str(),
    calendarYear: int(),
    declaredAt: ts(),
    ratified: bool(),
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

export const objDebtorEnrollment = defineObject({
  apiName: "DebtorEnrollment",
  displayName: "Debtor Enrollment",
  pluralDisplayName: "Debtor Enrollments",
  description: "An enrollment record for a debtor seeking debt release under a declared rite, carrying signed consent and principal-reduction eligibility.",
  primaryKeyPropertyApiName: "debtorEnrollmentId",
  titlePropertyApiName: "debtorEnrollmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    debtorEnrollmentId: str(),
    debtorAddress: str(),
    erc725Identity: str(),
    principalAmount: dbl(),
    consentSignature: str(),
    enrolledAt: ts(),
    riteId: str(),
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

export const objCreditorEnrollment = defineObject({
  apiName: "CreditorEnrollment",
  displayName: "Creditor Enrollment",
  pluralDisplayName: "Creditor Enrollments",
  description: "An enrollment record for a creditor who has signed consent to participate in a debt-release rite.",
  primaryKeyPropertyApiName: "creditorEnrollmentId",
  titlePropertyApiName: "creditorEnrollmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    creditorEnrollmentId: str(),
    creditorAddress: str(),
    erc725Identity: str(),
    consentSignature: str(),
    enrolledAt: ts(),
    consentWithdrawn: bool(),
    riteId: str(),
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

export const objCouncilRatification = defineObject({
  apiName: "CouncilRatification",
  displayName: "Council Ratification",
  pluralDisplayName: "Council Ratifications",
  description: "A governance record capturing Council ratification of a rite declaration, including threshold validation and jurisdictional eligibility.",
  primaryKeyPropertyApiName: "ratificationId",
  titlePropertyApiName: "ratificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ratificationId: str(),
    ritesCount: int(),
    thresholdMet: bool(),
    ratifiedAt: ts(),
    ratifyingMembers: int(),
    riteId: str(),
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

export const objReleaseSettlement = defineObject({
  apiName: "ReleaseSettlement",
  displayName: "Release Settlement",
  pluralDisplayName: "Release Settlements",
  description: "A settlement record executing the one-way principal reduction for a debtor under a ratified rite, with on-chain registry anchoring.",
  primaryKeyPropertyApiName: "settlementId",
  titlePropertyApiName: "settlementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    settlementId: str(),
    reducedPrincipal: dbl(),
    registryTxHash: str(),
    settledAt: ts(),
    irreversible: bool(),
    debtorEnrollmentId: str(),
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

export const objAuditWitness = defineObject({
  apiName: "AuditWitness",
  displayName: "Audit Witness",
  pluralDisplayName: "Audit Witnesses",
  description: "An immutable audit witness record attesting to the integrity of a rite lifecycle, capturing validation digests and execution-mode posture.",
  primaryKeyPropertyApiName: "witnessId",
  titlePropertyApiName: "witnessId",
  implementsInterfaces: interfaceMapping,
  properties: {
    witnessId: str(),
    witnessedAt: ts(),
    statusLabel: str(),
    domainRef: str(),
    settlementId: str(),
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

export const linkRitesCoverDebtors = defineLink({
  apiName: "ritesCoverDebtors",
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
      apiName: "rites",
      displayName: "rites",
      pluralDisplayName: "rites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "riteId",
});

export const linkRitesCoverCreditors = defineLink({
  apiName: "ritesCoverCreditors",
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
      apiName: "rites",
      displayName: "rites",
      pluralDisplayName: "rites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "riteId",
});

export const linkRitesRatifiedBy = defineLink({
  apiName: "ritesRatifiedBy",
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
      apiName: "rites",
      displayName: "rites",
      pluralDisplayName: "rites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "riteId",
});

export const linkDebtorSettledBy = defineLink({
  apiName: "debtorSettledBy",
  one: {
    object: objDebtorEnrollment,
    metadata: {
      apiName: "settlements",
      displayName: "settlements",
      pluralDisplayName: "settlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReleaseSettlement,
    metadata: {
      apiName: "debtor",
      displayName: "debtor",
      pluralDisplayName: "debtor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "debtorEnrollmentId",
});

export const linkSettlementWitnessedBy = defineLink({
  apiName: "settlementWitnessedBy",
  one: {
    object: objReleaseSettlement,
    metadata: {
      apiName: "witnesses",
      displayName: "witnesses",
      pluralDisplayName: "witnesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditWitness,
    metadata: {
      apiName: "settlement",
      displayName: "settlement",
      pluralDisplayName: "settlement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "settlementId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "yobelDebtReleaseToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "yobelDebtReleaseGovernedRecords",
      displayName: "yobelDebtReleaseGovernedRecords",
      pluralDisplayName: "yobelDebtReleaseGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRiteDeclaration,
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
  apiName: "yobelDebtReleaseToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "yobelDebtReleaseDomainItems",
      displayName: "yobelDebtReleaseDomainItems",
      pluralDisplayName: "yobelDebtReleaseDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRiteDeclaration,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionDeclareRite = defineCreateObjectAction({
  objectType: objRiteDeclaration,
  apiName: "declare-rite",
  displayName: "Declare Rite",
  description: "Creates a new RiteDeclaration record initiating a Shmita or Jubilee debt-release cycle for a specified jurisdiction and calendar year.",
  status: "active",
  parameterConfiguration: {
    riteId: reqStr(),
    riteType: reqStr(),
    jurisdiction: reqStr(),
    calendarYear: reqInt(),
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
  description: "Registers a debtor for debt release under a declared rite, requiring EIP-712 signed consent and ERC-725 identity binding.",
  status: "active",
  parameterConfiguration: {
    debtorEnrollmentId: reqStr(),
    debtorAddress: reqStr(),
    erc725Identity: reqStr(),
    principalAmount: reqDbl(),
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
  description: "Registers a creditor for participation in a debt-release rite, requiring EIP-712 signed consent and ERC-725 identity binding.",
  status: "active",
  parameterConfiguration: {
    creditorEnrollmentId: reqStr(),
    creditorAddress: reqStr(),
    erc725Identity: reqStr(),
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
  description: "Records Council ratification of a rite declaration, validating that the minimum threshold of ratifying votes has been met.",
  status: "active",
  parameterConfiguration: {
    ratificationId: reqStr(),
    ritesCount: reqInt(),
    thresholdMet: reqBool(),
    ratifiedAt: reqTs(),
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
  description: "Executes a one-way principal reduction for an enrolled debtor under a ratified rite, anchoring the release on the YobelReleaseRegistry.",
  status: "active",
  parameterConfiguration: {
    settlementId: reqStr(),
    reducedPrincipal: reqDbl(),
    registryTxHash: reqStr(),
    settledAt: reqTs(),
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
  description: "Creates an immutable audit witness record attesting to the integrity of a settlement, capturing the validation digest and execution-mode posture.",
  status: "active",
  parameterConfiguration: {
    witnessId: reqStr(),
    witnessedAt: reqTs(),
    statusLabel: reqStr(),
    domainRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
