import { expect, test } from "@rstest/core";
import {
    bar_to_depth,
    depth_to_bar,
    ead,
    fo2_to_fn2,
    partial_pressure,
} from "../src/math";

test("converts depth to pressure and back", () => {
    expect(depth_to_bar(0 as Meters)).toBe(1);
    expect(depth_to_bar(30 as Meters)).toBe(4);
    expect(bar_to_depth(1 as Bar)).toBe(0);
    expect(bar_to_depth(4 as Bar)).toBe(30);
});

test("converts oxygen fraction to nitrogen fraction", () => {
    expect(fo2_to_fn2(0.21 as Fraction)).toBe(0.79);
    expect(fo2_to_fn2(0.4 as Fraction)).toBe(0.6);
});

test("calculates partial pressure", () => {
    expect(partial_pressure(4 as Bar, 0.79 as Fraction)).toBe(3.16);
});

test("calculates equivalent air depth", () => {
    expect(
        Math.abs(ead(33 as Meters, 0.32 as Fraction) - 27.0126582278481),
    ).toBeLessThan(1e-12);
});
