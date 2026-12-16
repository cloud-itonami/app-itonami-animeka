import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAnimekaCut = defineObject({
  apiName: "AnimekaCut",
  displayName: "Cut (Shot)",
  pluralDisplayName: "Cut (Shot)s",
  description: "The atomic unit of anime production — a single shot or frame sequence, not a manga page/panel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cutNumber: int(),
    frameCount: int(),
    durationSeconds: dbl(),
    pipelineStage: str(),
    isApproved: bool(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimekaActor = defineObject({
  apiName: "AnimekaActor",
  displayName: "Production Actor",
  pluralDisplayName: "Production Actors",
  description: "A LangGraph StateGraph node representing a production role in the anime pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    graphId: str(),
    isActive: bool(),
    testCoverage: dbl(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimekaScene = defineObject({
  apiName: "AnimekaScene",
  displayName: "Scene",
  pluralDisplayName: "Scenes",
  description: "A higher-level grouping of cuts, representing a narrative scene within an episode.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneTitle: str(),
    episodeNumber: int(),
    totalDurationSeconds: dbl(),
    isLocked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaPublication = defineObject({
  apiName: "KotobaPublication",
  displayName: "Kotoba Publication",
  pluralDisplayName: "Kotoba Publications",
  description: "A published work or episode entry in the Kotoba TypeScript publication catalog targeting AT PDS.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationTitle: str(),
    pdsDid: str(),
    cid: str(),
    isPublished: bool(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimekaPipelineBoard = defineObject({
  apiName: "AnimekaPipelineBoard",
  displayName: "Pipeline Board",
  pluralDisplayName: "Pipeline Boards",
  description: "A Kanban-style board tracking cut progression through the 12-stage pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boardName: str(),
    activeCuts: int(),
    completedCuts: int(),
    isArchived: bool(),
    lastSyncedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimekaReviewRoom = defineObject({
  apiName: "AnimekaReviewRoom",
  displayName: "Review Room",
  pluralDisplayName: "Review Rooms",
  description: "A review session where cuts are evaluated by production actors before approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewSessionName: str(),
    cutsUnderReview: int(),
    approvalRate: dbl(),
    isSessionOpen: bool(),
    openedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSceneContainsCuts = defineLink({
  apiName: "sceneContainsCuts",
  one: {
    object: objAnimekaScene,
    metadata: {
      apiName: "cuts",
      displayName: "cuts",
      pluralDisplayName: "cuts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimekaCut,
    metadata: {
      apiName: "parentScene",
      displayName: "parentScene",
      pluralDisplayName: "parentScene",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorProcessesCuts = defineLink({
  apiName: "actorProcessesCuts",
  one: {
    object: objAnimekaActor,
    metadata: {
      apiName: "processedCuts",
      displayName: "processedCuts",
      pluralDisplayName: "processedCuts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimekaCut,
    metadata: {
      apiName: "processingActor",
      displayName: "processingActor",
      pluralDisplayName: "processingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBoardTracksCuts = defineLink({
  apiName: "boardTracksCuts",
  one: {
    object: objAnimekaPipelineBoard,
    metadata: {
      apiName: "trackedCuts",
      displayName: "trackedCuts",
      pluralDisplayName: "trackedCuts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimekaCut,
    metadata: {
      apiName: "trackingBoard",
      displayName: "trackingBoard",
      pluralDisplayName: "trackingBoard",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPublicationIncludesScenes = defineLink({
  apiName: "publicationIncludesScenes",
  one: {
    object: objKotobaPublication,
    metadata: {
      apiName: "includedScenes",
      displayName: "includedScenes",
      pluralDisplayName: "includedScenes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimekaScene,
    metadata: {
      apiName: "parentPublication",
      displayName: "parentPublication",
      pluralDisplayName: "parentPublication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewRoomEvaluatesCuts = defineLink({
  apiName: "reviewRoomEvaluatesCuts",
  one: {
    object: objAnimekaReviewRoom,
    metadata: {
      apiName: "evaluatedCuts",
      displayName: "evaluatedCuts",
      pluralDisplayName: "evaluatedCuts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimekaCut,
    metadata: {
      apiName: "evaluatingRoom",
      displayName: "evaluatingRoom",
      pluralDisplayName: "evaluatingRoom",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "animekaProductionPipelineToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "animekaProductionPipelineGovernedRecords",
      displayName: "animekaProductionPipelineGovernedRecords",
      pluralDisplayName: "animekaProductionPipelineGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimekaCut,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "animekaProductionPipelineToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "animekaProductionPipelineDomainItems",
      displayName: "animekaProductionPipelineDomainItems",
      pluralDisplayName: "animekaProductionPipelineDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimekaCut,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveCut = defineCreateObjectAction({
  objectType: objAnimekaCut,
  apiName: "approve-cut",
  displayName: "Approve Cut",
  description: "Marks a cut as approved after passing review, advancing it to the next pipeline stage.",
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

export const actionRegisterActor = defineCreateObjectAction({
  objectType: objAnimekaActor,
  apiName: "register-actor",
  displayName: "Register Production Actor",
  description: "Registers a new LangGraph StateGraph actor into the production roster.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    graphId: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishKotobaWork = defineCreateObjectAction({
  objectType: objKotobaPublication,
  apiName: "publish-kotoba-work",
  displayName: "Publish Kotoba Work",
  description: "Pushes a completed work or episode to the AT Protocol PDS via the Kotoba catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationTitle: reqStr(),
    pdsDid: reqStr(),
    cid: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenReviewSession = defineCreateObjectAction({
  objectType: objAnimekaReviewRoom,
  apiName: "open-review-session",
  displayName: "Open Review Session",
  description: "Opens a new review room session for evaluating pending cuts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewSessionName: reqStr(),
    cutsUnderReview: reqInt(),
    approvalRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncPipelineBoard = defineCreateObjectAction({
  objectType: objAnimekaPipelineBoard,
  apiName: "sync-pipeline-board",
  displayName: "Sync Pipeline Board",
  description: "Synchronizes the pipeline board state with the current cut statuses across all stages.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boardName: reqStr(),
    activeCuts: reqInt(),
    completedCuts: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
