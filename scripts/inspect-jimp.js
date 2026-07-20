const JimpModule = require('jimp');
console.log('typeof JimpModule', typeof JimpModule);
console.log('keys', Object.keys(JimpModule));
console.log('has default', JimpModule.default !== undefined);
console.log('default type', typeof JimpModule.default);
console.log('JimpModule:', JimpModule);