import {expect, it} from "bun:test";
import {formatUnits} from "../src/formatUnits";

it("should be metric", () => {
    expect(formatUnits("C")).toBe("C");
    expect(formatUnits("metric")).toBe("C");
    
    // always metric be default 
    expect(formatUnits("anything" as any)).toBe("C");
});

it("should be imperial", () => {
    expect(formatUnits("F")).toBe("F");
    expect(formatUnits("imperial")).toBe("F");
});
