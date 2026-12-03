import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, it, vi } from "vitest";
import App from "../App";
import { fetchInternships } from "../services/api";

vi.mock("../services/api", () => ({ fetchInternships: vi.fn() }));

it("renders the homepage and footer when internships fail to load", async () => {
  vi.mocked(fetchInternships).mockRejectedValue(new Error("API unavailable"));

  render(<MemoryRouter><App /></MemoryRouter>);

  expect(screen.getByRole("heading", { name: "Find an internship that moves you forward." })).toBeInTheDocument();
  expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  expect(await screen.findByRole("alert")).toHaveTextContent("Could not load internships");
});
