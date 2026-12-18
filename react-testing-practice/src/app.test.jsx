import { render, screen } from "@testing-library/react";
import { test, expect } from "vitest";

import App from "./App";

test("should display heading", () => {

  render(<App />);

  expect(
    screen.getByText("Hello React")
  ).toBeInTheDocument();

});