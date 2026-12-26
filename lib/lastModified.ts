import { execSync } from "node:child_process";

/**
 * Real last-modified date for one or more files (the newest wins), from git history. Falls back to the
 * build time if git isn't available or the file has no history in this
 * checkout (e.g. a shallow clone), so this never breaks the build.
 */
export function getLastModifiedDate(...relativePaths: string[]): Date {
  try {
    const paths = relativePaths.map((path) => `"${path}"`).join(" ");
    const output = execSync(`git log -1 --format=%aI -- ${paths}`, {
      cwd: process.cwd(),
      stdio: ["ignore", "pipe", "ignore"]
    })
      .toString()
      .trim();
    if (output) {
      return new Date(output);
    }
  } catch {
    // Fall through to build time below.
  }
  return new Date();
}
