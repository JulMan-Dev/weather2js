import {FormatedUnit, Unit} from "./index";

export function formatUnits<U extends Unit>(unit: U): FormatedUnit<U> {
    switch (unit) {
        case "C":
        case "metric":
            return "C" as FormatedUnit<U>;

        case "F":
        case "imperial":
            return "F" as FormatedUnit<U>;

        default:
            return "C" as FormatedUnit<U>;
    }
}