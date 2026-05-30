import { afterEach, expect, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import * as matchers from '@testing-library/jest-dom/matchers';

// ! Explicitly inject the testing-library matchers directly into Vitest
expect.extend(matchers);

afterEach(() => {
  cleanup(); // ! Unmounts React trees that were mounted with render.
  vi.clearAllMocks(); // ! This is useful if you need to clean up mocks between different assertions within a test.
});
