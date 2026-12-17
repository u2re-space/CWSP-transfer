/**
 * Open relay identity check (operator choice): any well-formed device ID may
 * connect without a credential the hub has to know. Wildcards and empty ids are
 * routing selectors, never identities.
 */
export function isValidRelayIdentity(userId: string | undefined): boolean {
    const id = String(userId || "").trim();
    if (!id || id === "*") return false;
    if (/^(all|broadcast|self)$/i.test(id)) return false;
    // No control characters or list separators smuggled into an identity.
    return !/[\s,;]/.test(id);
}
