import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Pagination from "./Pagination";
import userEvent from "@testing-library/user-event";

import * as utils from "../../utils/math";

// ! vi.mock intercepts and replaces the real math.ts utility file with a fake "mocked" version during testing.
// vi.mock("../../utils/math.ts", () => {
//   // The relative path to the real file you want to intercept.
//   return {
//     range: () => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
//   };
// });

// ! vi.mock cal is hoisted to top of the file
// ! don't put it in beforeEach, only one of theses will actually mock a module ‼️

// When <Pagination /> runs inside render(), it calls range(). Because of vi.mock, it receives your hardcoded array of 10 items. This allows your assertions (expect) to safely verify that exactly 10 HTML elements are rendered with matching text from "1" to "10".To learn more about isolating your code during testing, look into the Vitest Mocking Documentation.
describe("Pagination", () => {
  it("renders correct pagination", () => {
    const limit = 10;
    render(
      <Pagination
        total={100}
        limit={limit}
        currentPage={1}
        // selectPage={() => {}}
      />,
    );

    const pageContainers = screen.getAllByTestId("page-container");

    // ! check the number of buttons
    expect(pageContainers).toHaveLength(limit);
    // === expect(pageContainers.length).toBe(limit);

    // ! check the text content of the buttons
    expect(pageContainers[0]).toHaveTextContent("1");
    expect(pageContainers[1]).toHaveTextContent("2");
    expect(pageContainers[2]).toHaveTextContent("3");
    expect(pageContainers[3]).toHaveTextContent("4");
    expect(pageContainers[4]).toHaveTextContent("5");
    expect(pageContainers[5]).toHaveTextContent("6");
    expect(pageContainers[6]).toHaveTextContent("7");
    expect(pageContainers[7]).toHaveTextContent("8");
    expect(pageContainers[8]).toHaveTextContent("9");
    expect(pageContainers[9]).toHaveTextContent("10");

    // ! check the active button
    expect(pageContainers[0]).toHaveClass("active");
  });

  it("should emit clicked page", async () => {
    const user = userEvent.setup(); // ! Start a "session" with userEvent. All APIs returned by this function share an input device state and a default configuration.
    const handleSelectPage = vi.fn(); // ! mock function that we can check if it was called
    render(
      <Pagination
        total={100}
        limit={10}
        currentPage={1}
        selectPage={handleSelectPage}
      />,
    );

    const pageContainers = screen.getAllByTestId("page-container");
    await user.click(pageContainers[0]);

    expect(handleSelectPage).toHaveBeenCalledOnce();
    expect(handleSelectPage).toHaveBeenCalledWith(1); // ! Ensure that a mock function is called with specific arguments.
    // % Also under the alias expect.toBeCalledWith.
  });

  it("spies on utils", () => {
    vi.spyOn(utils, "range");
    //! this one won't mock the return value, it will just spy
    render(
      <Pagination
        total={100}
        limit={10}
        currentPage={1}
      />)
      expect(utils.range).toHaveBeenCalledWith(1, 11)
  });
});
