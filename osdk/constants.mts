export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-gtm-cacif" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cacifindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411GtmCa" as const;
export const ONTOLOGY_DISPLAY_NAME = "CACIF Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking industry self-regulatory rules, membership obligations, and compliance facts across CACIF's agricultural, commercial, industrial, and financial associations in Guatemala." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cacif-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRule": "ruleId",
  "MemberAssociation": "associationId",
  "ComplianceFact": "factId",
  "MunicipalityRecord": "municipalityId",
  "AuditLedgerEntry": "entryId",
  "SourceDocument": "documentId"
} as const;
export const ACTION_BINDINGS = {
  "verify-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "factId"
  },
  "register-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "ruleId"
  },
  "close-municipality-gap": {
    "objectType": "MunicipalityRecord",
    "primaryKey": "municipalityId"
  },
  "seal-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "link-source-document": {
    "objectType": "SourceDocument",
    "primaryKey": "documentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
