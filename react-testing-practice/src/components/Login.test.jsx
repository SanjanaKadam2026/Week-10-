import { render, screen } from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import { test, expect } from "vitest";

import Login from "./Login";

test("should accept email and password", async () => {

  const user = userEvent.setup();

  render(<Login />);

  const email = screen.getByLabelText("Email");

  const password = screen.getByLabelText("Password");

  await user.type(email, "test@gmail.com");

  await user.type(password, "123456");

  expect(email).toHaveValue("test@gmail.com");

  expect(password).toHaveValue("123456");

});