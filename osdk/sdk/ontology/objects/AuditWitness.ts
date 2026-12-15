import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace AuditWitness {
  export type PropertyKeys =
    | 'attestationSignature'
    | 'attestedAt'
    | 'compliant'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'settlementId'
    | 'updatedAt'
    | 'validationDigest'
    | 'witnessAddress'
    | 'witnessId';

  export interface Links {
    readonly releaseSettlement: $SingleLinkAccessor<ReleaseSettlement>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttestationSignature'
     */
    readonly attestationSignature: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AttestedAt'
     */
    readonly attestedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Compliant'
     */
    readonly compliant: $PropType['boolean'] | undefined;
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
     *   display name: 'SettlementId'
     */
    readonly settlementId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WitnessAddress'
     */
    readonly witnessAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WitnessId'
     */
    readonly witnessId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AuditWitness, AuditWitness.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AuditWitness.Props = keyof AuditWitness.Props,
  > = $Osdk.Instance<AuditWitness, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AuditWitness.Props = keyof AuditWitness.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AuditWitness extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AuditWitness';
  primaryKeyApiName: 'witnessId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AuditWitness.ObjectSet;
    props: AuditWitness.Props;
    linksType: AuditWitness.Links;
    strictProps: AuditWitness.StrictProps;
    requiredProps: 'witnessId';
    apiName: 'AuditWitness';
    description: 'An immutable audit witness record attesting to the correctness and governance compliance of a release settlement.';
    displayName: 'Audit Witness';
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
      releaseSettlement: $ObjectMetadata.Link<ReleaseSettlement, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'witnessId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttestationSignature'
       */
      attestationSignature: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AttestedAt'
       */
      attestedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Compliant'
       */
      compliant: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'SettlementId'
       */
      settlementId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WitnessAddress'
       */
      witnessAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WitnessId'
       */
      witnessId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.AuditWitness';
    status: 'ACTIVE';
    titleProperty: 'witnessId';
    type: 'object';
    visibility: undefined;
  };
}

export const AuditWitness = {
  type: 'object',
  apiName: 'AuditWitness',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'witnessId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AuditWitness',
  },
} satisfies AuditWitness & { internalDoNotUseMetadata: { rid: string } } as AuditWitness;
