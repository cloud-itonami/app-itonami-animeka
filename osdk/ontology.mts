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
  description: "Common governed interface for cloud-itonami/app-itonami-animeka under ADR-2608130100 and ADR-0093.",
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

export const objAnimekaActor = defineObject({
  apiName: "AnimekaActor",
  displayName: "Animeka Actor",
  pluralDisplayName: "Animeka Actors",
  description: "A character actor managed in the animeka production system, represented by ProCart data and XRPC actor records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    procartId: str(),
    voiceActor: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimekaScript = defineObject({
  apiName: "AnimekaScript",
  displayName: "Animeka Script",
  pluralDisplayName: "Animeka Scripts",
  description: "A script document in the anime production pipeline, covering the original work through screenplay stages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scriptTitle: str(),
    sourceWork: str(),
    stage: str(),
    revisionCount: int(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimekaCut = defineObject({
  apiName: "AnimekaCut",
  displayName: "Animeka Cut",
  pluralDisplayName: "Animeka Cuts",
  description: "The atomic production unit — a single shot or cut — containing frames, video, and metadata within the pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cutNumber: int(),
    frameCount: int(),
    durationSeconds: dbl(),
    ipfsCid: str(),
    reviewStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimekaStoryboard = defineObject({
  apiName: "AnimekaStoryboard",
  displayName: "Animeka Storyboard",
  pluralDisplayName: "Animeka Storyboards",
  description: "A storyboard (絵コンテ) document that decomposes a script into sequential cuts and scene layouts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneNumber: int(),
    layoutStage: str(),
    cutCount: int(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimekaReview = defineObject({
  apiName: "AnimekaReview",
  displayName: "Animeka Review",
  pluralDisplayName: "Animeka Reviews",
  description: "A review session or review record for cuts, scripts, or storyboards within the ReviewRoom workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewerName: str(),
    targetType: str(),
    approvalLevel: str(),
    reviewNotes: str(),
    reviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimekaPipelineStage = defineObject({
  apiName: "AnimekaPipelineStage",
  displayName: "Animeka Pipeline Stage",
  pluralDisplayName: "Animeka Pipeline Stages",
  description: "A stage in the 12-stage anime production pipeline (原作 → 脚本 → 絵コンテ → レイアウト → 原画 → 動画 → 色指定 → 仕上げ → 背景 → 撮影 → 編集 → 音響).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stageName: str(),
    stageOrder: int(),
    graphId: str(),
    isActive: bool(),
    completedCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCutBelongsToStoryboard = defineLink({
  apiName: "cutBelongsToStoryboard",
  one: {
    object: objAnimekaCut,
    metadata: {
      apiName: "storyboard",
      displayName: "storyboard",
      pluralDisplayName: "storyboard",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimekaStoryboard,
    metadata: {
      apiName: "cuts",
      displayName: "cuts",
      pluralDisplayName: "cuts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCutReviewedBy = defineLink({
  apiName: "cutReviewedBy",
  one: {
    object: objAnimekaCut,
    metadata: {
      apiName: "review",
      displayName: "review",
      pluralDisplayName: "review",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimekaReview,
    metadata: {
      apiName: "reviewedCuts",
      displayName: "reviewedCuts",
      pluralDisplayName: "reviewedCuts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorAppearsInCut = defineLink({
  apiName: "actorAppearsInCut",
  one: {
    object: objAnimekaActor,
    metadata: {
      apiName: "cut",
      displayName: "cut",
      pluralDisplayName: "cut",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimekaCut,
    metadata: {
      apiName: "appearingCuts",
      displayName: "appearingCuts",
      pluralDisplayName: "appearingCuts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScriptDecomposedIntoStoryboard = defineLink({
  apiName: "scriptDecomposedIntoStoryboard",
  one: {
    object: objAnimekaScript,
    metadata: {
      apiName: "storyboard",
      displayName: "storyboard",
      pluralDisplayName: "storyboard",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimekaStoryboard,
    metadata: {
      apiName: "sourceScripts",
      displayName: "sourceScripts",
      pluralDisplayName: "sourceScripts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineStageGovernsCut = defineLink({
  apiName: "pipelineStageGovernsCut",
  one: {
    object: objAnimekaPipelineStage,
    metadata: {
      apiName: "cut",
      displayName: "cut",
      pluralDisplayName: "cut",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimekaCut,
    metadata: {
      apiName: "governingStages",
      displayName: "governingStages",
      pluralDisplayName: "governingStages",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveCut = defineCreateObjectAction({
  objectType: objAnimekaCut,
  apiName: "approve-cut",
  displayName: "Approve Cut",
  description: "Marks a cut as approved after review, advancing it to the next pipeline stage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cutNumber: reqInt(),
    frameCount: reqInt(),
    durationSeconds: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignActorToCut = defineCreateObjectAction({
  objectType: objAnimekaCut,
  apiName: "assign-actor-to-cut",
  displayName: "Assign Actor to Cut",
  description: "Links a character actor to a specific cut for rendering and voice recording.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cutNumber: reqInt(),
    frameCount: reqInt(),
    durationSeconds: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitScriptRevision = defineCreateObjectAction({
  objectType: objAnimekaScript,
  apiName: "submit-script-revision",
  displayName: "Submit Script Revision",
  description: "Creates a new revision of a script and increments the revision count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scriptTitle: reqStr(),
    sourceWork: reqStr(),
    stage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompletePipelineStage = defineCreateObjectAction({
  objectType: objAnimekaPipelineStage,
  apiName: "complete-pipeline-stage",
  displayName: "Complete Pipeline Stage",
  description: "Marks all artifacts in a pipeline stage as completed and advances to the next stage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stageName: reqStr(),
    stageOrder: reqInt(),
    graphId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagCutForReview = defineCreateObjectAction({
  objectType: objAnimekaCut,
  apiName: "flag-cut-for-review",
  displayName: "Flag Cut for Review",
  description: "Flags a cut for review in the ReviewRoom, setting its review status to pending.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cutNumber: reqInt(),
    frameCount: reqInt(),
    durationSeconds: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
