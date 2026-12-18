import { render, screen } from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import { test, expect } from "vitest";

import Counter from "./Counter";

test("should increment counter", async () => {

  const user = userEvent.setup();

  render(<Counter />);

  const button = screen.getByRole("button", {
    name: "Increment"
  });

  await user.click(button);

  expect(
    screen.getByText("Counter: 1")
  ).toBeInTheDocument();

});