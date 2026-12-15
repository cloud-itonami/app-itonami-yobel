import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RiteDeclaration } from './RiteDeclaration.js';
import type { ReleaseSettlement } from './ReleaseSettlement.js';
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

export namespace DebtorEnrollment {
  export type PropertyKeys =
    | 'consentSigned'
    | 'createdAt'
    | 'debtorAddress'
    | 'egressPermitted'
    | 'enrolledAt'
    | 'enrollmentId'
    | 'erc725IdentityHash'
    | 'executionMode'
    | 'governanceStatus'
    | 'outstandingPrincipal'
    | 'riteId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly releaseSettlements: ReleaseSettlement.ObjectSet;
    readonly riteDeclaration: $SingleLinkAccessor<RiteDeclaration>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConsentSigned'
     */
    readonly consentSigned: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DebtorAddress'
     */
    readonly debtorAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnrolledAt'
     */
    readonly enrolledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnrollmentId'
     */
    readonly enrollmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Erc725IdentityHash'
     */
    readonly erc725IdentityHash: $PropType['string'] | undefined;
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
     *   display name: 'OutstandingPrincipal'
     */
    readonly outstandingPrincipal: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiteId'
     */
    readonly riteId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DebtorEnrollment, DebtorEnrollment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DebtorEnrollment.Props = keyof DebtorEnrollment.Props,
  > = $Osdk.Instance<DebtorEnrollment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DebtorEnrollment.Props = keyof DebtorEnrollment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DebtorEnrollment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DebtorEnrollment';
  primaryKeyApiName: 'enrollmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DebtorEnrollment.ObjectSet;
    props: DebtorEnrollment.Props;
    linksType: DebtorEnrollment.Links;
    strictProps: DebtorEnrollment.StrictProps;
    requiredProps: 'enrollmentId';
    apiName: 'DebtorEnrollment';
    description: 'An enrollment record for a debtor participating in a debt-release rite, capturing identity and outstanding obligation state.';
    displayName: 'Debtor Enrollment';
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
      releaseSettlements: $ObjectMetadata.Link<ReleaseSettlement, true>;
      riteDeclaration: $ObjectMetadata.Link<RiteDeclaration, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'enrollmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConsentSigned'
       */
      consentSigned: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DebtorAddress'
       */
      debtorAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnrolledAt'
       */
      enrolledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnrollmentId'
       */
      enrollmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Erc725IdentityHash'
       */
      erc725IdentityHash: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OutstandingPrincipal'
       */
      outstandingPrincipal: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiteId'
       */
      riteId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.DebtorEnrollment';
    status: 'ACTIVE';
    titleProperty: 'enrollmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const DebtorEnrollment = {
  type: 'object',
  apiName: 'DebtorEnrollment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'enrollmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DebtorEnrollment',
  },
} satisfies DebtorEnrollment & { internalDoNotUseMetadata: { rid: string } } as DebtorEnrollment;
