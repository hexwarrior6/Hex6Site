import { copyFileSync, mkdirSync, readdirSync } from "node:fs";

const source = new URL("./", import.meta.resolve("@hexwarrior6/web-ui"));
const target = new URL("../vendor/hex6-ui/", import.meta.url);
mkdirSync(target, { recursive: true });
for (const file of readdirSync(source)) {
  if (/\.(js|css)$/.test(file)) {
    copyFileSync(new URL(file, source), new URL(file, target));
  }
}
