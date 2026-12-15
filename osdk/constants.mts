export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yoro" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yoro-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiyoroproduct" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYoro" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Yoro Product Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing product lifecycle, deployment artifacts, and actor governance within the Itonami Yoro application platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-yoro-product-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "YoroProduct": "entityId",
  "AozoraDeployment": "entityId",
  "ActorManifest": "entityId",
  "PlatformActor": "entityId",
  "RepositoryNotice": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-yoro-product": {
    "objectType": "YoroProduct",
    "primaryKey": "entityId"
  },
  "initiate-aozora-deployment": {
    "objectType": "AozoraDeployment",
    "primaryKey": "entityId"
  },
  "register-platform-actor": {
    "objectType": "PlatformActor",
    "primaryKey": "entityId"
  },
  "suspend-platform-actor": {
    "objectType": "PlatformActor",
    "primaryKey": "entityId"
  },
  "issue-repository-notice": {
    "objectType": "RepositoryNotice",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
