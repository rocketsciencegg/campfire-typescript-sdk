/**
 * One-off actions. None of these are the gate, and none of them publish.
 *
 * smoke-live is read-only against Campfire's API. When CAMPFIRE_API_KEY is
 * already set (the refresh skill passes it in the environment), `op run` is
 * not called. Otherwise the laptop path is `scripts/op-run.ts`. CI must set
 * the variable itself; a missing name is printed and the process exits.
 *
 *   pnpm run ops:install-jdk
 *   pnpm run ops:clean
 *   pnpm run ops:lint-spec
 *   pnpm run ops:feedback-package -- [out_dir]
 *   CAMPFIRE_API_KEY=... pnpm run ops:smoke-live
 */
import { rmSync } from "node:fs";
import { runExit } from "./exec.ts";
import { withSecrets } from "./op-run.ts";

const CAMPFIRE_API_KEY = "CAMPFIRE_API_KEY";

const command = process.argv[2];
const forwarded = process.argv.slice(3);
const args = forwarded[0] === "--" ? forwarded.slice(1) : forwarded;

switch (command) {
  case "install-jdk":
    noArgs(args);
    runExit("brew", ["install", "openjdk"]);
    break;
  case "clean":
    noArgs(args);
    rmSync("dist", { recursive: true, force: true });
    break;
  case "lint-spec":
    noArgs(args);
    runExit("speakeasy", [
      "lint",
      "openapi",
      "--non-interactive",
      "--max-validation-warnings",
      "0",
      "--max-validation-errors",
      "0",
      "-s",
      "campfire.json",
    ]);
    break;
  case "feedback-package":
    if (args.length > 1) {
      console.error("feedback-package takes an optional output directory");
      process.exit(1);
    }
    runExit("bash", ["scripts/feedback_package.sh", ...args]);
    break;
  case "smoke-live":
    noArgs(args);
    if (!process.env[CAMPFIRE_API_KEY]) withSecrets({ required: [CAMPFIRE_API_KEY] });
    runExit(process.execPath, ["scripts/smoke-live.mjs"]);
    break;
  default:
    console.error(
      "Usage: ops <install-jdk|clean|lint-spec|feedback-package|smoke-live>",
    );
    process.exit(1);
}

function noArgs(rest: readonly string[]): void {
  if (rest.length === 0) return;
  console.error(`${command} takes no arguments`);
  process.exit(1);
}
