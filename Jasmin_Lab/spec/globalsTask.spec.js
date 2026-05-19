const { sum, positive } = require("../index.js");

describe("testing math utilities", () => {
  it("sum function should equal to sum of the values", () => {
    expect(sum([1, 2, 3])).toBe(6);
  });

  it("positive function should equal to positive values", () => {
    expect(positive([1, -2, 3])).toEqual([1, 3]);
  });
});
