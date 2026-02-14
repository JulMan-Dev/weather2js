import axios from 'axios';
import { parseStringPromise as parseString } from 'xml2js';

const api = axios.create({
    baseURL: 'https://weather.service.msn.com',
    responseType: 'text'
});

export type Unit = 'C' | 'F' | 'metric' | 'imperial';

export type FormatedUnit<T extends Unit> = T extends 'C' | 'F' ? T : T extends 'metric' ? 'C' : 'F';

export interface WeatherOptions {
    query: string;
    language?: string;
    units?: Unit;
    timeout?: number;
}

export interface WeatherResponse {
    query: string;
    results: WeatherResult[];
}

export interface WeatherResult {
    location: WeatherLocation;
    current: WeatherCurrent;
    forecast: WeatherForecast[];
}

export interface WeatherLocation {
    name: string;
    zipcode: string;
    coords: {
        lat: number;
        lon: number;
    };
    timezone: number;
    alert: string;
    unit: Unit;
    url: string;
}

export interface WeatherCurrent {
    temperature: number;
    sky: WeatherSky;
    wind: WeatherWind;
    observation: {
        time: string;
        point: string
    },
    humidity: number;
    day: string;
    shortday: string;
    imageUrl: string;
    feelsLike: number;
}

export interface WeatherSky {
    code: number;
    text: string;
}

export interface WeatherWind {
    speed: number;
    display: string;
}

export interface WeatherForecast {
    low: number;
    high: number;
    sky: WeatherSky;
    date: Date,
    day: string;
    shortday: number;
    precip: number;
}

function formatUnits<U extends Unit>(unit: U): FormatedUnit<U> {
    switch (unit) {
        case 'C':
        case 'metric':
            return 'C' as FormatedUnit<U>;

        case 'F':
        case 'imperial':
            return 'F' as FormatedUnit<U>;

        default:
            return 'C' as FormatedUnit<U>;
    }
}

async function sendRequest(options: WeatherOptions) {
    return await api({
        url: '/find.aspx',
        params: {
            src: 'outlook',
            weadegreetype: formatUnits(options.units),
            culture: options.language ?? 'en-US',
            weasearchstr: options.query
        },
        timeout: options.timeout ?? 5000
    });
}

export async function query(options: WeatherOptions): Promise<WeatherResponse> {
    const response = await sendRequest(options);

    if (response.data.indexOf('<') != 0) {
        if (response.data.search(/not found/i) != -1)
            throw new Error('Location not found');
        
        throw new Error(`Invalid response`);
    }

    let data = await parseString(response.data, {
        charkey: 'C$',
        attrkey: 'A$',
        explicitArray: true
    });

    if (!data?.weatherdata?.weather)
        throw new Error('Invalid response');

    if (data.weatherdata.weather['A$'] && data.weatherdata.weather['A$'].errormessage)
        throw new Error(data.weatherdata.weather['A$'].errormessage);

    if (!Array.isArray(data.weatherdata.weather))
        throw new Error('Invalid response');

    let newData: WeatherResponse = {
        query: options.query,
        results: data.weatherdata.weather.map(data => {
            let relativeImageUrl = data['A$'].imagerelativeurl;

            return {
                location: {
                    name: data['A$'].weatherlocationname,
                    zipcode: data['A$'].zipcode,
                    coords: {
                        lat: parseFloat(data['A$'].lat),
                        lon: parseFloat(data['A$'].long)
                    },
                    timezone: parseInt(data['A$'].timezone),
                    alert: data['A$'].alert,
                    unit: formatUnits(options.units),
                    url: data['A$'].url
                },
                current: {
                    temperature: parseFloat(data.current[0]['A$'].temperature),
                    sky: {
                        code: parseInt(data.current[0]['A$'].skycode),
                        text: data.current[0]['A$'].skytext
                    },
                    observation: {
                        time: data.current[0]['A$'].observationtime,
                        point: data.current[0]['A$'].observationpoint
                    },
                    feelsLike: parseFloat(data.current[0]['A$'].feelslike),
                    humidity: parseInt(data.current[0]['A$'].humidity),
                    wind: {
                        speed: parseFloat(data.current[0]['A$'].windspeed),
                        display: data.current[0]['A$'].winddisplay,
                    },
                    day: data.current[0]['A$'].day,
                    shortday: data.current[0]['A$'].shortday,
                    imageUrl: `${relativeImageUrl}law/${data.current[0]['A$'].skycode}.gif`,
                },
                forecast: data.forecast.map(({ ['A$']: data }) => {
                    return {
                        low: parseFloat(data.low),
                        high: parseFloat(data.high),
                        sky: {
                            code: parseInt(data.skycodeday),
                            text: data.skytextday
                        },
                        date: new Date(data.date),
                        day: data.day,
                        shortday: data.shortday,
                        precip: parseInt(data.precip || '0') / 100
                    };
                })
            }
        })
    };

    return newData;
}
