"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { logError } from "@/lib/errors";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    logError(error.digest ? `page:${error.digest}` : "page", error);
  }, [error]);

  return (
    <main className="flex min-h-[60dvh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-xl font-bold font-heading">Something went wrong</h1>
      <p className="max-w-md text-sm text-muted-foreground">
        This section failed to render. Try again, and if it keeps happening
        reach out and I&apos;ll take a look.
      </p>
      {error.digest && (
        <p className="font-mono text-xs text-muted-foreground/70">
          Reference: {error.digest}
        </p>
      )}
      <Button onClick={reset} className="rounded-lg font-medium">
        Try again
      </Button>
    </main>
  );
}
