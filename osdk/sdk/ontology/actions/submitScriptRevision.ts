import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitScriptRevision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    revisionCount: {
      displayName: 'RevisionCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    scriptTitle: {
      displayName: 'ScriptTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceWork: {
      displayName: 'SourceWork';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stage: {
      displayName: 'Stage';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Creates a new revision of a script and increments the revision count.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly revisionCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly scriptTitle: ActionParam.PrimitiveType<'string'>;

    readonly sourceWork: ActionParam.PrimitiveType<'string'>;

    readonly stage: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new revision of a script and increments the revision count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitScriptRevision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitScriptRevision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new revision of a script and increments the revision count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"integer">} [revisionCount]
 * @param {ActionParam.PrimitiveType<"string">} scriptTitle
 * @param {ActionParam.PrimitiveType<"string">} sourceWork
 * @param {ActionParam.PrimitiveType<"string">} stage
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitScriptRevision extends ActionDefinition<submitScriptRevision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitScriptRevision';
    description: 'Creates a new revision of a script and increments the revision count.';
    displayName: 'Submit Script Revision';
    modifiedEntities: {
      AnimekaScript: {
        created: true;
        modified: false;
      };
    };
    parameters: submitScriptRevision.ParamsDefinition;
    rid: 'ri.action.submit-script-revision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-script-revision';

    signatures: submitScriptRevision.Signatures;
  };
  apiName: 'submitScriptRevision';
  type: 'action';
  unsanitizedApiName: 'submit-script-revision';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitScriptRevision: submitScriptRevision = {
  apiName: 'submitScriptRevision',
  type: 'action',
  unsanitizedApiName: 'submit-script-revision',
  osdkMetadata: $osdkMetadata,
};
