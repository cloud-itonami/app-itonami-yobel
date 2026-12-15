import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DebtorEnrollment } from './DebtorEnrollment.js';
import type { AuditWitness } from './AuditWitness.js';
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

export namespace ReleaseSettlement {
  export type PropertyKeys =
    | 'createdAt'
    | 'creditorEnrollmentId'
    | 'debtorEnrollmentId'
    | 'egressPermitted'
    | 'enrollmentId'
    | 'executionMode'
    | 'governanceStatus'
    | 'onChainTxHash'
    | 'principalReduced'
    | 'riteId'
    | 'settledAt'
    | 'settlementId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditWitnesses: AuditWitness.ObjectSet;
    readonly debtorEnrollment: $SingleLinkAccessor<DebtorEnrollment>;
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
     *   display name: 'CreditorEnrollmentId'
     */
    readonly creditorEnrollmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DebtorEnrollmentId'
     */
    readonly debtorEnrollmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnrollmentId'
     */
    readonly enrollmentId: $PropType['string'] | undefined;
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
     *   display name: 'OnChainTxHash'
     */
    readonly onChainTxHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrincipalReduced'
     */
    readonly principalReduced: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RiteId'
     */
    readonly riteId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettledAt'
     */
    readonly settledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettlementId'
     */
    readonly settlementId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<ReleaseSettlement, ReleaseSettlement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReleaseSettlement.Props = keyof ReleaseSettlement.Props,
  > = $Osdk.Instance<ReleaseSettlement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ReleaseSettlement.Props = keyof ReleaseSettlement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ReleaseSettlement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ReleaseSettlement';
  primaryKeyApiName: 'settlementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ReleaseSettlement.ObjectSet;
    props: ReleaseSettlement.Props;
    linksType: ReleaseSettlement.Links;
    strictProps: ReleaseSettlement.StrictProps;
    requiredProps: 'settlementId';
    apiName: 'ReleaseSettlement';
    description: 'A settlement record capturing the outcome of a debt-release event, enforcing the one-way principal-reduction invariant.';
    displayName: 'Release Settlement';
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
      auditWitnesses: $ObjectMetadata.Link<AuditWitness, true>;
      debtorEnrollment: $ObjectMetadata.Link<DebtorEnrollment, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'settlementId';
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
       *   display name: 'CreditorEnrollmentId'
       */
      creditorEnrollmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DebtorEnrollmentId'
       */
      debtorEnrollmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnrollmentId'
       */
      enrollmentId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OnChainTxHash'
       */
      onChainTxHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrincipalReduced'
       */
      principalReduced: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RiteId'
       */
      riteId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettledAt'
       */
      settledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettlementId'
       */
      settlementId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.ReleaseSettlement';
    status: 'ACTIVE';
    titleProperty: 'settlementId';
    type: 'object';
    visibility: undefined;
  };
}

export const ReleaseSettlement = {
  type: 'object',
  apiName: 'ReleaseSettlement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'settlementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ReleaseSettlement',
  },
} satisfies ReleaseSettlement & { internalDoNotUseMetadata: { rid: string } } as ReleaseSettlement;
