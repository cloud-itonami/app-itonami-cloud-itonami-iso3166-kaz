export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-kaz" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kazmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Kaz" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kazakhstan Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for public-sector market-entry and procurement compliance governance in Kazakhstan, covering engagement lifecycle, regulatory checks, culture catalogs, and entity verification." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kaz-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EngagementRecord": "entityId",
  "ComplianceCheck": "entityId",
  "CultureCatalogEntry": "entityId",
  "LegalEntity": "entityId",
  "StatuteRecord": "entityId",
  "PhaseTransition": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-kz-entity": {
    "objectType": "LegalEntity",
    "primaryKey": "entityId"
  },
  "submit-engagement": {
    "objectType": "EngagementRecord",
    "primaryKey": "entityId"
  },
  "record-culture-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "entityId"
  },
  "flag-bin-unverified": {
    "objectType": "ComplianceCheck",
    "primaryKey": "entityId"
  },
  "approve-phase-transition": {
    "objectType": "PhaseTransition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
