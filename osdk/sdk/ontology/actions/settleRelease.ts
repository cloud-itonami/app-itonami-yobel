import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleRelease {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    creditorEnrollmentId: {
      displayName: 'CreditorEnrollmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    debtorEnrollmentId: {
      displayName: 'DebtorEnrollmentId';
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
    enrollmentId: {
      displayName: 'EnrollmentId';
      multiplicity: false;
      nullable: true;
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
    onChainTxHash: {
      displayName: 'OnChainTxHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    principalReduced: {
      displayName: 'PrincipalReduced';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    riteId: {
      displayName: 'RiteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    settlementId: {
      displayName: 'SettlementId';
      multiplicity: false;
      nullable: false;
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
   * Execute a debt-release settlement enforcing the one-way principal-reduction invariant.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creditorEnrollmentId: ActionParam.PrimitiveType<'string'>;

    readonly debtorEnrollmentId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrollmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly onChainTxHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly principalReduced?: ActionParam.PrimitiveType<'double'> | null;

    readonly riteId: ActionParam.PrimitiveType<'string'>;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly settlementId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute a debt-release settlement enforcing the one-way principal-reduction invariant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleRelease.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleRelease.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute a debt-release settlement enforcing the one-way principal-reduction invariant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} creditorEnrollmentId
 * @param {ActionParam.PrimitiveType<"string">} debtorEnrollmentId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [enrollmentId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [onChainTxHash]
 * @param {ActionParam.PrimitiveType<"double">} [principalReduced]
 * @param {ActionParam.PrimitiveType<"string">} riteId
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"string">} settlementId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleRelease extends ActionDefinition<settleRelease.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleRelease';
    description: 'Execute a debt-release settlement enforcing the one-way principal-reduction invariant.';
    displayName: 'Settle Release';
    modifiedEntities: {
      ReleaseSettlement: {
        created: true;
        modified: false;
      };
    };
    parameters: settleRelease.ParamsDefinition;
    rid: 'ri.action.settle-release';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-release';

    signatures: settleRelease.Signatures;
  };
  apiName: 'settleRelease';
  type: 'action';
  unsanitizedApiName: 'settle-release';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleRelease: settleRelease = {
  apiName: 'settleRelease',
  type: 'action',
  unsanitizedApiName: 'settle-release',
  osdkMetadata: $osdkMetadata,
};
