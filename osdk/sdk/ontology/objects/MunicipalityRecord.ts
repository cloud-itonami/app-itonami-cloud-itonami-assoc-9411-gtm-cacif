import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MemberAssociation } from './MemberAssociation.js';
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

export namespace MunicipalityRecord {
  export type PropertyKeys =
    | 'activeAssociationCount'
    | 'associationId'
    | 'createdAt'
    | 'departmentName'
    | 'egressPermitted'
    | 'executionMode'
    | 'gapClosedDate'
    | 'governanceStatus'
    | 'hasVerifiedFacts'
    | 'municipalityId'
    | 'municipalityName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly hostingMunicipality: $SingleLinkAccessor<MemberAssociation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActiveAssociationCount'
     */
    readonly activeAssociationCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssociationId'
     */
    readonly associationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DepartmentName'
     */
    readonly departmentName: $PropType['string'] | undefined;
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
     *   display name: 'GapClosedDate'
     */
    readonly gapClosedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasVerifiedFacts'
     */
    readonly hasVerifiedFacts: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MunicipalityId'
     */
    readonly municipalityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MunicipalityName'
     */
    readonly municipalityName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MunicipalityRecord, MunicipalityRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MunicipalityRecord.Props = keyof MunicipalityRecord.Props,
  > = $Osdk.Instance<MunicipalityRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MunicipalityRecord.Props = keyof MunicipalityRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MunicipalityRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MunicipalityRecord';
  primaryKeyApiName: 'municipalityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MunicipalityRecord.ObjectSet;
    props: MunicipalityRecord.Props;
    linksType: MunicipalityRecord.Links;
    strictProps: MunicipalityRecord.StrictProps;
    requiredProps: 'municipalityId';
    apiName: 'MunicipalityRecord';
    description: 'A Guatemalan municipality with verified association presence, forming part of the municipality-axis gap closure across GTM/HND/PAN/POL/PRT.';
    displayName: 'Municipality Record';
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
      hostingMunicipality: $ObjectMetadata.Link<MemberAssociation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'municipalityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActiveAssociationCount'
       */
      activeAssociationCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssociationId'
       */
      associationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DepartmentName'
       */
      departmentName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GapClosedDate'
       */
      gapClosedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasVerifiedFacts'
       */
      hasVerifiedFacts: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MunicipalityId'
       */
      municipalityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MunicipalityName'
       */
      municipalityName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MunicipalityRecord';
    status: 'ACTIVE';
    titleProperty: 'municipalityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MunicipalityRecord = {
  type: 'object',
  apiName: 'MunicipalityRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'municipalityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MunicipalityRecord',
  },
} satisfies MunicipalityRecord & { internalDoNotUseMetadata: { rid: string } } as MunicipalityRecord;
