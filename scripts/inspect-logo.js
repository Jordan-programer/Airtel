const fs = require('fs');
const path = require('path');
const file = path.resolve('public/assets/images/app_logo.png');
const buf = fs.readFileSync(file);
if (buf.readUInt32BE(0) !== 0x89504e47) {
  console.error('Not a PNG');
  process.exit(1);
}
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
console.log('width', width, 'height', height, 'size', buf.length);
