import { render, screen } from "@testing-library/react";
import { act } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DATA } from "@/data/resume";
import Sidebar from "./sidebar";

type ObserverCallback = (entries: IntersectionObserverEntry[]) => void;

interface FakeObserver {
  callback: ObserverCallback;
  options?: IntersectionObserverInit;
  observed: Element[];
  disconnects: number;
}

// next/link also creates IntersectionObservers (for prefetching), so the
// sidebar's own observer is identified by the rootMargin it passes.
const SIDEBAR_ROOT_MARGIN = "-20% 0px -55% 0px";

let observers: FakeObserver[] = [];

function sidebarObserver() {
  const observer = observers.find(
    (o) => o.options?.rootMargin === SIDEBAR_ROOT_MARGIN
  );
  if (!observer) throw new Error("Sidebar did not create an observer");
  return observer;
}

function entryFor(id: string, ratio: number) {
  return {
    target: { id } as Element,
    isIntersecting: ratio > 0,
    intersectionRatio: ratio,
  } as IntersectionObserverEntry;
}

function linkFor(label: string) {
  return screen.getByRole("link", { name: new RegExp(`${label}$`) });
}

describe("Sidebar", () => {
  beforeEach(() => {
    observers = [];

    vi.stubGlobal(
      "IntersectionObserver",
      class {
        private readonly entry: FakeObserver;

        constructor(
          callback: ObserverCallback,
          options?: IntersectionObserverInit
        ) {
          this.entry = { callback, options, observed: [], disconnects: 0 };
          observers.push(this.entry);
        }
        observe(target: Element) {
          this.entry.observed.push(target);
        }
        unobserve() {}
        disconnect() {
          this.entry.disconnects++;
        }
        takeRecords() {
          return [];
        }
      }
    );

    for (const id of [
      "about",
      "now",
      "work",
      "education",
      "skills",
      "projects",
      "contact",
    ]) {
      const section = document.createElement("section");
      section.id = id;
      document.body.appendChild(section);
    }
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  it("renders the name, location and all section links", () => {
    render(<Sidebar />);
    expect(
      screen.getByRole("heading", { level: 1, name: DATA.name })
    ).toBeInTheDocument();
    expect(screen.getByText(DATA.location)).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(7);
    expect(linkFor("Experience")).toHaveAttribute("href", "#work");
  });

  it("marks 'About' active by default", () => {
    render(<Sidebar />);
    expect(linkFor("About")).toHaveClass("text-foreground", "bg-muted/50");
    expect(linkFor("Projects")).toHaveClass("text-muted-foreground");
  });

  it("observes every section present in the document", () => {
    render(<Sidebar />);
    expect(sidebarObserver().observed.map((el) => el.id)).toEqual([
      "about",
      "now",
      "work",
      "education",
      "skills",
      "projects",
      "contact",
    ]);
  });

  it("activates the most visible intersecting section", () => {
    render(<Sidebar />);
    const { callback } = sidebarObserver();
    act(() => {
      callback([
        entryFor("work", 0.2),
        entryFor("skills", 0.9),
        entryFor("contact", 0),
      ]);
    });
    expect(linkFor("Skills")).toHaveClass("bg-muted/50");
    expect(linkFor("About")).not.toHaveClass("bg-muted/50");
  });

  it("keeps the current section when nothing is intersecting", () => {
    render(<Sidebar />);
    const { callback } = sidebarObserver();
    act(() => {
      callback([entryFor("work", 0.5)]);
    });
    act(() => {
      callback([entryFor("work", 0)]);
    });
    expect(linkFor("Experience")).toHaveClass("bg-muted/50");
  });

  it("disconnects the observer on unmount", () => {
    const { unmount } = render(<Sidebar />);
    const observer = sidebarObserver();
    unmount();
    expect(observer.disconnects).toBe(1);
  });

  it("does not create an observer when no sections exist", () => {
    document.body.innerHTML = "";
    render(<Sidebar />);
    expect(
      observers.some((o) => o.options?.rootMargin === SIDEBAR_ROOT_MARGIN)
    ).toBe(false);
  });
});
