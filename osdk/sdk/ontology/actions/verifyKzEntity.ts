import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyKzEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bin: {
      displayName: 'Bin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    binVerified: {
      displayName: 'BinVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Independently verify a Kazakhstani legal entity via the :has-kz-entity? predicate, setting binVerified to true and recording the verification timestamp.
   */
  export interface Params {
    readonly bin: ActionParam.PrimitiveType<'string'>;

    readonly binVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Independently verify a Kazakhstani legal entity via the :has-kz-entity? predicate, setting binVerified to true and recording the verification timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyKzEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyKzEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Independently verify a Kazakhstani legal entity via the :has-kz-entity? predicate, setting binVerified to true and recording the verification timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bin
 * @param {ActionParam.PrimitiveType<"boolean">} binVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface verifyKzEntity extends ActionDefinition<verifyKzEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyKzEntity';
    description: 'Independently verify a Kazakhstani legal entity via the :has-kz-entity? predicate, setting binVerified to true and recording the verification timestamp.';
    displayName: 'Verify Kazakhstani Legal Entity';
    modifiedEntities: {
      LegalEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyKzEntity.ParamsDefinition;
    rid: 'ri.action.verify-kz-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-kz-entity';

    signatures: verifyKzEntity.Signatures;
  };
  apiName: 'verifyKzEntity';
  type: 'action';
  unsanitizedApiName: 'verify-kz-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyKzEntity: verifyKzEntity = {
  apiName: 'verifyKzEntity',
  type: 'action',
  unsanitizedApiName: 'verify-kz-entity',
  osdkMetadata: $osdkMetadata,
};
