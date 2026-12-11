import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Loads local OpenGraph fonts from `public/fonts` for the Node.js runtime. */
export async function getOgFontData() {
  try {
    const fontsDir = join(process.cwd(), "public", "fonts");
    const [cabinetGrotesk, clashDisplay] = await Promise.all([
      readFile(join(fontsDir, "CabinetGrotesk-Medium.ttf")),
      readFile(join(fontsDir, "ClashDisplay-Semibold.ttf")),
    ]);
    return { cabinetGrotesk, clashDisplay };
  } catch (error) {
    console.error("Failed to load fonts:", error);
    return null;
  }
}
