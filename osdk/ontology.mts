import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-9411-gtm-cacif under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIndustryRule = defineObject({
  apiName: "IndustryRule",
  displayName: "Industry Rule",
  pluralDisplayName: "Industry Rules",
  description: "A self-regulatory rule or code of conduct published by a CACIF member association, governing member conduct within a specific industry sector.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitle: str(),
    sectorCategory: str(),
    effectiveDate: ts(),
    isEnforced: bool(),
    violationCount: int(),
    associationId: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberAssociation = defineObject({
  apiName: "MemberAssociation",
  displayName: "Member Association",
  pluralDisplayName: "Member Associations",
  description: "A CACIF member association representing a specific industry vertical in Guatemala, such as agricultural or financial associations.",
  primaryKeyPropertyApiName: "associationId",
  titlePropertyApiName: "associationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    associationId: str(),
    associationName: str(),
    memberCount: int(),
    foundedYear: int(),
    isActive: bool(),
    lastVerifiedDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFact = defineObject({
  apiName: "ComplianceFact",
  displayName: "Compliance Fact",
  pluralDisplayName: "Compliance Facts",
  description: "An individually verified factual record about a rule, association, or membership obligation, sourced from primary or secondary documentation.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    factStatement: str(),
    sourceUrl: str(),
    verificationDate: ts(),
    isPrimarySource: bool(),
    confidenceScore: dbl(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMunicipalityRecord = defineObject({
  apiName: "MunicipalityRecord",
  displayName: "Municipality Record",
  pluralDisplayName: "Municipality Records",
  description: "A Guatemalan municipality with verified association presence, forming part of the municipality-axis gap closure across GTM/HND/PAN/POL/PRT.",
  primaryKeyPropertyApiName: "municipalityId",
  titlePropertyApiName: "municipalityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    municipalityId: str(),
    municipalityName: str(),
    departmentName: str(),
    activeAssociationCount: int(),
    gapClosedDate: ts(),
    hasVerifiedFacts: bool(),
    associationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record documenting a change, verification, or governance action applied to any ontology entity.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionDescription: str(),
    actorId: str(),
    timestamp: ts(),
    isImmutable: bool(),
    checksum: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceDocument = defineObject({
  apiName: "SourceDocument",
  displayName: "Source Document",
  pluralDisplayName: "Source Documents",
  description: "A document used as evidence for compliance facts, either primary (official association publication) or secondary (independent verification).",
  primaryKeyPropertyApiName: "documentId",
  titlePropertyApiName: "documentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    documentId: str(),
    documentUrl: str(),
    documentType: str(),
    retrievalDate: ts(),
    isAccessible: bool(),
    pageCount: int(),
    factId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssociationPublishesRule = defineLink({
  apiName: "associationPublishesRule",
  one: {
    object: objMemberAssociation,
    metadata: {
      apiName: "publishedRules",
      displayName: "publishedRules",
      pluralDisplayName: "publishedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "publishingAssociation",
      displayName: "publishingAssociation",
      pluralDisplayName: "publishingAssociation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "associationId",
});

export const linkRuleSupportedByFact = defineLink({
  apiName: "ruleSupportedByFact",
  one: {
    object: objIndustryRule,
    metadata: {
      apiName: "supportingFacts",
      displayName: "supportingFacts",
      pluralDisplayName: "supportingFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFact,
    metadata: {
      apiName: "supportedRule",
      displayName: "supportedRule",
      pluralDisplayName: "supportedRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkFactSourcedFromDocument = defineLink({
  apiName: "factSourcedFromDocument",
  one: {
    object: objComplianceFact,
    metadata: {
      apiName: "sourceDocuments",
      displayName: "sourceDocuments",
      pluralDisplayName: "sourceDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceDocument,
    metadata: {
      apiName: "sourcedFact",
      displayName: "sourcedFact",
      pluralDisplayName: "sourcedFact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "factId",
});

export const linkAssociationPresentInMunicipality = defineLink({
  apiName: "associationPresentInMunicipality",
  one: {
    object: objMemberAssociation,
    metadata: {
      apiName: "presentInMunicipalities",
      displayName: "presentInMunicipalities",
      pluralDisplayName: "presentInMunicipalities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMunicipalityRecord,
    metadata: {
      apiName: "hostingMunicipality",
      displayName: "hostingMunicipality",
      pluralDisplayName: "hostingMunicipality",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "associationId",
});

export const linkAuditLedgerTracksEntity = defineLink({
  apiName: "auditLedgerTracksEntity",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "trackedEntries",
      displayName: "trackedEntries",
      pluralDisplayName: "trackedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "auditedEntity",
      displayName: "auditedEntity",
      pluralDisplayName: "auditedEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionVerifyComplianceFact = defineCreateObjectAction({
  objectType: objComplianceFact,
  apiName: "verify-compliance-fact",
  displayName: "Verify Compliance Fact",
  description: "Independently verify a compliance fact against its source document, updating the verification date and confidence score.",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    factStatement: reqStr(),
    sourceUrl: reqStr(),
    verificationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterIndustryRule = defineCreateObjectAction({
  objectType: objIndustryRule,
  apiName: "register-industry-rule",
  displayName: "Register Industry Rule",
  description: "Register a new self-regulatory rule published by a CACIF member association into the catalog.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    sectorCategory: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseMunicipalityGap = defineCreateObjectAction({
  objectType: objMunicipalityRecord,
  apiName: "close-municipality-gap",
  displayName: "Close Municipality Gap",
  description: "Mark a municipality as having all three axes (country, municipality, association) with verified facts, closing the gap.",
  status: "active",
  parameterConfiguration: {
    municipalityId: reqStr(),
    municipalityName: reqStr(),
    departmentName: reqStr(),
    activeAssociationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-entry",
  displayName: "Seal Audit Entry",
  description: "Seal an audit ledger entry as immutable, computing and storing its cryptographic checksum.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionDescription: reqStr(),
    actorId: reqStr(),
    timestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLinkSourceDocument = defineCreateObjectAction({
  objectType: objSourceDocument,
  apiName: "link-source-document",
  displayName: "Link Source Document",
  description: "Attach a source document to a compliance fact, recording retrieval date and accessibility status.",
  status: "active",
  parameterConfiguration: {
    documentId: reqStr(),
    documentUrl: reqStr(),
    documentType: reqStr(),
    retrievalDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
