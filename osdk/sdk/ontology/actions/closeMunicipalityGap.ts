import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeMunicipalityGap {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeAssociationCount: {
      displayName: 'ActiveAssociationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    associationId: {
      displayName: 'AssociationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departmentName: {
      displayName: 'DepartmentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gapClosedDate: {
      displayName: 'GapClosedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasVerifiedFacts: {
      displayName: 'HasVerifiedFacts';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    municipalityId: {
      displayName: 'MunicipalityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    municipalityName: {
      displayName: 'MunicipalityName';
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
   * Mark a municipality as having all three axes (country, municipality, association) with verified facts, closing the gap.
   */
  export interface Params {
    readonly activeAssociationCount: ActionParam.PrimitiveType<'integer'>;

    readonly associationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departmentName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gapClosedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasVerifiedFacts?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly municipalityId: ActionParam.PrimitiveType<'string'>;

    readonly municipalityName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a municipality as having all three axes (country, municipality, association) with verified facts, closing the gap.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeMunicipalityGap.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeMunicipalityGap.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a municipality as having all three axes (country, municipality, association) with verified facts, closing the gap.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} activeAssociationCount
 * @param {ActionParam.PrimitiveType<"string">} [associationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} departmentName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [gapClosedDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasVerifiedFacts]
 * @param {ActionParam.PrimitiveType<"string">} municipalityId
 * @param {ActionParam.PrimitiveType<"string">} municipalityName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeMunicipalityGap extends ActionDefinition<closeMunicipalityGap.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeMunicipalityGap';
    description: 'Mark a municipality as having all three axes (country, municipality, association) with verified facts, closing the gap.';
    displayName: 'Close Municipality Gap';
    modifiedEntities: {
      MunicipalityRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: closeMunicipalityGap.ParamsDefinition;
    rid: 'ri.action.close-municipality-gap';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-municipality-gap';

    signatures: closeMunicipalityGap.Signatures;
  };
  apiName: 'closeMunicipalityGap';
  type: 'action';
  unsanitizedApiName: 'close-municipality-gap';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeMunicipalityGap: closeMunicipalityGap = {
  apiName: 'closeMunicipalityGap',
  type: 'action',
  unsanitizedApiName: 'close-municipality-gap',
  osdkMetadata: $osdkMetadata,
};
