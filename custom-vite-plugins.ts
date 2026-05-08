import fs from 'fs';
import { resolve } from 'path';
import sharp from 'sharp';
import type { PluginOption } from 'vite';

/**
 * Generates PNG icons from an SVG source during the build.
 * Runs in configResolved (before @crxjs/vite-plugin needs the files).
 */
export function generateIcons(svgPath: string, outputDir: string, sizes: number[]): PluginOption {
  return {
    name: 'generate-icons',
    async configResolved() {
      const svgBuffer = fs.readFileSync(resolve(__dirname, svgPath));
      const outDir = resolve(__dirname, outputDir);
      fs.mkdirSync(outDir, { recursive: true });

      await Promise.all(sizes.map(size =>
        sharp(svgBuffer)
          .resize(size, size)
          .png()
          .toFile(resolve(outDir, `icon-${size}.png`))
      ));
    }
  };
}