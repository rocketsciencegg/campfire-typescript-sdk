/**
 * Run a command without echoing it. Failures still show the tool's output
 * because stdio is inherited.
 */
import { spawnSync } from "node:child_process";

/**
 * Arguments after this process's script path. pnpm keeps the `--` separator
 * when it forwards arguments, so a leading `--` is not an argument.
 */
export function scriptArgs(): string[] {
  const args = process.argv.slice(2);
  return args[0] === "--" ? args.slice(1) : args;
}

export function run(command: string, args: readonly string[], env?: NodeJS.ProcessEnv): number {
  const result = spawnSync(command, args, { stdio: "inherit", env: env ?? process.env });
  if (result.error) {
    console.error(result.error.message);
    return 1;
  }
  return result.status ?? 1;
}

export function runExit(command: string, args: readonly string[], env?: NodeJS.ProcessEnv): never {
  process.exit(run(command, args, env));
}

/** `pnpm exec --` so flags such as `--fix` and `--var` reach the tool, not pnpm. */
export function pnpmExec(args: readonly string[], env?: NodeJS.ProcessEnv): number {
  return run("pnpm", ["exec", "--", ...args], env);
}

export function pnpmExecExit(args: readonly string[], env?: NodeJS.ProcessEnv): never {
  process.exit(pnpmExec(args, env));
}

export function pnpmExecQuiet(args: readonly string[]): number {
  return runQuiet("pnpm", ["exec", "--", ...args]);
}

/** Capture stdout. Print both streams only when the command fails, so a green step stays quiet. */
export function runQuiet(command: string, args: readonly string[]): number {
  const result = spawnSync(command, args, { encoding: "utf8", env: process.env });
  if ((result.status ?? 1) === 0 && !result.error) return 0;
  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);
  if (result.error) console.error(result.error.message);
  return result.status ?? 1;
}
