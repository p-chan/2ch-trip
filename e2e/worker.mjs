import cjs from "./cjs.cjs";
import { result } from "./esm.mjs";

export default {
  fetch: () => new Response(`${result}, ${cjs.result}`),
};
