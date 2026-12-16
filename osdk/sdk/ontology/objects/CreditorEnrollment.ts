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

export namespace CreditorEnrollment {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'consentSignature'
    | 'consentWithdrawn'
    | 'createdAt'
    | 'creditorAddress'
    | 'creditorEnrollmentId'
    | 'egressPermitted'
    | 'enrolledAt'
    | 'erc725Identity'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'riteId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly rites: $SingleLinkAccessor<RiteDeclaration>;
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
     *   display name: 'ConsentWithdrawn'
     */
    readonly consentWithdrawn: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreditorAddress'
     */
    readonly creditorAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreditorEnrollmentId'
     */
    readonly creditorEnrollmentId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<CreditorEnrollment, CreditorEnrollment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CreditorEnrollment.Props = keyof CreditorEnrollment.Props,
  > = $Osdk.Instance<CreditorEnrollment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CreditorEnrollment.Props = keyof CreditorEnrollment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CreditorEnrollment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CreditorEnrollment';
  primaryKeyApiName: 'creditorEnrollmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CreditorEnrollment.ObjectSet;
    props: CreditorEnrollment.Props;
    linksType: CreditorEnrollment.Links;
    strictProps: CreditorEnrollment.StrictProps;
    requiredProps: 'creditorEnrollmentId';
    apiName: 'CreditorEnrollment';
    description: 'An enrollment record for a creditor who has signed consent to participate in a debt-release rite.';
    displayName: 'Creditor Enrollment';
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
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'creditorEnrollmentId';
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
       *   display name: 'ConsentWithdrawn'
       */
      consentWithdrawn: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreditorAddress'
       */
      creditorAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreditorEnrollmentId'
       */
      creditorEnrollmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.CreditorEnrollment';
    status: 'ACTIVE';
    titleProperty: 'creditorEnrollmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const CreditorEnrollment = {
  type: 'object',
  apiName: 'CreditorEnrollment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'creditorEnrollmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CreditorEnrollment',
  },
} satisfies CreditorEnrollment & { internalDoNotUseMetadata: { rid: string } } as CreditorEnrollment;
