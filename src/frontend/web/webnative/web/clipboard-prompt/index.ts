/*
 * Filename: index.ts
 * FullPath: apps/CWSP-transfer/src/frontend/web/webnative/web/clipboard-prompt/index.ts
 * FIND:cwsp-pwa-prompt-pip
 * TAG:cwsp,pwa,clipboard,prompt,pip
 *
 * WHY: public entry for the PWA clipboard prompt. Replaces the Neutralino prompt-window
 * host (a separate native process) with an in-page overlay plus an optional Document
 * Picture-in-Picture surface.
 */

import {
    createClipboardPromptController,
    type ClipboardPromptController
} from "./prompt-controller";

export {
    createClipboardPromptController,
    isDocumentPipSupported
} from "./prompt-controller";
export type { ClipboardPromptController } from "./prompt-controller";
export type { PromptAction, PromptState } from "./prompt-ui";

let controller: ClipboardPromptController | null = null;

/**
 * Start the prompt controller. Idempotent — the shell may call this from more than one
 * boot path.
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
