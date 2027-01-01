import { createTrip } from "2ch-trip";
import verify from "./verify.cjs";

export const result = verify("ESM", createTrip);

console.log(result);
