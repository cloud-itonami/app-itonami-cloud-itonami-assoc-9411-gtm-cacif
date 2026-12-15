import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MemberAssociation } from './MemberAssociation.js';
import type { ComplianceFact } from './ComplianceFact.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace IndustryRule {
  export type PropertyKeys =
    | 'associationId'
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'entryId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isEnforced'
    | 'ruleId'
    | 'ruleTitle'
    | 'sectorCategory'
    | 'updatedAt'
    | 'validationDigest'
    | 'violationCount';

  export interface Links {
    readonly auditedEntity: $SingleLinkAccessor<AuditLedgerEntry>;
    readonly publishingAssociation: $SingleLinkAccessor<MemberAssociation>;
    readonly supportingFacts: ComplianceFact.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'] | undefined;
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
     *   display name: 'IsEnforced'
     */
    readonly isEnforced: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RuleId'
     */
    readonly ruleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RuleTitle'
     */
    readonly ruleTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectorCategory'
     */
    readonly sectorCategory: $PropType['string'] | undefined;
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
     *   display name: 'ViolationCount'
     */
    readonly violationCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IndustryRule, IndustryRule.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IndustryRule.Props = keyof IndustryRule.Props,
  > = $Osdk.Instance<IndustryRule, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IndustryRule.Props = keyof IndustryRule.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IndustryRule extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IndustryRule';
  primaryKeyApiName: 'ruleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IndustryRule.ObjectSet;
    props: IndustryRule.Props;
    linksType: IndustryRule.Links;
    strictProps: IndustryRule.StrictProps;
    requiredProps: 'ruleId';
    apiName: 'IndustryRule';
    description: 'A self-regulatory rule or code of conduct published by a CACIF member association, governing member conduct within a specific industry sector.';
    displayName: 'Industry Rule';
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
      auditedEntity: $ObjectMetadata.Link<AuditLedgerEntry, false>;
      publishingAssociation: $ObjectMetadata.Link<MemberAssociation, false>;
      supportingFacts: $ObjectMetadata.Link<ComplianceFact, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'ruleId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsEnforced'
       */
      isEnforced: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleId'
       */
      ruleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleTitle'
       */
      ruleTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectorCategory'
       */
      sectorCategory: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ViolationCount'
       */
      violationCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.IndustryRule';
    status: 'ACTIVE';
    titleProperty: 'ruleId';
    type: 'object';
    visibility: undefined;
  };
}

export const IndustryRule = {
  type: 'object',
  apiName: 'IndustryRule',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'ruleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IndustryRule',
  },
} satisfies IndustryRule & { internalDoNotUseMetadata: { rid: string } } as IndustryRule;
