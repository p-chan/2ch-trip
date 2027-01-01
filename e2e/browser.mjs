import cjs from "./cjs.cjs";
import { result } from "./esm.mjs";

document.body.textContent = `${result}, ${cjs.result}`;
