import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DebtorEnrollment } from './DebtorEnrollment.js';
import type { CreditorEnrollment } from './CreditorEnrollment.js';
import type { CouncilRatification } from './CouncilRatification.js';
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

export namespace RiteDeclaration {
  export type PropertyKeys =
    | 'createdAt'
    | 'declaredAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'jurisdictionCode'
    | 'ratificationThresholdMet'
    | 'ratified'
    | 'riteId'
    | 'riteType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly creditorEnrollments: CreditorEnrollment.ObjectSet;
    readonly debtorEnrollments: DebtorEnrollment.ObjectSet;
    readonly ratifications: CouncilRatification.ObjectSet;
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
     *   display name: 'DeclaredAt'
     */
    readonly declaredAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RatificationThresholdMet'
     */
    readonly ratificationThresholdMet: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Ratified'
     */
    readonly ratified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiteId'
     */
    readonly riteId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RiteType'
     */
    readonly riteType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RiteDeclaration, RiteDeclaration.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RiteDeclaration.Props = keyof RiteDeclaration.Props,
  > = $Osdk.Instance<RiteDeclaration, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RiteDeclaration.Props = keyof RiteDeclaration.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RiteDeclaration extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RiteDeclaration';
  primaryKeyApiName: 'riteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RiteDeclaration.ObjectSet;
    props: RiteDeclaration.Props;
    linksType: RiteDeclaration.Links;
    strictProps: RiteDeclaration.StrictProps;
    requiredProps: 'riteId';
    apiName: 'RiteDeclaration';
    description: 'A formal declaration initiating a Shmita or Jubilee debt-release rite cycle, carrying jurisdictional and temporal parameters.';
    displayName: 'Rite Declaration';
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
      creditorEnrollments: $ObjectMetadata.Link<CreditorEnrollment, true>;
      debtorEnrollments: $ObjectMetadata.Link<DebtorEnrollment, true>;
      ratifications: $ObjectMetadata.Link<CouncilRatification, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'riteId';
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
       *   display name: 'DeclaredAt'
       */
      declaredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RatificationThresholdMet'
       */
      ratificationThresholdMet: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Ratified'
       */
      ratified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiteId'
       */
      riteId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiteType'
       */
      riteType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RiteDeclaration';
    status: 'ACTIVE';
    titleProperty: 'riteId';
    type: 'object';
    visibility: undefined;
  };
}

export const RiteDeclaration = {
  type: 'object',
  apiName: 'RiteDeclaration',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'riteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RiteDeclaration',
  },
} satisfies RiteDeclaration & { internalDoNotUseMetadata: { rid: string } } as RiteDeclaration;
