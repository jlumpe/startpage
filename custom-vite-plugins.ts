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

// plugin to support i18n 
export function crxI18n (options: { localize: boolean, src: string }): PluginOption {
  if (!options.localize) return null

  const getJsonFiles = (dir: string): Array<string> => {
    const files = fs.readdirSync(dir, {recursive: true}) as string[]
    return files.filter(file => !!file && file.endsWith('.json'))
  }
  const entry = resolve(__dirname, options.src)
  const localeFiles = getJsonFiles(entry)
  const files = localeFiles.map(file => {
    return {
      id: '',
      fileName: file,
      source: fs.readFileSync(resolve(entry, file))
    }
  })
  return {
    name: 'crx-i18n',
    enforce: 'pre',
    buildStart: {
      order: 'post',
      handler() {
        files.forEach((file) => {
            const refId = this.emitFile({
              type: 'asset',
              source: file.source,
              fileName: '_locales/'+file.fileName
            })
            file.id = refId
        })
      }
    }
  }
}