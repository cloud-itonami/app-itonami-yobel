import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enrollCreditor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    consentSignature: {
      displayName: 'ConsentSignature';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentWithdrawn: {
      displayName: 'ConsentWithdrawn';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    creditorAddress: {
      displayName: 'CreditorAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    creditorEnrollmentId: {
      displayName: 'CreditorEnrollmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enrolledAt: {
      displayName: 'EnrolledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    erc725Identity: {
      displayName: 'Erc725Identity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    riteId: {
      displayName: 'RiteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a creditor for participation in a debt-release rite, requiring EIP-712 signed consent and ERC-725 identity binding.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly consentSignature: ActionParam.PrimitiveType<'string'>;

    readonly consentWithdrawn?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creditorAddress: ActionParam.PrimitiveType<'string'>;

    readonly creditorEnrollmentId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrolledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly erc725Identity: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly riteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a creditor for participation in a debt-release rite, requiring EIP-712 signed consent and ERC-725 identity binding.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enrollCreditor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enrollCreditor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a creditor for participation in a debt-release rite, requiring EIP-712 signed consent and ERC-725 identity binding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} consentSignature
 * @param {ActionParam.PrimitiveType<"boolean">} [consentWithdrawn]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} creditorAddress
 * @param {ActionParam.PrimitiveType<"string">} creditorEnrollmentId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enrolledAt]
 * @param {ActionParam.PrimitiveType<"string">} erc725Identity
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [riteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enrollCreditor extends ActionDefinition<enrollCreditor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enrollCreditor';
    description: 'Registers a creditor for participation in a debt-release rite, requiring EIP-712 signed consent and ERC-725 identity binding.';
    displayName: 'Enroll Creditor';
    modifiedEntities: {
      CreditorEnrollment: {
        created: true;
        modified: false;
      };
    };
    parameters: enrollCreditor.ParamsDefinition;
    rid: 'ri.action.enroll-creditor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enroll-creditor';

    signatures: enrollCreditor.Signatures;
  };
  apiName: 'enrollCreditor';
  type: 'action';
  unsanitizedApiName: 'enroll-creditor';
  osdkMetadata: typeof $osdkMetadata;
}

export const enrollCreditor: enrollCreditor = {
  apiName: 'enrollCreditor',
  type: 'action',
  unsanitizedApiName: 'enroll-creditor',
  osdkMetadata: $osdkMetadata,
};
