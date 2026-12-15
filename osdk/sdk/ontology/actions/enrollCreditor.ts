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
    consentSignature: {
      displayName: 'ConsentSignature';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentSignedAt: {
      displayName: 'ConsentSignedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    eligibleByRiteType: {
      displayName: 'EligibleByRiteType';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Register a creditor with signed consent for debt release under the declared rite.
   */
  export interface Params {
    readonly consentSignature: ActionParam.PrimitiveType<'string'>;

    readonly consentSignedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creditorAddress: ActionParam.PrimitiveType<'string'>;

    readonly creditorEnrollmentId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eligibleByRiteType?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly erc725IdentityHash: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly riteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a creditor with signed consent for debt release under the declared rite.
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
 * Register a creditor with signed consent for debt release under the declared rite.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consentSignature
 * @param {ActionParam.PrimitiveType<"timestamp">} [consentSignedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} creditorAddress
 * @param {ActionParam.PrimitiveType<"string">} creditorEnrollmentId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [eligibleByRiteType]
 * @param {ActionParam.PrimitiveType<"string">} erc725IdentityHash
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [riteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enrollCreditor extends ActionDefinition<enrollCreditor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enrollCreditor';
    description: 'Register a creditor with signed consent for debt release under the declared rite.';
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
