import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import { Badge } from "./badge";
import { Button } from "./button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";
import { Separator } from "./separator";

describe("Avatar", () => {
  it("renders the image when a source is provided", () => {
    render(
      <Avatar className="size-12">
        <AvatarImage src="/logo.png" alt="Company logo" />
        <AvatarFallback>C</AvatarFallback>
      </Avatar>
    );
    expect(screen.getByAltText("Company logo")).toHaveAttribute(
      "src",
      "/logo.png"
    );
  });

  it("renders nothing for an image without a source", () => {
    const { container } = render(<AvatarImage alt="missing" />);
    expect(container).toBeEmptyDOMElement();
  });

  it("hides the image once loading fails", () => {
    render(<AvatarImage src="/broken.png" alt="Broken logo" />);
    fireEvent.error(screen.getByAltText("Broken logo"));
    expect(screen.queryByAltText("Broken logo")).not.toBeInTheDocument();
  });

  it("falls back to an empty alt attribute", () => {
    const { container } = render(<AvatarImage src="/logo.png" />);
    expect(container.querySelector("img")).toHaveAttribute("alt", "");
  });
});

describe("Button", () => {
  it("renders a button element by default", () => {
    render(<Button>Send</Button>);
    expect(screen.getByRole("button", { name: "Send" }).tagName).toBe("BUTTON");
  });

  it("renders the child element when asChild is set", () => {
    render(
      <Button asChild>
        <a href="#projects">View Projects</a>
      </Button>
    );
    const link = screen.getByRole("link", { name: "View Projects" });
    expect(link).toHaveAttribute("href", "#projects");
    expect(link.className).toContain("inline-flex");
  });

  it("applies variant, size and custom classes", () => {
    render(
      <Button variant="outline" size="sm" className="rounded-full">
        Outline
      </Button>
    );
    const button = screen.getByRole("button", { name: "Outline" });
    expect(button.className).toContain("border-input");
    expect(button.className).toContain("h-8");
    expect(button.className).toContain("rounded-full");
  });

  it("forwards click handlers and the disabled state", () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Disabled
      </Button>
    );
    const button = screen.getByRole("button", { name: "Disabled" });
    fireEvent.click(button);
    expect(button).toBeDisabled();
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe("Badge", () => {
  it("uses the default variant styles", () => {
    render(<Badge>New</Badge>);
    expect(screen.getByText("New").className).toContain("bg-primary");
  });

  it("merges the secondary variant with custom classes", () => {
    render(
      <Badge variant="secondary" className="font-mono">
        NestJS
      </Badge>
    );
    const badge = screen.getByText("NestJS");
    expect(badge.className).toContain("bg-secondary");
    expect(badge.className).toContain("font-mono");
  });
});

describe("Card", () => {
  it("renders every sub-component", () => {
    render(
      <Card className="glass">
        <CardHeader>
          <CardTitle>Title</CardTitle>
          <CardDescription>Description</CardDescription>
        </CardHeader>
        <CardContent>Content</CardContent>
        <CardFooter>Footer</CardFooter>
      </Card>
    );
    expect(screen.getByRole("heading", { name: "Title" })).toBeInTheDocument();
    expect(screen.getByText("Description").tagName).toBe("P");
    expect(screen.getByText("Content")).toBeInTheDocument();
    expect(screen.getByText("Footer").className).toContain("items-center");
  });
});

describe("Separator", () => {
  it("is horizontal by default and decorative", () => {
    const { container } = render(<Separator />);
    const separator = container.firstElementChild as HTMLElement;
    expect(separator).toHaveAttribute("data-orientation", "horizontal");
    expect(separator.className).toContain("w-full");
  });

  it("supports a vertical orientation", () => {
    const { container } = render(
      <Separator orientation="vertical" decorative={false} />
    );
    const separator = container.firstElementChild as HTMLElement;
    expect(separator).toHaveAttribute("data-orientation", "vertical");
    expect(separator.className).toContain("w-[1px]");
    expect(separator).toHaveAttribute("role", "separator");
  });
});
