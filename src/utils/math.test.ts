import { isValidValue } from "./math";
import { describe, it, expect } from "vitest";

describe("isValidValue", () => {
  it("should return false if num is not a number", () => {
    expect(isValidValue(NaN)).toBe(false);
  });

  it("should return false if num is less than 0", () => {
    expect(isValidValue(-1)).toBe(false);
  });

  it("should return false if num is greater than 100", () => {
    expect(isValidValue(101)).toBe(false);
  });

  it("should return true if num is between 0 and 100", () => {
    expect(isValidValue(50)).toBe(true);
  });

  it("should return true if num is 0", () => {
    expect(isValidValue(0)).toBe(true);
  });

  it("should return true if num is 100", () => {
    expect(isValidValue(100)).toBe(true);
  });
});
