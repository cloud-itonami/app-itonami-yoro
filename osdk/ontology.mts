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
  description: "Common governed interface for cloud-itonami/app-itonami-yoro under ADR-2608130100 and ADR-0093.",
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

export const objYoroProduct = defineObject({
  apiName: "YoroProduct",
  displayName: "Yoro Product",
  pluralDisplayName: "Yoro Products",
  description: "Represents a deployable product artifact managed within the Itonami Yoro platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productName: str(),
    waveNumber: int(),
    category: str(),
    isActive: bool(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAozoraDeployment = defineObject({
  apiName: "AozoraDeployment",
  displayName: "Aozora Deployment",
  pluralDisplayName: "Aozora Deployments",
  description: "Tracks a deployment event targeting the Aozora environment for an Itonami Yoro product.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentTag: str(),
    environmentName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "Represents a JSON-LD actor manifest defining roles and permissions for platform actors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestUri: str(),
    actorCount: int(),
    isLocked: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlatformActor = defineObject({
  apiName: "PlatformActor",
  displayName: "Platform Actor",
  pluralDisplayName: "Platform Actors",
  description: "An individual actor entity registered within the Itonami Yoro platform governance model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    roleName: str(),
    accessLevel: int(),
    isSuspended: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepositoryNotice = defineObject({
  apiName: "RepositoryNotice",
  displayName: "Repository Notice",
  pluralDisplayName: "Repository Notices",
  description: "A governance notice or advisory document associated with the Itonami Yoro repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    noticeTitle: str(),
    noticeBody: str(),
    severity: str(),
    issuedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProductHasDeployment = defineLink({
  apiName: "productHasDeployment",
  one: {
    object: objYoroProduct,
    metadata: {
      apiName: "product",
      displayName: "product",
      pluralDisplayName: "product",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAozoraDeployment,
    metadata: {
      apiName: "deploymentRecords",
      displayName: "deploymentRecords",
      pluralDisplayName: "deploymentRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploymentTargetsActor = defineLink({
  apiName: "deploymentTargetsActor",
  one: {
    object: objAozoraDeployment,
    metadata: {
      apiName: "deployment",
      displayName: "deployment",
      pluralDisplayName: "deployment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlatformActor,
    metadata: {
      apiName: "targetActors",
      displayName: "targetActors",
      pluralDisplayName: "targetActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorManifestDefinesActor = defineLink({
  apiName: "actorManifestDefinesActor",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "manifest",
      displayName: "manifest",
      pluralDisplayName: "manifest",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlatformActor,
    metadata: {
      apiName: "definedActors",
      displayName: "definedActors",
      pluralDisplayName: "definedActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductCarriesNotice = defineLink({
  apiName: "productCarriesNotice",
  one: {
    object: objYoroProduct,
    metadata: {
      apiName: "productViaProductCarriesNotice",
      displayName: "productViaProductCarriesNotice",
      pluralDisplayName: "productViaProductCarriesNotice",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepositoryNotice,
    metadata: {
      apiName: "associatedNotices",
      displayName: "associatedNotices",
      pluralDisplayName: "associatedNotices",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateYoroProduct = defineCreateObjectAction({
  objectType: objYoroProduct,
  apiName: "create-yoro-product",
  displayName: "Create Yoro Product",
  description: "Creates a new Yoro Product artifact record in the ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productName: reqStr(),
    waveNumber: reqInt(),
    category: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateAozoraDeployment = defineCreateObjectAction({
  objectType: objAozoraDeployment,
  apiName: "initiate-aozora-deployment",
  displayName: "Initiate Aozora Deployment",
  description: "Initiates a new deployment event targeting the Aozora environment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentTag: reqStr(),
    environmentName: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPlatformActor = defineCreateObjectAction({
  objectType: objPlatformActor,
  apiName: "register-platform-actor",
  displayName: "Register Platform Actor",
  description: "Registers a new actor entity within the platform governance model.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    roleName: reqStr(),
    accessLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuspendPlatformActor = defineCreateObjectAction({
  objectType: objPlatformActor,
  apiName: "suspend-platform-actor",
  displayName: "Suspend Platform Actor",
  description: "Sets the suspended flag on a platform actor to revoke access.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    roleName: reqStr(),
    accessLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueRepositoryNotice = defineCreateObjectAction({
  objectType: objRepositoryNotice,
  apiName: "issue-repository-notice",
  displayName: "Issue Repository Notice",
  description: "Issues a new governance notice associated with the repository.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    noticeTitle: reqStr(),
    noticeBody: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
