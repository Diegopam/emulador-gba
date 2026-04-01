import fs from 'fs';

const files = [
  './node_modules/react-gbajs/src/emulator/util.js',
  './node_modules/react-gbajs/src/emulator/core.js',
  './node_modules/react-gbajs/src/emulator/arm.js',
  './node_modules/react-gbajs/src/emulator/thumb.js',
  './node_modules/react-gbajs/src/emulator/mmu.js',
  './node_modules/react-gbajs/src/emulator/io.js',
  './node_modules/react-gbajs/src/emulator/audio.js',
  './node_modules/react-gbajs/src/emulator/video.js',
  './node_modules/react-gbajs/src/emulator/video/software.js',
  './node_modules/react-gbajs/src/emulator/keypad.js',
  './node_modules/react-gbajs/src/emulator/sio.js',
  './node_modules/react-gbajs/src/emulator/savedata.js',
  './node_modules/react-gbajs/src/emulator/gpio.js',
  './node_modules/react-gbajs/src/emulator/gba.js',
];

(global as any).window = global;

for (const file of files) {
  let code = fs.readFileSync(file, 'utf8');
  // strip imports
  code = code.replace(/import .*/g, '');
  code = code.replace(/export /g, '');
  eval(code);
}

try {
  new (window as any).GameBoyAdvance();
  console.log("Success");
} catch (e) {
  console.error(e);
}
