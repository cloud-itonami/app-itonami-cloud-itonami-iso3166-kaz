import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approvePhaseTransition {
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
    fromPhase: {
      displayName: 'FromPhase';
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
    initiatedBy: {
      displayName: 'InitiatedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    toPhase: {
      displayName: 'ToPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transitionedAt: {
      displayName: 'TransitionedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Approve a pending market-entry phase transition, advancing the engagement to the next lifecycle phase.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fromPhase: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly initiatedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly toPhase: ActionParam.PrimitiveType<'string'>;

    readonly transitionedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve a pending market-entry phase transition, advancing the engagement to the next lifecycle phase.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approvePhaseTransition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approvePhaseTransition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve a pending market-entry phase transition, advancing the engagement to the next lifecycle phase.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fromPhase
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [initiatedBy]
 * @param {ActionParam.PrimitiveType<"string">} toPhase
 * @param {ActionParam.PrimitiveType<"timestamp">} transitionedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approvePhaseTransition extends ActionDefinition<approvePhaseTransition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approvePhaseTransition';
    description: 'Approve a pending market-entry phase transition, advancing the engagement to the next lifecycle phase.';
    displayName: 'Approve Phase Transition';
    modifiedEntities: {
      PhaseTransition: {
        created: true;
        modified: false;
      };
    };
    parameters: approvePhaseTransition.ParamsDefinition;
    rid: 'ri.action.approve-phase-transition';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-phase-transition';

    signatures: approvePhaseTransition.Signatures;
  };
  apiName: 'approvePhaseTransition';
  type: 'action';
  unsanitizedApiName: 'approve-phase-transition';
  osdkMetadata: typeof $osdkMetadata;
}

export const approvePhaseTransition: approvePhaseTransition = {
  apiName: 'approvePhaseTransition',
  type: 'action',
  unsanitizedApiName: 'approve-phase-transition',
  osdkMetadata: $osdkMetadata,
};
