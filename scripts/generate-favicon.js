const fs = require('fs');
const pngToIcoModule = require('png-to-ico');
const pngToIco = pngToIcoModule.default || pngToIcoModule;

(async () => {
  try {
    const buf = await pngToIco('public/assets/images/app_logo.png');
    fs.writeFileSync('public/favicon.ico', buf);
    console.log('favicon.ico generated successfully');
  } catch (error) {
    console.error('Favicon generation failed:', error);
    process.exit(1);
  }
})();
