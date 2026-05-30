import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ToggleInput } from "./ToggleInput";
// import "@testing-library/jest-dom/vitest";

describe("ToggleInput", () => {
  it("should render", () => {
    render(<ToggleInput />);
    const input = screen.queryByRole("button", { name: "hello" });
    expect(input).not.toBeInTheDocument();
  });
});
