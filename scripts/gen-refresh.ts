/**
 * Download Campfire's spec, apply scripts/fix_spec.py, write campfire.patch,
 * regenerate the SDK, and compile it.
 */
import { scriptArgs } from "./exec.ts";
import { fetchSpec, fixSpec, generateSdk, writeSpecDiff } from "./sdk-gen.ts";

if (scriptArgs().length > 0) {
  console.error("gen:refresh takes no arguments");
  process.exit(1);
}

fetchSpec();
fixSpec();
writeSpecDiff();
generateSdk();
