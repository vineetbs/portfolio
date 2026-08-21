import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DATA } from "@/data/resume";
import Contact from "./Contact";

const sendForm = vi.fn();
const toastError = vi.fn();
const toastSuccess = vi.fn();

vi.mock("@emailjs/browser", () => ({
  default: {
    sendForm: (...args: unknown[]) => sendForm(...args),
  },
}));

vi.mock("sonner", () => ({
  toast: {
    error: (...args: unknown[]) => toastError(...args),
    success: (...args: unknown[]) => toastSuccess(...args),
  },
  Toaster: () => null,
}));

async function fillForm() {
  const user = userEvent.setup();
  await user.type(screen.getByPlaceholderText("Your name"), "Ada");
  await user.type(
    screen.getByPlaceholderText("name@example.com"),
    "ada@example.com"
  );
  await user.type(
    screen.getByPlaceholderText("What are you working on?"),
    "Hello there"
  );
  return user;
}

describe("Contact", () => {
  beforeEach(() => {
    sendForm.mockReset();
    toastError.mockReset();
    toastSuccess.mockReset();
    process.env.NEXT_PUBLIC_SERVICE_ID = "service_1";
    process.env.NEXT_PUBLIC_TEMPLATE_ID = "template_1";
    process.env.NEXT_PUBLIC_PUBLIC_KEY = "public_1";
  });

  afterEach(() => {
    delete process.env.NEXT_PUBLIC_SERVICE_ID;
    delete process.env.NEXT_PUBLIC_TEMPLATE_ID;
    delete process.env.NEXT_PUBLIC_PUBLIC_KEY;
    delete process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  });

  it("renders the section header and a link per social profile", () => {
    render(<Contact />);
    expect(screen.getByText("Contact")).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(
      Object.keys(DATA.contact.social).length
    );
  });

  it("uses the emailjs field names the template expects", () => {
    render(<Contact />);
    expect(screen.getByPlaceholderText("Your name")).toHaveAttribute(
      "name",
      "from_name"
    );
    expect(screen.getByPlaceholderText("name@example.com")).toHaveAttribute(
      "name",
      "from_email"
    );
    expect(
      screen.getByPlaceholderText("What are you working on?")
    ).toHaveAttribute("name", "message");
  });

  it("keeps the inputs as controlled fields", async () => {
    render(<Contact />);
    const user = await fillForm();
    expect(screen.getByPlaceholderText("Your name")).toHaveValue("Ada");
    expect(screen.getByPlaceholderText("name@example.com")).toHaveValue(
      "ada@example.com"
    );
    await user.clear(screen.getByPlaceholderText("Your name"));
    expect(screen.getByPlaceholderText("Your name")).toHaveValue("");
  });

  it("errors without sending when the emailjs keys are missing", async () => {
    delete process.env.NEXT_PUBLIC_SERVICE_ID;
    render(<Contact />);
    const user = await fillForm();

    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(sendForm).not.toHaveBeenCalled();
    expect(toastError).toHaveBeenCalledWith(
      expect.stringContaining("EmailJS keys missing")
    );
  });

  it("falls back to NEXT_PUBLIC_EMAILJS_PUBLIC_KEY for the public key", async () => {
    delete process.env.NEXT_PUBLIC_PUBLIC_KEY;
    process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY = "fallback_key";
    sendForm.mockResolvedValue({ status: 200 });

    render(<Contact />);
    const user = await fillForm();
    await user.click(screen.getByRole("button", { name: "Send message" }));

    await waitFor(() => expect(sendForm).toHaveBeenCalled());
    expect(sendForm).toHaveBeenCalledWith(
      "service_1",
      "template_1",
      expect.any(HTMLFormElement),
      "fallback_key"
    );
  });

  it("sends the form, clears it and reports success", async () => {
    sendForm.mockResolvedValue({ status: 200 });
    render(<Contact />);
    const user = await fillForm();

    await user.click(screen.getByRole("button", { name: "Send message" }));

    await waitFor(() =>
      expect(toastSuccess).toHaveBeenCalledWith(
        "Message sent! I'll get back to you soon."
      )
    );
    expect(screen.getByPlaceholderText("Your name")).toHaveValue("");
    expect(
      screen.getByPlaceholderText("What are you working on?")
    ).toHaveValue("");
    expect(screen.getByRole("button", { name: "Send message" })).toBeEnabled();
  });

  it("disables the button while sending", async () => {
    let resolveSend: (value: unknown) => void = () => {};
    sendForm.mockReturnValue(
      new Promise((resolve) => {
        resolveSend = resolve;
      })
    );

    render(<Contact />);
    const user = await fillForm();
    await user.click(screen.getByRole("button", { name: "Send message" }));

    const sending = screen.getByRole("button", { name: "Sending..." });
    expect(sending).toBeDisabled();

    resolveSend({ status: 200 });
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Send message" })).toBeEnabled()
    );
  });

  it("reports failures and keeps the entered values", async () => {
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});
    sendForm.mockRejectedValue(new Error("network down"));

    render(<Contact />);
    const user = await fillForm();
    await user.click(screen.getByRole("button", { name: "Send message" }));

    await waitFor(() =>
      expect(toastError).toHaveBeenCalledWith(
        "Something went wrong. Please try again."
      )
    );
    expect(screen.getByPlaceholderText("Your name")).toHaveValue("Ada");
    expect(consoleError).toHaveBeenCalled();
    consoleError.mockRestore();
  });
});
