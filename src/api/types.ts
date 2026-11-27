/**
 * TypeScript types for SysON/Sirius Web GraphQL API responses
 *
 * @module lib/syson/api/types
 */

// ============================================================================
// Core types
// ============================================================================

export interface GqlProject {
  id: string;
  name: string;
  natures?: { name: string }[];
  currentEditingContext?: { id: string };
}

export interface GqlObject {
  id: string;
  kind: string;
  label: string;
  iconURLs?: string[];
}

export interface GqlDocument {
  id: string;
  name: string;
  kind: string;
}

export interface GqlRepresentation {
  id: string;
  label: string;
  kind: string;
}

export interface GqlStereotype {
  id: string;
  label: string;
}

export interface GqlChildCreationDescription {
  id: string;
  label: string;
  iconURL?: string[];
}

export interface GqlRootObjectCreationDescription {
  id: string;
  label: string;
}

export interface GqlDomain {
  id: string;
  label: string;
}

export interface GqlProjectTemplate {
  id: string;
  label: string;
}

// ============================================================================
// Pagination
// ============================================================================

export interface GqlPageInfo {
  count: number;
  hasNextPage: boolean;
  endCursor?: string;
}

export interface GqlEdge<T> {
  node: T;
  cursor: string;
}

export interface GqlConnection<T> {
  edges: GqlEdge<T>[];
  pageInfo: GqlPageInfo;
}

// ============================================================================
// Query result types
// ============================================================================

export interface ListProjectsResult {
  viewer: {
    projects: GqlConnection<GqlProject>;
  };
}

export interface GetProjectResult {
  viewer: {
    project: GqlProject;
  };
}

export interface GetObjectResult {
  viewer: {
    editingContext: {
      object: GqlObject;
    };
  };
}

export interface QueryBasedStringResult {
  viewer: {
    editingContext: {
      object: {
        id: string;
        label: string;
        queryBasedString: string;
      };
    };
  };
}

export interface QueryBasedObjectsResult {
  viewer: {
    editingContext: {
      object: {
        id: string;
        label: string;
        queryBasedObjects: GqlObject[];
      };
    };
  };
}

export interface SearchResult {
  viewer: {
    editingContext: {
      search: {
        result?: {
          matches: GqlObject[];
        };
      } | ErrorPayload;
    };
  };
}

export interface GetStereotypesResult {
  viewer: {
    editingContext: {
      stereotypes: {
        edges: GqlEdge<GqlStereotype>[];
      };
    };
  };
}

export interface GetChildCreationDescriptionsResult {
  viewer: {
    editingContext: {
      childCreationDescriptions: GqlChildCreationDescription[];
    };
  };
}

export interface GetDomainsResult {
  viewer: {
    editingContext: {
      domains: GqlDomain[];
    };
  };
}

export interface GetRootObjectCreationDescriptionsResult {
  viewer: {
    editingContext: {
      rootObjectCreationDescriptions: GqlRootObjectCreationDescription[];
    };
  };
}

export interface GetProjectTemplatesResult {
  viewer: {
    allProjectTemplates: GqlProjectTemplate[];
  };
}

// ============================================================================
// Error payload
// ============================================================================

/** One message of a Sirius Web / SysON ErrorPayload. */
export interface SysonMessage {
  body: string;
  level: string;
}

/**
 * SysON's ErrorPayload: `messages: [Message!]!` (`message: String` was
 * removed from the schema; SysON 2026.11 rejects queries that still ask for
 * it). `message` is kept optional so an older server's answer still reads.
 */
export interface ErrorPayload {
  __typename: "ErrorPayload";
  id?: string;
  messages?: SysonMessage[];
  message?: string;
}

/** Whether a GraphQL union member is an ErrorPayload. */
export function isErrorPayload(value: unknown): value is ErrorPayload {
  return typeof value === "object" && value !== null &&
    ((value as { __typename?: string }).__typename === "ErrorPayload" ||
      "messages" in value || "message" in value);
}

/** The payload's messages as one line ("unknown error" when empty). */
export function errorPayloadText(payload: ErrorPayload): string {
  const bodies = (payload.messages ?? [])
    .map((m) => m?.body)
    .filter((b): b is string => typeof b === "string" && b.length > 0);
  if (bodies.length > 0) return bodies.join("; ");
  return payload.message ?? "unknown error";
}

// ============================================================================
// Mutation result types
// ============================================================================

export interface CreateProjectResult {
  createProject:
    | {
      __typename: "CreateProjectSuccessPayload";
      id: string;
      project: GqlProject;
    }
    | ErrorPayload;
}

export interface DeleteProjectResult {
  deleteProject:
    | { __typename: "SuccessPayload"; id: string }
    | ErrorPayload;
}

export interface CreateDocumentResult {
  createDocument:
    | {
      __typename: "CreateDocumentSuccessPayload";
      id: string;
      document: GqlDocument;
    }
    | ErrorPayload;
}

export interface CreateRootObjectResult {
  createRootObject:
    | {
      __typename: "CreateRootObjectSuccessPayload";
      id: string;
      object: GqlObject;
    }
    | ErrorPayload;
}

export interface CreateChildResult {
  createChild:
    | {
      __typename: "CreateChildSuccessPayload";
      id: string;
      object: GqlObject;
      messages?: { body: string; level: string }[];
    }
    | ErrorPayload;
}

export interface RenameTreeItemResult {
  renameTreeItem:
    | { __typename: "SuccessPayload"; id: string }
    | ErrorPayload;
}

export interface DeleteTreeItemResult {
  deleteTreeItem:
    | { __typename: "SuccessPayload"; id: string }
    | ErrorPayload;
}

export interface EditTextfieldResult {
  editTextfield:
    | { __typename: "SuccessPayload"; id: string }
    | ErrorPayload;
}

// Field names use aliases (objValue, objsValue, strValue, etc.)
// to avoid GraphQL "fields have different list shapes" conflict
export interface EvaluateExpressionResult {
  evaluateExpression:
    | {
      __typename: "EvaluateExpressionSuccessPayload";
      result:
        | { __typename: "ObjectExpressionResult"; objValue: GqlObject }
        | { __typename: "ObjectsExpressionResult"; objsValue: GqlObject[] }
        | { __typename: "StringExpressionResult"; strValue: string }
        | { __typename: "BooleanExpressionResult"; boolValue: boolean }
        | { __typename: "IntExpressionResult"; intValue: number }
        | { __typename: "VoidExpressionResult" };
    }
    | ErrorPayload;
}

export interface InsertTextualSysMLv2Result {
  insertTextualSysMLv2:
    | { __typename: "SuccessPayload"; id: string }
    | ErrorPayload;
}

export interface CreateRepresentationResult {
  createRepresentation:
    | {
      __typename: "CreateRepresentationSuccessPayload";
      id: string;
      representation: GqlRepresentation;
    }
    | ErrorPayload;
}

export interface ListRepresentationsResult {
  viewer: {
    editingContext: {
      representations: {
        edges: GqlEdge<GqlRepresentation>[];
      };
    };
  };
}

export interface GetRepresentationDescriptionsResult {
  viewer: {
    editingContext: {
      representationDescriptions: {
        edges: GqlEdge<{ id: string; label: string }>[];
      };
    };
  };
}

export interface DropOnDiagramResult {
  dropOnDiagram:
    | { __typename: "DropOnDiagramSuccessPayload"; id: string }
    | ErrorPayload;
}

export interface ArrangeAllResult {
  arrangeAll:
    | { __typename: "SuccessPayload"; id: string }
    | ErrorPayload;
}
