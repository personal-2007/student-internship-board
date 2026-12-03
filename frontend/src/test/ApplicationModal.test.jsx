import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ApplicationModal from "../components/ApplicationModal";

describe("ApplicationModal", () => {
  it("shows required form validation", () => {
    render(<ApplicationModal internship={{ id: "INT-101", title: "Frontend Intern" }} onClose={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: "Submit Application" }));
    expect(screen.getByText("Full name is required.")).toBeInTheDocument();
    expect(screen.getByText("Email address is required.")).toBeInTheDocument();
  });

  it("closes with Escape", () => {
    const close = vi.fn();
    render(<ApplicationModal internship={{ id: "INT-101", title: "Frontend Intern" }} onClose={close} />);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(close).toHaveBeenCalled();
  });
});
