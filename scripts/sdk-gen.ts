/**
 * Steps behind `gen:fetch-spec`, `gen:sdk`, and `gen:refresh`.
 *
 * Python stays for the spec fix: `json.dumps(indent=4, ensure_ascii=False)`
 * writes Campfire's file byte for byte. The OpenAPI generator still needs a
 * JDK. Neither step runs in CI.
 */
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { run, runExit } from "./exec.ts";

const SPEC_URL = "https://api.meetcampfire.com/api/schema/?format=json";
const UPSTREAM = "campfire.upstream.json";
const SPEC = "campfire.json";

export function fetchSpec(): void {
  runExit("curl", ["-fsSL", "-o", UPSTREAM, SPEC_URL]);
}

export function fixSpec(): void {
  runExit("python3", ["scripts/fix_spec.py", UPSTREAM, SPEC]);
}

export function writeSpecDiff(): void {
  const result = spawnSync(
    "diff",
    ["-u", "--label", UPSTREAM, "--label", SPEC, UPSTREAM, SPEC],
    { encoding: "utf8" },
  );
  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }
  if (result.status !== 0 && result.status !== 1) {
    if (result.stderr) process.stderr.write(result.stderr);
    process.exit(result.status ?? 1);
  }
  writeFileSync("campfire.patch", result.stdout ?? "");
}

export function generateSdk(): void {
  if (!existsSync(SPEC)) {
    console.error(`Error: ${SPEC} not found`);
    process.exit(1);
  }
  console.log("Generating campfire-typescript-sdk from OpenAPI spec...");
  const path = ["/opt/homebrew/opt/openjdk/bin", process.env.PATH].filter(Boolean).join(":");
  const code = run(
    "pnpm",
    [
      "dlx",
      "@openapitools/openapi-generator-cli",
      "generate",
      "-i",
      SPEC,
      "-g",
      "typescript-axios",
      "-o",
      ".",
      "--additional-properties=npmName=campfire-typescript-sdk,modelPropertyNaming=camelCase,useSingleRequestParameter=true",
    ],
    { ...process.env, PATH: path },
  );
  if (code !== 0) process.exit(code);
  removeStaleDocs();
  console.log("Compiling TypeScript...");
  runExit(process.execPath, ["scripts/build.ts"]);
}

function removeStaleDocs(): void {
  const listed = readFileSync(".openapi-generator/FILES", "utf8");
  const generated = new Set(
    listed
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.startsWith("docs/")),
  );
  for (const name of readdirSync("docs")) {
    const rel = `docs/${name}`;
    if (!generated.has(rel)) rmSync(rel, { force: true });
  }
}
