import { describe, expect, it } from "vitest";
import { DEFAULT_PROMPT_GUIDELINES } from "../todo.ts";
import { TodoParamsSchema } from "./types.ts";

// This fork removes two upstream parameters the model never used (`includeDeleted`
// and `removeBlockedBy`). The removals are ordinary line deletions, so an upstream
// sync can silently restore one — a merge that looks clean while the parameter comes
// back. This test is the authority on the local surface: see
// `.rpiv/guidance/packages/rpiv-todo/fork-divergence.md` for the resolution recipe.
const REMOVED_PARAMS = ["includeDeleted", "removeBlockedBy"] as const;

describe("local parameter surface", () => {
	it("does not register the parameters this fork removed", () => {
		const registered = Object.keys(TodoParamsSchema.properties);
		// Positive control: the negative assertions below cannot pass vacuously.
		expect(registered).toContain("action");
		for (const param of REMOVED_PARAMS) expect(registered).not.toContain(param);
	});

	it("does not describe the removed parameters in the built-in prompt guidelines", () => {
		const copy = DEFAULT_PROMPT_GUIDELINES.join("\n");
		for (const param of REMOVED_PARAMS) expect(copy).not.toContain(param);
	});
});
