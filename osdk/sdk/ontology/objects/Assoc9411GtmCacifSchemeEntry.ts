import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Assoc9411GtmCacifConceptNode } from './Assoc9411GtmCacifConceptNode.js';
import type { Assoc9411GtmCacifReceipt } from './Assoc9411GtmCacifReceipt.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { BunruiTaikeiScheme } from './BunruiTaikeiScheme.js';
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

export namespace Assoc9411GtmCacifSchemeEntry {
  export type PropertyKeys =
    | 'canonicalParentScheme'
    | 'canonicalTargetId'
    | 'codebookDigest'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'revisionLabel'
    | 'schemeCode'
    | 'schemeEntryId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly canonicalScheme: $SingleLinkAccessor<BunruiTaikeiScheme>;
    readonly conceptNodes: Assoc9411GtmCacifConceptNode.ObjectSet;
    readonly persistenceReceipts: Assoc9411GtmCacifReceipt.ObjectSet;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalParentScheme'
     */
    readonly canonicalParentScheme: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CodebookDigest'
     */
    readonly codebookDigest: $PropType['string'] | undefined;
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
     *   display name: 'RevisionLabel'
     */
    readonly revisionLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemeCode'
     */
    readonly schemeCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemeEntryId'
     */
    readonly schemeEntryId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<Assoc9411GtmCacifSchemeEntry, Assoc9411GtmCacifSchemeEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Assoc9411GtmCacifSchemeEntry.Props = keyof Assoc9411GtmCacifSchemeEntry.Props,
  > = $Osdk.Instance<Assoc9411GtmCacifSchemeEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Assoc9411GtmCacifSchemeEntry.Props = keyof Assoc9411GtmCacifSchemeEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Assoc9411GtmCacifSchemeEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Assoc9411GtmCacifSchemeEntry';
  primaryKeyApiName: 'schemeEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Assoc9411GtmCacifSchemeEntry.ObjectSet;
    props: Assoc9411GtmCacifSchemeEntry.Props;
    linksType: Assoc9411GtmCacifSchemeEntry.Links;
    strictProps: Assoc9411GtmCacifSchemeEntry.StrictProps;
    requiredProps: 'schemeEntryId';
    apiName: 'Assoc9411GtmCacifSchemeEntry';
    description: 'Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (ASSOC-9411-GTM-CACIF).';
    displayName: 'ASSOC-9411-GTM-CACIF Scheme Entry';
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
      canonicalScheme: $ObjectMetadata.Link<BunruiTaikeiScheme, false>;
      conceptNodes: $ObjectMetadata.Link<Assoc9411GtmCacifConceptNode, true>;
      persistenceReceipts: $ObjectMetadata.Link<Assoc9411GtmCacifReceipt, true>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'schemeEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalParentScheme'
       */
      canonicalParentScheme: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CodebookDigest'
       */
      codebookDigest: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'RevisionLabel'
       */
      revisionLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemeCode'
       */
      schemeCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemeEntryId'
       */
      schemeEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.Assoc9411GtmCacifSchemeEntry';
    status: 'ACTIVE';
    titleProperty: 'schemeEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const Assoc9411GtmCacifSchemeEntry = {
  type: 'object',
  apiName: 'Assoc9411GtmCacifSchemeEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'schemeEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Assoc9411GtmCacifSchemeEntry',
  },
} satisfies Assoc9411GtmCacifSchemeEntry & {
  internalDoNotUseMetadata: { rid: string };
} as Assoc9411GtmCacifSchemeEntry;
