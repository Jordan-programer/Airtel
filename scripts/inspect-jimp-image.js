const { Jimp } = require('jimp');
(async () => {
  const image = await Jimp.read('public/assets/images/app_logo.png');
  console.log('image instance', image.constructor.name);
  console.log('has getWidth', typeof image.getWidth);
  console.log('has getHeight', typeof image.getHeight);
  console.log('keys', Object.keys(image).slice(0, 50));
  console.log('prototype keys', Object.getOwnPropertyNames(Object.getPrototypeOf(image)).slice(0, 50));
})();
