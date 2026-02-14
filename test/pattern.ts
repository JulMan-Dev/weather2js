import {z} from "zod";

export const WeatherSky = z.object({
    code: z.number(),
    text: z.string(),
});

export const WeatherForecast = z.object({
    low: z.number(),
    high: z.number(),
    sky: WeatherSky,
    date: z.date(),
    day: z.string(),
    shortday: z.string(),
    precip: z.number(),
});

export const WeatherWind = z.object({
    speed: z.number(),
    display: z.string(),
});

export const WeatherCurrent = z.object({
    temperature: z.number(),
    sky: WeatherSky,
    wind: WeatherWind,
    observation: z.object({
        time: z.string(),
        point: z.string(),
    }),
    humidity: z.number(),
    day: z.string(),
    shortday: z.string(),
    imageUrl: z.string(),
    feelsLike: z.number(),
});

export const WeatherLocation = z.object({
    name: z.string(),
    zipcode: z.string().or(z.undefined()),
    coords: z.object({
        lat: z.number(),
        lon: z.number(),
    }),
    timezone: z.number(),
    alert: z.string(),
    unit: z.enum(["C", "F"]),
    url: z.string(),
});

export const WeatherResult = z.object({
    location: WeatherLocation,
    current: WeatherCurrent,
    forecast: z.array(WeatherForecast),
})

export const WeatherResponse = z.object({
    query: z.string(),
    results: z.array(WeatherResult),
});
