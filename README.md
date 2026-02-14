# weather2js

Easy-to-use Bing Weather forecast API bindings for TypeScript/JavaScript.

> Based on [weather-js](https://www.npmjs.com/package/weather-js) package,
> can be considered as a rewrite in TypeScript.

## Usage

This package only exports one method: `query`.

> TSDoc is packaged in, your editor should be able to use it.

```ts
import { query } from "weather2js";

const results = await query({ query: "Paris, France", units: "metric" });

console.log(JSON.stringify(results, null, 2));
```

Produces something like this:

```json
{
  "query": "Paris, France",
  "results": [
    {
      "location": {
        "name": "Paris, France",
        "coords": { "lat": 48.856, "lon": 2.35 },
        "timezone": 0,
        "alert": "",
        "unit": "C",
        "url": "http://a.msn.com/54/en-US/ct48.856,2.35?ctsrc=outlook"
      },
      "current": {
        "temperature": 3,
        "sky": { "code": 28, "text": "Mostly cloudy" },
        "observation": {
          "time": "15:45:00",
          "point": "Paris, Paris, France"
        },
        "feelsLike": -4,
        "humidity": 62,
        "wind": { "speed": 20, "display": "20 km/h North" },
        "day": "Saturday",
        "shortday": "Sat",
        "imageUrl": "http://assets.msn.com/weathermapdata/1/static/weather4/en-us/law/28.gif"
      },
      "forecast": [
        {
          "low": -2,
          "high": 4,
          "sky": { "code": 28, "text": "Mostly cloudy" },
          "date": "2026-02-14T00:00:00.000Z",
          "day": "Saturday",
          "shortday": "Sat",
          "precip": 0.05
        },
        {
          "low": 6,
          "high": 7,
          "sky": { "code": 6, "text": "Rain and snow showers" },
          "date": "2026-02-15T00:00:00.000Z",
          "day": "Sunday",
          "shortday": "Sun",
          "precip": 0.95
        },
        {
          "low": 5,
          "high": 10,
          "sky": { "code": 9, "text": "Light rain" },
          "date": "2026-02-16T00:00:00.000Z",
          "day": "Monday",
          "shortday": "Mon",
          "precip": 0.64
        },
        {
          "low": 2,
          "high": 9,
          "sky": { "code": 30, "text": "Partly sunny" }, 
          "date": "2026-02-17T00:00:00.000Z",
          "day": "Tuesday",
          "shortday": "Tue",
          "precip": 0.22
        },
        {
          "low": 2,
          "high": 7,
          "sky": { "code": 9, "text": "Light rain" },
          "date": "2026-02-18T00:00:00.000Z",
          "day": "Wednesday",
          "shortday": "Wed",
          "precip": 0.8
        }
      ]
    }
  ]
}
```

See TSDoc for options and results. 
