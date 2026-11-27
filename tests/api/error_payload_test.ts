import { assert, assertEquals } from "@std/assert";
import * as mutations from "../../src/api/mutations.ts";
import * as queries from "../../src/api/queries.ts";
import { errorPayloadText, isErrorPayload } from "../../src/api/types.ts";

Deno.test("errorPayloadText joins the bodies of messages", () => {
  assertEquals(
    errorPayloadText({
      __typename: "ErrorPayload",
      id: "1",
      messages: [
        { body: "first", level: "ERROR" },
        { body: "second", level: "WARNING" },
      ],
    }),
    "first; second",
  );
});

Deno.test("errorPayloadText reads a legacy message and an empty payload", () => {
  assertEquals(
    errorPayloadText({ __typename: "ErrorPayload", message: "legacy" }),
    "legacy",
  );
  assertEquals(
    errorPayloadText({ __typename: "ErrorPayload", messages: [] }),
    "unknown error",
  );
});

Deno.test("isErrorPayload recognises both shapes, not a success payload", () => {
  assert(isErrorPayload({ __typename: "ErrorPayload", messages: [] }));
  assert(isErrorPayload({ messages: [{ body: "x", level: "ERROR" }] }));
  assert(isErrorPayload({ message: "legacy" }));
  assert(!isErrorPayload({ result: { matches: [] } }));
  assert(!isErrorPayload(null));
});

// SysON 2026.11 removed ErrorPayload.message: a GraphQL document still asking
// for it fails validation before it runs, success or not.
Deno.test("no GraphQL document asks ErrorPayload for message", () => {
  const documents = [...Object.entries(mutations), ...Object.entries(queries)]
    .filter(([, value]) => typeof value === "string") as [string, string][];
  for (const [name, document] of documents) {
    for (const match of document.matchAll(/on ErrorPayload \{([^}]*)/g)) {
      assert(
        !/\bmessage\b/.test(match[1]),
        `${name} asks ErrorPayload for message`,
      );
      assert(
        /\bmessages\b/.test(match[1]),
        `${name} does not ask ErrorPayload for messages`,
      );
    }
  }
});
