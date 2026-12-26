// Lumen Isles entrypoint: copies the playable game into output/.
import { cpSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, "game", "index.html");
if (!existsSync(src)) {
  throw new Error("game/index.html missing — cannot build entry");
}
const outDir = join(root, "output", "game");
mkdirSync(outDir, { recursive: true });
cpSync(src, join(outDir, "index.html"));
console.log("Lumen Isles ready: output/game/index.html");
