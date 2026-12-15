import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enrollDebtor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentSigned: {
      displayName: 'ConsentSigned';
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
    debtorAddress: {
      displayName: 'DebtorAddress';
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
    enrollmentId: {
      displayName: 'EnrollmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    erc725IdentityHash: {
      displayName: 'Erc725IdentityHash';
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
    outstandingPrincipal: {
      displayName: 'OutstandingPrincipal';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Register a debtor for participation in a declared rite with EIP-712 consent signing.
   */
  export interface Params {
    readonly consentSigned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly debtorAddress: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrolledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly enrollmentId: ActionParam.PrimitiveType<'string'>;

    readonly erc725IdentityHash: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly outstandingPrincipal: ActionParam.PrimitiveType<'double'>;

    readonly riteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a debtor for participation in a declared rite with EIP-712 consent signing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enrollDebtor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enrollDebtor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a debtor for participation in a declared rite with EIP-712 consent signing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [consentSigned]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} debtorAddress
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enrolledAt]
 * @param {ActionParam.PrimitiveType<"string">} enrollmentId
 * @param {ActionParam.PrimitiveType<"string">} erc725IdentityHash
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} outstandingPrincipal
 * @param {ActionParam.PrimitiveType<"string">} [riteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enrollDebtor extends ActionDefinition<enrollDebtor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enrollDebtor';
    description: 'Register a debtor for participation in a declared rite with EIP-712 consent signing.';
    displayName: 'Enroll Debtor';
    modifiedEntities: {
      DebtorEnrollment: {
        created: true;
        modified: false;
      };
    };
    parameters: enrollDebtor.ParamsDefinition;
    rid: 'ri.action.enroll-debtor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enroll-debtor';

    signatures: enrollDebtor.Signatures;
  };
  apiName: 'enrollDebtor';
  type: 'action';
  unsanitizedApiName: 'enroll-debtor';
  osdkMetadata: typeof $osdkMetadata;
}

export const enrollDebtor: enrollDebtor = {
  apiName: 'enrollDebtor',
  type: 'action',
  unsanitizedApiName: 'enroll-debtor',
  osdkMetadata: $osdkMetadata,
};
