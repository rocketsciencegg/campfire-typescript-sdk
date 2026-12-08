/**
 * Generate the SDK from campfire.json and compile it. Does not download
 * a new spec and does not publish.
 */
import { scriptArgs } from "./exec.ts";
import { generateSdk } from "./sdk-gen.ts";

if (scriptArgs().length > 0) {
  console.error("gen:sdk takes no arguments");
  process.exit(1);
}

generateSdk();
