const { Jimp } = require('jimp');
console.log('Jimp keys:', Object.keys(Jimp));
console.log('Jimp prototype:', Object.getOwnPropertyNames(Jimp.prototype));
console.log('has create', typeof Jimp.create);
console.log('has read', typeof Jimp.read);
console.log('has constructor length', Jimp.length);
