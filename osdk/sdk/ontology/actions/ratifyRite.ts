import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ratifyRite {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    ratificationId: {
      displayName: 'RatificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ratifiedAt: {
      displayName: 'RatifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ratifyingMembers: {
      displayName: 'RatifyingMembers';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    requiredThreshold: {
      displayName: 'RequiredThreshold';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    riteId: {
      displayName: 'RiteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxWarningIssued: {
      displayName: 'TaxWarningIssued';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Record Council ratification of a rite declaration, evaluating threshold and tax warnings.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ratificationId: ActionParam.PrimitiveType<'string'>;

    readonly ratifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ratifyingMembers: ActionParam.PrimitiveType<'integer'>;

    readonly requiredThreshold: ActionParam.PrimitiveType<'integer'>;

    readonly riteId: ActionParam.PrimitiveType<'string'>;

    readonly taxWarningIssued?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record Council ratification of a rite declaration, evaluating threshold and tax warnings.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ratifyRite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ratifyRite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record Council ratification of a rite declaration, evaluating threshold and tax warnings.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ratificationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [ratifiedAt]
 * @param {ActionParam.PrimitiveType<"integer">} ratifyingMembers
 * @param {ActionParam.PrimitiveType<"integer">} requiredThreshold
 * @param {ActionParam.PrimitiveType<"string">} riteId
 * @param {ActionParam.PrimitiveType<"boolean">} [taxWarningIssued]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ratifyRite extends ActionDefinition<ratifyRite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ratifyRite';
    description: 'Record Council ratification of a rite declaration, evaluating threshold and tax warnings.';
    displayName: 'Ratify Rite';
    modifiedEntities: {
      CouncilRatification: {
        created: true;
        modified: false;
      };
    };
    parameters: ratifyRite.ParamsDefinition;
    rid: 'ri.action.ratify-rite';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ratify-rite';

    signatures: ratifyRite.Signatures;
  };
  apiName: 'ratifyRite';
  type: 'action';
  unsanitizedApiName: 'ratify-rite';
  osdkMetadata: typeof $osdkMetadata;
}

export const ratifyRite: ratifyRite = {
  apiName: 'ratifyRite',
  type: 'action',
  unsanitizedApiName: 'ratify-rite',
  osdkMetadata: $osdkMetadata,
};
