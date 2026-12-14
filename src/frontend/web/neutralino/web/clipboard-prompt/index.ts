/*
 * Filename: index.ts
 * FullPath: apps/CWSP-transfer/src/frontend/web/neutralino/web/clipboard-prompt/index.ts
 * Change date and time: 14.40.00_14.12.2026
 * Reason for changes: Public entry for the Document Picture-in-Picture clipboard
 *   prompt. Replaces the Node→PowerShell WinForms toast (clipboard-prompt-host.ts
 *   + resources/clipboard-prompt/prompt-toast.ps1).
 * FIND:cwsp-clipboard-prompt-pip
 * TAG:cwsp,clipboard,prompt,pip,neutralino
 */

import {
    createClipboardPromptController,
    type ClipboardPromptController
} from "./prompt-controller";

export { createClipboardPromptController, isDocumentPipSupported } from "./prompt-controller";
export type { ClipboardPromptController } from "./prompt-controller";
export type { PromptAction, PromptState } from "./prompt-ui";

let controller: ClipboardPromptController | null = null;

/**
 * Start polling the clipboard-prompt control RPC.
 * Idempotent — the shell may call this from more than one boot path.
 */
export function startClipboardPrompt(): ClipboardPromptController {
    controller ??= createClipboardPromptController();
    controller.start();
    return controller;
}

export function stopClipboardPrompt(): void {
    controller?.stop();
    controller = null;
}
