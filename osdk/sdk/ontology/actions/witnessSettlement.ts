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
    attestationSignature: {
      displayName: 'AttestationSignature';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    attestedAt: {
      displayName: 'AttestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    compliant: {
      displayName: 'Compliant';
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
    witnessAddress: {
      displayName: 'WitnessAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    witnessId: {
      displayName: 'WitnessId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record an immutable audit attestation for a completed release settlement.
   */
  export interface Params {
    readonly attestationSignature: ActionParam.PrimitiveType<'string'>;

    readonly attestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly compliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly settlementId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly witnessAddress: ActionParam.PrimitiveType<'string'>;

    readonly witnessId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an immutable audit attestation for a completed release settlement.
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
 * Record an immutable audit attestation for a completed release settlement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationSignature
 * @param {ActionParam.PrimitiveType<"timestamp">} [attestedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [compliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} settlementId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} witnessAddress
 * @param {ActionParam.PrimitiveType<"string">} witnessId
 */
export interface witnessSettlement extends ActionDefinition<witnessSettlement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'witnessSettlement';
    description: 'Record an immutable audit attestation for a completed release settlement.';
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
