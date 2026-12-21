/**
 * Download Campfire's published spec, untouched, to campfire.upstream.json.
 */
import { scriptArgs } from "./exec.ts";
import { fetchSpec } from "./sdk-gen.ts";

if (scriptArgs().length > 0) {
  console.error("gen:fetch-spec takes no arguments");
  process.exit(1);
}

fetchSpec();
