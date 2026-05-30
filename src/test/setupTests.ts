import { afterEach, expect } from "vitest";
import { cleanup } from "@testing-library/react";
import * as matchers from '@testing-library/jest-dom/matchers';

// ! Explicitly inject the testing-library matchers directly into Vitest
expect.extend(matchers);
afterEach(() => {
  cleanup();
});
