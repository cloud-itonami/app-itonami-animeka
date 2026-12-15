import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completePipelineStage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedCount: {
      displayName: 'CompletedCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    graphId: {
      displayName: 'GraphId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    stageName: {
      displayName: 'StageName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stageOrder: {
      displayName: 'StageOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks all artifacts in a pipeline stage as completed and advances to the next stage.
   */
  export interface Params {
    readonly completedCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphId: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly stageName: ActionParam.PrimitiveType<'string'>;

    readonly stageOrder: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks all artifacts in a pipeline stage as completed and advances to the next stage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completePipelineStage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completePipelineStage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks all artifacts in a pipeline stage as completed and advances to the next stage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [completedCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} graphId
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} stageName
 * @param {ActionParam.PrimitiveType<"integer">} stageOrder
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completePipelineStage extends ActionDefinition<completePipelineStage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completePipelineStage';
    description: 'Marks all artifacts in a pipeline stage as completed and advances to the next stage.';
    displayName: 'Complete Pipeline Stage';
    modifiedEntities: {
      AnimekaPipelineStage: {
        created: true;
        modified: false;
      };
    };
    parameters: completePipelineStage.ParamsDefinition;
    rid: 'ri.action.complete-pipeline-stage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-pipeline-stage';

    signatures: completePipelineStage.Signatures;
  };
  apiName: 'completePipelineStage';
  type: 'action';
  unsanitizedApiName: 'complete-pipeline-stage';
  osdkMetadata: typeof $osdkMetadata;
}

export const completePipelineStage: completePipelineStage = {
  apiName: 'completePipelineStage',
  type: 'action',
  unsanitizedApiName: 'complete-pipeline-stage',
  osdkMetadata: $osdkMetadata,
};
