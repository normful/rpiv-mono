# rpiv-todo — local divergence from upstream

This fork (`normful/rpiv-mono`) carries small local patches on top of
`juicesharp/rpiv-mono`. Each entry below is a deliberate, permanent difference.
When an upstream sync conflicts on one of these, resolve by re-applying the
entry — do not "take upstream" to make the conflict go away.

## Patch: drop `includeDeleted` and `removeBlockedBy`

Neither parameter is used in this fork. Both are removed rather than hidden.

### What changes

| Surface | Result |
| --- | --- |
| `tool/types.ts` — `TodoParamsSchema` | keys gone |
| `tool/types.ts` — `TaskMutationParams` | fields gone |
| `state/state-reducer.ts` — `Op` list variant | `includeDeleted` gone; the tombstone filter moves into `formatContent`'s status-filter `else` branch |
| `state/state-reducer.ts` — `update` | removal branch gone; `blockedBy` is add-only, so the field can no longer be emptied by an update |
| `tool/response-envelope.ts` — `formatContent` list case | `statusFilter: "deleted"` is the only way to see tombstones |
| `todo.ts` — `DEFAULT_PROMPT_GUIDELINES` | dependency and list lines rewritten |
| `docs/tool-schema.md`, `.rpiv/guidance/packages/rpiv-todo/tool/architecture.md` | synced |

`list` keeps its default: tombstones hidden unless the filter asks for them.
Selecting `status: "deleted"` now surfaces them — previously that needed
`includeDeleted: true` on top of the filter.

Replay is unaffected: `state/replay.ts` restores the persisted `tasks`/`nextId`
snapshot and never re-runs a stored `params` object.

### Conflict-resolution recipe

The deletions live in regions upstream edits often (`TodoParamsSchema` was
rewritten by batch-create, `DEFAULT_PROMPT_GUIDELINES` by most tool commits).
On a conflicted sync:

1. Keep upstream's new lines.
2. Delete the resurrected `includeDeleted` / `removeBlockedBy` lines again.
3. If upstream rewrote the surrounding block, re-apply the two semantic rules
   above rather than the literal lines.
4. Run `npx vitest run packages/rpiv-todo`. `tool/param-surface.test.ts` fails
   if either key came back — that test is the authority, not the diff.

### Why no "strip the keys at registration" indirection

A wrapper that deletes keys from `TodoParamsSchema` before `registerTool` would
make the diff smaller, but it silently swallows any future upstream parameter
that reuses either name — the merge succeeds, the feature is invisible, and the
bug is a runtime mystery. Real deletion plus a guard test keeps the difference
inspectable.

### Exit path

If `juicesharp/rpiv-mono` accepts these removals upstream, delete this patch and
this section: the fork converges and no conflict surface remains.
