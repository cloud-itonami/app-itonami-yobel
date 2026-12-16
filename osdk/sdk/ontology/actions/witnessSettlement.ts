import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace witnessSettlement {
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
    domainRef: {
      displayName: 'DomainRef';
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
    settlementId: {
      displayName: 'SettlementId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    statusLabel: {
      displayName: 'StatusLabel';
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
    witnessedAt: {
      displayName: 'WitnessedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    witnessId: {
      displayName: 'WitnessId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates an immutable audit witness record attesting to the integrity of a settlement, capturing the validation digest and execution-mode posture.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domainRef: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly settlementId?: ActionParam.PrimitiveType<'string'> | null;

    readonly statusLabel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly witnessedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly witnessId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an immutable audit witness record attesting to the integrity of a settlement, capturing the validation digest and execution-mode posture.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: witnessSettlement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<witnessSettlement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates an immutable audit witness record attesting to the integrity of a settlement, capturing the validation digest and execution-mode posture.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} domainRef
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [settlementId]
 * @param {ActionParam.PrimitiveType<"string">} statusLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} witnessedAt
 * @param {ActionParam.PrimitiveType<"string">} witnessId
 */
export interface witnessSettlement extends ActionDefinition<witnessSettlement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'witnessSettlement';
    description: 'Creates an immutable audit witness record attesting to the integrity of a settlement, capturing the validation digest and execution-mode posture.';
    displayName: 'Witness Settlement';
    modifiedEntities: {
      AuditWitness: {
        created: true;
        modified: false;
      };
    };
    parameters: witnessSettlement.ParamsDefinition;
    rid: 'ri.action.witness-settlement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'witness-settlement';

    signatures: witnessSettlement.Signatures;
  };
  apiName: 'witnessSettlement';
  type: 'action';
  unsanitizedApiName: 'witness-settlement';
  osdkMetadata: typeof $osdkMetadata;
}

export const witnessSettlement: witnessSettlement = {
  apiName: 'witnessSettlement',
  type: 'action',
  unsanitizedApiName: 'witness-settlement',
  osdkMetadata: $osdkMetadata,
};
