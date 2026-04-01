import './node_modules/react-gbajs/src/emulator/util.js';
import './node_modules/react-gbajs/src/emulator/core.js';
import './node_modules/react-gbajs/src/emulator/arm.js';
import './node_modules/react-gbajs/src/emulator/thumb.js';
import './node_modules/react-gbajs/src/emulator/mmu.js';
import './node_modules/react-gbajs/src/emulator/io.js';
import './node_modules/react-gbajs/src/emulator/audio.js';
import './node_modules/react-gbajs/src/emulator/video.js';
import './node_modules/react-gbajs/src/emulator/video/software.js';
import './node_modules/react-gbajs/src/emulator/keypad.js';
import './node_modules/react-gbajs/src/emulator/sio.js';
import './node_modules/react-gbajs/src/emulator/savedata.js';
import './node_modules/react-gbajs/src/emulator/gpio.js';
import './node_modules/react-gbajs/src/emulator/gba.js';

try {
  new (window as any).GameBoyAdvance();
  console.log("Success");
} catch (e) {
  console.error(e);
}
