import { render, screen } from "@testing-library/react";

import { test, expect } from "vitest";

import User from "./User";

test("should display user props", () => {

  render(
    <User name="Sanjana" role="Developer" />
  );

  expect(
    screen.getByText("Sanjana")
  ).toBeInTheDocument();

  expect(
    screen.getByText("Developer")
  ).toBeInTheDocument();

});