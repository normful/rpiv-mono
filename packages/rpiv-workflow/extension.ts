/**
 * rpiv-workflow — thin Pi extension entry. `package.json` `pi.extensions` points
 * here, NOT at `./index.ts`: the barrel statically re-exports the whole runtime
 * (~530ms) and would tax every session. This pulls only the one registrar
 * (`/wf` registration is itself lazy); the barrel stays the embedder API surface.
 */

import { registerWorkflowCommand } from "./command.ts";
import type { WorkflowHost } from "./host.ts";

/** Host ports the `default` needs; Pi's `ExtensionAPI` structurally satisfies it. */
type ExtensionHost = WorkflowHost;

export default function (host: ExtensionHost): void {
	registerWorkflowCommand(host);
}
