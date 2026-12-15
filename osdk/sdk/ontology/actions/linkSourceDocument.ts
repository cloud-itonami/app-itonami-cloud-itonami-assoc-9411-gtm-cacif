import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace linkSourceDocument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentId: {
      displayName: 'DocumentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    documentType: {
      displayName: 'DocumentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    documentUrl: {
      displayName: 'DocumentUrl';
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
    factId: {
      displayName: 'FactId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAccessible: {
      displayName: 'IsAccessible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pageCount: {
      displayName: 'PageCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    retrievalDate: {
      displayName: 'RetrievalDate';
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
   * Attach a source document to a compliance fact, recording retrieval date and accessibility status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentId: ActionParam.PrimitiveType<'string'>;

    readonly documentType: ActionParam.PrimitiveType<'string'>;

    readonly documentUrl: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAccessible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pageCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly retrievalDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Attach a source document to a compliance fact, recording retrieval date and accessibility status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: linkSourceDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<linkSourceDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Attach a source document to a compliance fact, recording retrieval date and accessibility status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} documentId
 * @param {ActionParam.PrimitiveType<"string">} documentType
 * @param {ActionParam.PrimitiveType<"string">} documentUrl
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [factId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAccessible]
 * @param {ActionParam.PrimitiveType<"integer">} [pageCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} retrievalDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface linkSourceDocument extends ActionDefinition<linkSourceDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'linkSourceDocument';
    description: 'Attach a source document to a compliance fact, recording retrieval date and accessibility status.';
    displayName: 'Link Source Document';
    modifiedEntities: {
      SourceDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: linkSourceDocument.ParamsDefinition;
    rid: 'ri.action.link-source-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'link-source-document';

    signatures: linkSourceDocument.Signatures;
  };
  apiName: 'linkSourceDocument';
  type: 'action';
  unsanitizedApiName: 'link-source-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const linkSourceDocument: linkSourceDocument = {
  apiName: 'linkSourceDocument',
  type: 'action',
  unsanitizedApiName: 'link-source-document',
  osdkMetadata: $osdkMetadata,
};
