// Runs after `next build`: replaces each photo in out/ with the WebP sizes that next/image asks for.
import { readdir, readFile, unlink } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const media = "out/_next/static/media";
const { images } = JSON.parse(await readFile(".next/images-manifest.json", "utf8"));
const widths = [...images.imageSizes, ...images.deviceSizes];
const files = (await readdir(media)).filter((f) => /\.(?:jpe?g|png)$/i.test(f));

await Promise.all(
  files.map(async (file) => {
    const source = path.join(media, file);
    await Promise.all(
      widths.map((width) =>
        sharp(source)
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: 76 })
          .toFile(source.replace(/\.\w+$/, `-${width}.webp`)),
      ),
    );
    await unlink(source);
  }),
);
console.log(`Made ${files.length * widths.length} image sizes from ${files.length} photos.`);
