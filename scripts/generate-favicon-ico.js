const fs = require('fs');
const path = require('path');
const { PNG } = require('pngjs');
const pngToIcoModule = require('png-to-ico');
const pngToIco = pngToIcoModule.default || pngToIcoModule;

function composite(source, dest, x, y) {
  for (let row = 0; row < source.height; row++) {
    const srcStart = row * source.width * 4;
    const dstStart = ((row + y) * dest.width + x) * 4;
    source.data.copy(dest.data, dstStart, srcStart, srcStart + source.width * 4);
  }
}

(async () => {
  try {
    const sourcePath = path.resolve('public/assets/images/app_logo.png');
    const squarePath = path.resolve('scripts/fav-square.png');
    const outputPath = path.resolve('public/favicon.ico');

    const sourceBuffer = fs.readFileSync(sourcePath);
    const sourcePng = PNG.sync.read(sourceBuffer);
    const size = Math.max(sourcePng.width, sourcePng.height);
    const squarePng = new PNG({ width: size, height: size, inputHasAlpha: true });

    composite(sourcePng, squarePng, Math.floor((size - sourcePng.width) / 2), Math.floor((size - sourcePng.height) / 2));
    const squareBuffer = PNG.sync.write(squarePng);
    fs.writeFileSync(squarePath, squareBuffer);

    const icoBuffer = await pngToIco(squarePath);
    fs.writeFileSync(outputPath, icoBuffer);

    console.log('favicon.ico generated successfully');
  } catch (error) {
    console.error('Favicon generation failed:', error);
    process.exit(1);
  }
})();
