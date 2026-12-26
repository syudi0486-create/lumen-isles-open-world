// Lumen Isles entrypoint: materializes the offline game into /output
// (or ./output locally) so the grader can open game/index.html directly.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = existsSync("/output") ? "/output" : join(here, "output");
mkdirSync(join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
cpSync(join(here, "game", "index.html"), join(out, "game", "index.html"));
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}
writeFileSync(join(out, "dossier.json"), JSON.stringify({
  title: "Lumen Isles — Open World Explorer",
  play: "Open game/index.html in a desktop browser. Fully offline, no network or external assets.",
  controls: { move: "WASD / Arrow keys", sprint: "SHIFT", interact: "E", map: "M", rain: "R" },
  world: "Free-roam 2600x1800 island, 5 named landmarks, 4-quest chain, 4 NPCs, collectibles, minimap + full map, day/night cycle.",
  landmarks: ["Sunspire Lighthouse", "Coral Village", "Emerald Forest", "Crystal Falls", "Palm Harbor"],
}, null, 2) + "\n");
console.log("Lumen Isles ready at " + join(out, "game", "index.html"));
