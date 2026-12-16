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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    debtorEnrollmentId: {
      displayName: 'DebtorEnrollmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    irreversible: {
      displayName: 'Irreversible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reducedPrincipal: {
      displayName: 'ReducedPrincipal';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    registryTxHash: {
      displayName: 'RegistryTxHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: false;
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
   * Executes a one-way principal reduction for an enrolled debtor under a ratified rite, anchoring the release on the YobelReleaseRegistry.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly debtorEnrollmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly irreversible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly reducedPrincipal: ActionParam.PrimitiveType<'double'>;

    readonly registryTxHash: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly settledAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly settlementId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a one-way principal reduction for an enrolled debtor under a ratified rite, anchoring the release on the YobelReleaseRegistry.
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
 * Executes a one-way principal reduction for an enrolled debtor under a ratified rite, anchoring the release on the YobelReleaseRegistry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [debtorEnrollmentId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [irreversible]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} reducedPrincipal
 * @param {ActionParam.PrimitiveType<"string">} registryTxHash
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} settledAt
 * @param {ActionParam.PrimitiveType<"string">} settlementId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleRelease extends ActionDefinition<settleRelease.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleRelease';
    description: 'Executes a one-way principal reduction for an enrolled debtor under a ratified rite, anchoring the release on the YobelReleaseRegistry.';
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
