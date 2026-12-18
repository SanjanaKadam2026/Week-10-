import { describe, it, expect } from "vitest";

import { add, subtract } from "./math.js";

describe("Math Functions", () => {

  it("should add two numbers", () => {
    expect(add(10, 20)).toBe(30);
  });

  it("should subtract two numbers", () => {
    expect(subtract(20, 10)).toBe(10);
  });

});