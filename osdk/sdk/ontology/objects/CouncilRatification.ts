import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RiteDeclaration } from './RiteDeclaration.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CouncilRatification {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ratificationId'
    | 'ratifiedAt'
    | 'ratifyingMembers'
    | 'requiredThreshold'
    | 'riteId'
    | 'taxWarningIssued'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly riteDeclaration: $SingleLinkAccessor<RiteDeclaration>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RatificationId'
     */
    readonly ratificationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RatifiedAt'
     */
    readonly ratifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RatifyingMembers'
     */
    readonly ratifyingMembers: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiredThreshold'
     */
    readonly requiredThreshold: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiteId'
     */
    readonly riteId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaxWarningIssued'
     */
    readonly taxWarningIssued: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CouncilRatification, CouncilRatification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CouncilRatification.Props = keyof CouncilRatification.Props,
  > = $Osdk.Instance<CouncilRatification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CouncilRatification.Props = keyof CouncilRatification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CouncilRatification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CouncilRatification';
  primaryKeyApiName: 'ratificationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CouncilRatification.ObjectSet;
    props: CouncilRatification.Props;
    linksType: CouncilRatification.Links;
    strictProps: CouncilRatification.StrictProps;
    requiredProps: 'ratificationId';
    apiName: 'CouncilRatification';
    description: 'A governance record capturing Council ratification of a rite declaration, including threshold evaluation and jurisdictional tax warnings.';
    displayName: 'Council Ratification';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      riteDeclaration: $ObjectMetadata.Link<RiteDeclaration, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'ratificationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RatificationId'
       */
      ratificationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RatifiedAt'
       */
      ratifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RatifyingMembers'
       */
      ratifyingMembers: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiredThreshold'
       */
      requiredThreshold: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiteId'
       */
      riteId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxWarningIssued'
       */
      taxWarningIssued: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CouncilRatification';
    status: 'ACTIVE';
    titleProperty: 'ratificationId';
    type: 'object';
    visibility: undefined;
  };
}

export const CouncilRatification = {
  type: 'object',
  apiName: 'CouncilRatification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'ratificationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CouncilRatification',
  },
} satisfies CouncilRatification & { internalDoNotUseMetadata: { rid: string } } as CouncilRatification;
