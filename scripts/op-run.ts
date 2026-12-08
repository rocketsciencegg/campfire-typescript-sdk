/**
 * Put credentials in the environment, then return so the caller can run.
 *
 * On a laptop this re-executes the current process under `op run`. The
 * environment id is the single line in `.op-env`. The wrapped process sets
 * `OP_RUN_WRAPPED=1` so it does not wrap itself again. `alias` copies a
 * 1Password variable onto the name the tool reads. `localDefault` fills a
 * name only in that wrapped process, and only when it is still empty.
 *
 * When `CI=true`, `op` is not called. Every name in `required` must already
 * be set. A missing name exits 1 and the message lists each one. CI is not
 * a reason to refuse: a later job sets these and runs the same script.
 */
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

export function withSecrets(options: {
  required: readonly string[];
  alias?: Readonly<Record<string, string>>;
  localDefault?: Readonly<Record<string, string>>;
}): void {
  if (process.env.CI === "true") {
    requirePresent(options.required);
    return;
  }
  if (process.env.OP_RUN_WRAPPED === "1") {
    for (const [to, from] of Object.entries(options.alias ?? {})) {
      const value = process.env[from];
      if (!process.env[to] && value) process.env[to] = value;
    }
    for (const [name, value] of Object.entries(options.localDefault ?? {})) {
      if (!process.env[name]) process.env[name] = value;
    }
    requirePresent(options.required);
    return;
  }

  let environment: string;
  try {
    environment = readFileSync(".op-env", "utf8").trim();
  } catch {
    console.error(
      "Missing .op-env (the 1Password environment id). CI sets CI=true and the variables named in the error below.",
    );
    process.exit(1);
  }
  if (environment === "") {
    console.error(".op-env is empty.");
    process.exit(1);
  }

  const result = spawnSync(
    "op",
    [
      "run",
      "--environment",
      environment,
      "--no-masking",
      "--",
      process.execPath,
      ...process.execArgv,
      ...process.argv.slice(1),
    ],
    { stdio: "inherit", env: { ...process.env, OP_RUN_WRAPPED: "1" } },
  );
  if (result.error) {
    console.error(
      `op run failed (${result.error.message}). A laptop needs the 1Password CLI on PATH. CI does not: set CI=true and the variables the command requires.`,
    );
    process.exit(1);
  }
  process.exit(result.status ?? 1);
}

function requirePresent(required: readonly string[]): void {
  const missing = required.filter((name) => !process.env[name]);
  if (missing.length === 0) return;
  console.error("Missing environment variables:");
  for (const name of missing) console.error(`  ${name}`);
  process.exit(1);
}
