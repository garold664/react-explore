import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ToggleInput } from "./ToggleInput";
// import "@testing-library/jest-dom/vitest";
import userEvent from "@testing-library/user-event";

import "@testing-library/jest-dom/vitest";

describe("ToggleInput", () => {
  it("should not show the input by default", () => {
    render(<ToggleInput />);
    
    expect(screen.queryByRole("textbox", { name: "hello" })).toBeNull();
    expect(screen.getByRole("button", { name: "toggle" })).toBeInTheDocument();
  });

  it("should toggle input visibility and update its value on user interaction", async () => {
    // 1. Initialize user simulation BEFORE rendering 
    const user = userEvent.setup();
    render(<ToggleInput />);
    
    const button = screen.getByRole("button", { name: "toggle" });

    // 2. Open the input
    await user.click(button);
    const input = screen.getByRole("textbox", { name: "hello" });
    expect(input).toBeInTheDocument();

    // 3. Type into the input
    await user.clear(input);
    await user.type(input, "Hello world");
    expect(input).toHaveValue("Hello world");

    // 4. Close the input and verify it left the DOM
    await user.click(button);
    expect(screen.queryByRole("textbox", { name: "hello" })).toBeNull();
  });
});

