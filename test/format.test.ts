import {expect, it} from "bun:test";
import {z} from "zod";
import {query} from "../src";
// @ts-ignore
import {WeatherResponse} from "./pattern";

const CITIES = [
    "Paris, France",
    "NY, US",
    "London, UK"
];

it.each(CITIES)("should match pattern for %s", async (q) => {
    const results = await query({ query: q, units: "metric" });
    
    expect(() => WeatherResponse.parse(results)).not.toThrowError(z.ZodError);
    
    expect(results.query).toBe(q);
});
