import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Dock, DockIcon, dockVariants } from "./dock";

describe("dockVariants", () => {
  it("merges custom classes into the base classes", () => {
    expect(dockVariants({ className: "custom" })).toContain("custom");
    expect(dockVariants({})).toContain("rounded-full");
  });
});

describe("Dock", () => {
  it("renders its icon children", () => {
    render(
      <Dock>
        <DockIcon>
          <span>first</span>
        </DockIcon>
        <DockIcon>
          <span>second</span>
        </DockIcon>
      </Dock>
    );
    expect(screen.getByText("first")).toBeInTheDocument();
    expect(screen.getByText("second")).toBeInTheDocument();
  });

  it("passes non-element children through untouched", () => {
    const { container } = render(<Dock>{"plain text"}</Dock>);
    expect(container.textContent).toBe("plain text");
  });

  it("applies the dock class names", () => {
    const { container } = render(
      <Dock className="my-dock">
        <DockIcon>icon</DockIcon>
      </Dock>
    );
    const dock = container.firstElementChild as HTMLElement;
    expect(dock.className).toContain("my-dock");
    expect(dock.className).toContain("items-center");
  });

  it("tracks pointer movement without unmounting its children", () => {
    const { container } = render(
      <Dock magnification={80} distance={100}>
        <DockIcon>
          <span>icon</span>
        </DockIcon>
      </Dock>
    );
    const dock = container.firstElementChild as HTMLElement;
    fireEvent.mouseMove(dock, { pageX: 120 });
    fireEvent.mouseLeave(dock);
    expect(screen.getByText("icon")).toBeInTheDocument();
  });
});

describe("DockIcon", () => {
  it("merges custom classes", () => {
    const { container } = render(
      <Dock>
        <DockIcon className="size-10">a</DockIcon>
      </Dock>
    );
    const icon = container.querySelector(".size-10") as HTMLElement;
    expect(icon).toBeInTheDocument();
    expect(icon.className).toContain("aspect-square");
  });
});
