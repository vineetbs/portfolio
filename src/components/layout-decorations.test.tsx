import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import GradientMesh from "./gradient-mesh";
import HeroParallax from "./hero-parallax";
import ScrollProgress from "./scroll-progress";
import { ThemeProvider } from "./theme-provider";
import { Toaster } from "./ui/sonner";

describe("GradientMesh", () => {
  it("renders three decorative blobs hidden from assistive tech", () => {
    const { container } = render(<GradientMesh />);
    const mesh = container.firstElementChild!;
    expect(mesh).toHaveClass("gradient-mesh");
    expect(mesh).toHaveAttribute("aria-hidden");
    expect(mesh.querySelectorAll(".blob")).toHaveLength(3);
  });
});

describe("HeroParallax", () => {
  it("renders its children inside the animated wrapper", () => {
    render(
      <HeroParallax>
        <h1>Hero</h1>
      </HeroParallax>
    );
    expect(screen.getByRole("heading", { name: "Hero" })).toBeInTheDocument();
  });
});

describe("ScrollProgress", () => {
  it("renders a full width progress bar", () => {
    const { container } = render(<ScrollProgress />);
    const bar = container.firstElementChild as HTMLElement;
    expect(bar).toHaveClass("scroll-progress");
    expect(bar.style.width).toBe("100%");
  });
});

describe("ThemeProvider", () => {
  it("renders children and applies the theme attribute", () => {
    render(
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
        <span>Themed</span>
      </ThemeProvider>
    );
    expect(screen.getByText("Themed")).toBeInTheDocument();
    expect(document.documentElement).toHaveClass("dark");
    document.documentElement.classList.remove("dark");
  });
});

describe("Toaster", () => {
  it("renders the sonner notification region", () => {
    render(<Toaster />);
    expect(
      screen.getByRole("region", { name: /notifications/i })
    ).toBeInTheDocument();
  });
});
