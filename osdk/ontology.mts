import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objEngagementRecord = defineObject({
  apiName: "EngagementRecord",
  displayName: "Market-Entry Engagement",
  pluralDisplayName: "Market-Entry Engagements",
  description: "A single market-entry or procurement engagement tracked through the compliance pipeline, keyed by ISO3 country code and engagement identifier.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3Code: str(),
    requiresKzEntity: bool(),
    engagementFee: dbl(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceCheck = defineObject({
  apiName: "ComplianceCheck",
  displayName: "Governor Compliance Check",
  pluralDisplayName: "Governor Compliance Checks",
  description: "A single check executed by the Market-Entry Compliance Governor (7-check pipeline: spec-basis, evidence-incomplete, kz-entity-missing, engagement-fee-mismatch, bin-unverified, alre",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkName: str(),
    passed: bool(),
    severity: str(),
    evidenceUrl: str(),
    retrievedAt: ts(),
    checkedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Regional-Culture Catalog Entry",
  pluralDisplayName: "Regional-Culture Catalog Entrys",
  description: "A single entry in the country-level regional-culture catalog (national dishes, protected products, beverages, crafts, festivals, heritage sites) for Kazakhstan, keyed by uppercase",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3Code: str(),
    category: str(),
    name: str(),
    summary: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLegalEntity = defineObject({
  apiName: "LegalEntity",
  displayName: "Kazakhstani Legal Entity",
  pluralDisplayName: "Kazakhstani Legal Entitys",
  description: "A Kazakhstani legal entity verified via the :has-kz-entity? predicate for engagements that declare :requires-kz-entity? true.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bin: str(),
    legalName: str(),
    binVerified: bool(),
    registrationDate: ts(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteRecord = defineObject({
  apiName: "StatuteRecord",
  displayName: "Statute Catalog Record",
  pluralDisplayName: "Statute Catalog Records",
  description: "A record from the statute catalog, mirroring the culture catalog structure, keyed by uppercase ISO3, with provenance discipline requiring cited source URLs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3Code: str(),
    statuteName: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    specBasis: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhaseTransition = defineObject({
  apiName: "PhaseTransition",
  displayName: "Market-Entry Phase Transition",
  pluralDisplayName: "Market-Entry Phase Transitions",
  description: "A recorded transition between market-entry phases (e.g. draft → submitted → approved), tracked by the phase module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fromPhase: str(),
    toPhase: str(),
    transitionedAt: ts(),
    initiatedBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEngagementHasComplianceChecks = defineLink({
  apiName: "engagementHasComplianceChecks",
  one: {
    object: objEngagementRecord,
    metadata: {
      apiName: "complianceChecks",
      displayName: "complianceChecks",
      pluralDisplayName: "complianceChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceCheck,
    metadata: {
      apiName: "engagementRecord",
      displayName: "engagementRecord",
      pluralDisplayName: "engagementRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementReferencesLegalEntity = defineLink({
  apiName: "engagementReferencesLegalEntity",
  one: {
    object: objEngagementRecord,
    metadata: {
      apiName: "legalEntities",
      displayName: "legalEntities",
      pluralDisplayName: "legalEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalEntity,
    metadata: {
      apiName: "engagementRecord",
      displayName: "engagementRecord",
      pluralDisplayName: "engagementRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCultureCatalogEntryBelongsToCountry = defineLink({
  apiName: "cultureCatalogEntryBelongsToCountry",
  one: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "statuteRecords",
      displayName: "statuteRecords",
      pluralDisplayName: "statuteRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteRecord,
    metadata: {
      apiName: "cultureCatalogEntry",
      displayName: "cultureCatalogEntry",
      pluralDisplayName: "cultureCatalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementHasPhaseTransitions = defineLink({
  apiName: "engagementHasPhaseTransitions",
  one: {
    object: objEngagementRecord,
    metadata: {
      apiName: "phaseTransitions",
      displayName: "phaseTransitions",
      pluralDisplayName: "phaseTransitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhaseTransition,
    metadata: {
      apiName: "engagementRecord",
      displayName: "engagementRecord",
      pluralDisplayName: "engagementRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLegalEntitySubjectToStatute = defineLink({
  apiName: "legalEntitySubjectToStatute",
  one: {
    object: objLegalEntity,
    metadata: {
      apiName: "statuteRecords",
      displayName: "statuteRecords",
      pluralDisplayName: "statuteRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteRecord,
    metadata: {
      apiName: "legalEntity",
      displayName: "legalEntity",
      pluralDisplayName: "legalEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyKzEntity = defineCreateObjectAction({
  objectType: objLegalEntity,
  apiName: "verify-kz-entity",
  displayName: "Verify Kazakhstani Legal Entity",
  description: "Independently verify a Kazakhstani legal entity via the :has-kz-entity? predicate, setting binVerified to true and recording the verification timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bin: reqStr(),
    legalName: reqStr(),
    binVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitEngagement = defineCreateObjectAction({
  objectType: objEngagementRecord,
  apiName: "submit-engagement",
  displayName: "Submit Engagement",
  description: "Transition an engagement from draft to submitted status, triggering the full 7-check governor pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3Code: reqStr(),
    requiresKzEntity: reqBool(),
    engagementFee: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCultureEntry = defineCreateObjectAction({
  objectType: objCultureCatalogEntry,
  apiName: "record-culture-entry",
  displayName: "Record Culture Catalog Entry",
  description: "Add a new regional-culture catalog entry with mandatory source URL provenance; reject if no spec-basis exists.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3Code: reqStr(),
    category: reqStr(),
    name: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagBinUnverified = defineCreateObjectAction({
  objectType: objComplianceCheck,
  apiName: "flag-bin-unverified",
  displayName: "Flag BIN as Unverified",
  description: "Create a compliance check record flagging an unverified BIN, severity 'block', for engagements that declare :requires-kz-entity? true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkName: reqStr(),
    passed: reqBool(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApprovePhaseTransition = defineCreateObjectAction({
  objectType: objPhaseTransition,
  apiName: "approve-phase-transition",
  displayName: "Approve Phase Transition",
  description: "Approve a pending market-entry phase transition, advancing the engagement to the next lifecycle phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fromPhase: reqStr(),
    toPhase: reqStr(),
    transitionedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
