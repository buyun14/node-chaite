import path from "node:path";
import { fileURLToPath } from "node:url";

//#region src/__dirname.ts
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//#endregion
export { __dirname as t };