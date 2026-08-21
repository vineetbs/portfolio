import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cn, formatDate } from "./utils";

describe("cn", () => {
  it("joins class names", () => {
    expect(cn("a", "b")).toBe("a b");
  });

  it("ignores falsy values", () => {
    expect(cn("a", false, undefined, null, "b")).toBe("a b");
  });

  it("supports conditional object and array syntax", () => {
    expect(cn(["a", { b: true, c: false }])).toBe("a b");
  });

  it("lets later tailwind classes win over conflicting earlier ones", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
    expect(cn("text-sm text-muted-foreground", "text-lg")).toBe(
      "text-muted-foreground text-lg"
    );
  });

  it("returns an empty string with no input", () => {
    expect(cn()).toBe("");
  });
});

describe("formatDate", () => {
  const NOW = new Date("2024-06-15T12:00:00.000Z");

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns 'Today' for the same day", () => {
    expect(formatDate("2024-06-15")).toBe("Today");
  });

  it("appends days for dates within the last week", () => {
    expect(formatDate("2024-06-12")).toBe("June 12, 2024 (3d ago)");
  });

  it("appends weeks for dates within the last month", () => {
    expect(formatDate("2024-05-25")).toBe("May 25, 2024 (3w ago)");
  });

  it("appends months for dates within the last year", () => {
    expect(formatDate("2024-01-15")).toBe("January 15, 2024 (5mo ago)");
  });

  it("appends years for older dates", () => {
    expect(formatDate("2021-06-15")).toBe("June 15, 2021 (3y ago)");
  });

  it("accepts full ISO timestamps without appending a time to them", () => {
    expect(formatDate("2024-06-01T00:00:00")).toBe("June 1, 2024 (2w ago)");
  });

  it("uses the absolute difference for future dates", () => {
    expect(formatDate("2024-06-25")).toBe("June 25, 2024 (1w ago)");
  });
});
