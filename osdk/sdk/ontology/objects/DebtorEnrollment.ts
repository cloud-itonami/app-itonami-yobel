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
    | 'canonicalTargetId'
    | 'consentSignature'
    | 'createdAt'
    | 'debtorAddress'
    | 'debtorEnrollmentId'
    | 'egressPermitted'
    | 'enrolledAt'
    | 'erc725Identity'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'principalAmount'
    | 'repositoryAnchorId'
    | 'riteId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly rites: $SingleLinkAccessor<RiteDeclaration>;
    readonly settlements: ReleaseSettlement.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentSignature'
     */
    readonly consentSignature: $PropType['string'] | undefined;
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
     *   display name: 'DebtorEnrollmentId'
     */
    readonly debtorEnrollmentId: $PropType['string'];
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
     *   display name: 'Erc725Identity'
     */
    readonly erc725Identity: $PropType['string'] | undefined;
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
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrincipalAmount'
     */
    readonly principalAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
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
  primaryKeyApiName: 'debtorEnrollmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DebtorEnrollment.ObjectSet;
    props: DebtorEnrollment.Props;
    linksType: DebtorEnrollment.Links;
    strictProps: DebtorEnrollment.StrictProps;
    requiredProps: 'debtorEnrollmentId';
    apiName: 'DebtorEnrollment';
    description: 'An enrollment record for a debtor seeking debt release under a declared rite, carrying signed consent and principal-reduction eligibility.';
    displayName: 'Debtor Enrollment';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      rites: $ObjectMetadata.Link<RiteDeclaration, false>;
      settlements: $ObjectMetadata.Link<ReleaseSettlement, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'debtorEnrollmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentSignature'
       */
      consentSignature: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'DebtorEnrollmentId'
       */
      debtorEnrollmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'Erc725Identity'
       */
      erc725Identity: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrincipalAmount'
       */
      principalAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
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
    titleProperty: 'debtorEnrollmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const DebtorEnrollment = {
  type: 'object',
  apiName: 'DebtorEnrollment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'debtorEnrollmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DebtorEnrollment',
  },
} satisfies DebtorEnrollment & { internalDoNotUseMetadata: { rid: string } } as DebtorEnrollment;
