/**
 * The single gate. Offline. Quiet when it passes: tools still print their own
 * summaries, and this file does not echo each command.
 *
 * Compiles `dist/`, fails when that output differs from the committed tree,
 * then fails when any generated request omits the Authorization header.
 * CI runs this and does not deploy.
 */
import { run, scriptArgs } from "./exec.ts";

if (scriptArgs().length > 0) {
  console.error("check takes no arguments");
  process.exit(1);
}

const build = run(process.execPath, ["scripts/build.ts"]);
if (build !== 0) process.exit(build);

const diff = run("git", ["diff", "--exit-code", "--", "dist/"]);
if (diff !== 0) {
  console.error("::error::dist/ is stale — run 'pnpm run build' and commit dist/");
  process.exit(diff);
}

const auth = run(process.execPath, ["scripts/check-auth.mjs"]);
if (auth !== 0) process.exit(auth);
console.log("check green — dist/ matches and every request sets Authorization.");
