export const REPO_FULL_NAME = "cloud-itonami/app-itonami-animeka" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-animeka-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.animekaproduction" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAnimeka" as const;
export const ONTOLOGY_DISPLAY_NAME = "Animeka Production Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the 12-stage anime production pipeline where the cut (shot) is the atomic unit, covering actors, scripts, storyboards, cuts, and review workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/animeka-production-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AnimekaActor": "entityId",
  "AnimekaScript": "entityId",
  "AnimekaCut": "entityId",
  "AnimekaStoryboard": "entityId",
  "AnimekaReview": "entityId",
  "AnimekaPipelineStage": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-cut": {
    "objectType": "AnimekaCut",
    "primaryKey": "entityId"
  },
  "assign-actor-to-cut": {
    "objectType": "AnimekaCut",
    "primaryKey": "entityId"
  },
  "submit-script-revision": {
    "objectType": "AnimekaScript",
    "primaryKey": "entityId"
  },
  "complete-pipeline-stage": {
    "objectType": "AnimekaPipelineStage",
    "primaryKey": "entityId"
  },
  "flag-cut-for-review": {
    "objectType": "AnimekaCut",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
