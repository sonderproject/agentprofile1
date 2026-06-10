import fs from "node:fs";
import path from "node:path";

/**
 * Returns true when the given /public-relative path points at a real file that
 * the client has actually supplied. This lets the template render exact-sized
 * gray placeholders by default, and automatically switch to an optimized
 * next/image the moment a real photo is dropped into /public — no code edits.
 *
 * Runs only on the server (during render), so there is no client-side cost.
 */
export function publicFileExists(publicPath: string): boolean {
  if (!publicPath) return false;
  try {
    const clean = publicPath.split("?")[0].replace(/^\//, "");
    return fs.existsSync(path.join(process.cwd(), "public", clean));
  } catch {
    return false;
  }
}
