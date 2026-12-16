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
    ratificationId: {
      displayName: 'RatificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ratifiedAt: {
      displayName: 'RatifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ratifyingMembers: {
      displayName: 'RatifyingMembers';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    ritesCount: {
      displayName: 'RitesCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    thresholdMet: {
      displayName: 'ThresholdMet';
      multiplicity: false;
      nullable: false;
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
   * Records Council ratification of a rite declaration, validating that the minimum threshold of ratifying votes has been met.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly ratificationId: ActionParam.PrimitiveType<'string'>;

    readonly ratifiedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ratifyingMembers?: ActionParam.PrimitiveType<'integer'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly riteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ritesCount: ActionParam.PrimitiveType<'integer'>;

    readonly thresholdMet: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records Council ratification of a rite declaration, validating that the minimum threshold of ratifying votes has been met.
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
 * Records Council ratification of a rite declaration, validating that the minimum threshold of ratifying votes has been met.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} ratificationId
 * @param {ActionParam.PrimitiveType<"timestamp">} ratifiedAt
 * @param {ActionParam.PrimitiveType<"integer">} [ratifyingMembers]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [riteId]
 * @param {ActionParam.PrimitiveType<"integer">} ritesCount
 * @param {ActionParam.PrimitiveType<"boolean">} thresholdMet
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ratifyRite extends ActionDefinition<ratifyRite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ratifyRite';
    description: 'Records Council ratification of a rite declaration, validating that the minimum threshold of ratifying votes has been met.';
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
