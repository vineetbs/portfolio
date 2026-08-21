/**
 * Normalizes an unknown thrown value into a readable message.
 * Covers Errors, EmailJS-style `{ status, text }` responses and plain strings.
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;

  if (error && typeof error === "object") {
    const candidate = error as { text?: unknown; message?: unknown; status?: unknown };
    if (typeof candidate.text === "string" && candidate.text.length > 0) {
      return candidate.text;
    }
    if (typeof candidate.message === "string" && candidate.message.length > 0) {
      return candidate.message;
    }
    if (typeof candidate.status === "number") {
      return `Request failed with status ${candidate.status}`;
    }
  }

  return "Unknown error";
}

/** HTTP-ish status code carried by the thrown value, when there is one. */
export function getErrorStatus(error: unknown): number | undefined {
  if (error && typeof error === "object") {
    const status = (error as { status?: unknown }).status;
    if (typeof status === "number") return status;
  }
  return undefined;
}

/**
 * Logs an error with its originating context so failures are never swallowed,
 * even when the UI shows a friendly message instead.
 */
export function logError(context: string, error: unknown): void {
  console.error(`[${context}] ${getErrorMessage(error)}`, error);
}
