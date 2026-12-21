/**
 * Compile TypeScript to `dist/`. Does not regenerate from the OpenAPI spec
 * and does not publish.
 *
 * `dist/` is committed. Consumers install this package over `github:` and
 * there is no `prepare` build, so the committed output is the artifact.
 * `build` still never deploys.
 */
import { pnpmExecExit, scriptArgs } from "./exec.ts";

if (scriptArgs().length > 0) {
  console.error("build takes no arguments");
  process.exit(1);
}

pnpmExecExit(["tsc"]);
