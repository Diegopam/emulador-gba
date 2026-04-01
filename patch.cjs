const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'node_modules', 'react-gbajs', 'dist', 'react-gbajs.js');
let content = fs.readFileSync(filePath, 'utf8');

content = content.replace(/ARMCoreArm=function\(t\)/g, 'window.ARMCoreArm=ARMCoreArm=function(t)');
content = content.replace(/ARMCoreThumb=function\(t\)/g, 'window.ARMCoreThumb=ARMCoreThumb=function(t)');
content = content.replace(/GameBoyAdvanceAudio=function\(\)/g, 'window.GameBoyAdvanceAudio=GameBoyAdvanceAudio=function()');
content = content.replace(/GameBoyAdvanceVideo=function\(\)/g, 'window.GameBoyAdvanceVideo=GameBoyAdvanceVideo=function()');
content = content.replace(/GameBoyAdvanceInterruptHandler=function\(\)/g, 'window.GameBoyAdvanceInterruptHandler=GameBoyAdvanceInterruptHandler=function()');
content = content.replace(/GameBoyAdvanceKeypad=function\(\)/g, 'window.GameBoyAdvanceKeypad=GameBoyAdvanceKeypad=function()');
content = content.replace(/GameBoyAdvanceGPIO=function\(t,e\)/g, 'window.GameBoyAdvanceGPIO=GameBoyAdvanceGPIO=function(t,e)');
content = content.replace(/GameBoyAdvanceSoftwareRenderer=function\(\)/g, 'window.GameBoyAdvanceSoftwareRenderer=GameBoyAdvanceSoftwareRenderer=function()');
content = content.replace(/GameBoyAdvanceIO=function\(\)/g, 'window.GameBoyAdvanceIO=GameBoyAdvanceIO=function()');
content = content.replace(/GameBoyAdvanceMMU=function\(\)/g, 'window.GameBoyAdvanceMMU=GameBoyAdvanceMMU=function()');
content = content.replace(/GameBoyAdvance=function\(\)/g, 'window.GameBoyAdvance=GameBoyAdvance=function()');

// Also, the error is `ReferenceError: assignment to undeclared variable ARMCoreArm`.
// This means we need to declare them or assign them to window.
// Let's just prepend `var ARMCoreArm, ARMCoreThumb, GameBoyAdvanceAudio, GameBoyAdvanceVideo, GameBoyAdvanceInterruptHandler, GameBoyAdvanceKeypad, GameBoyAdvanceGPIO, GameBoyAdvanceSoftwareRenderer, GameBoyAdvanceIO, GameBoyAdvanceMMU, GameBoyAdvance;` to the file.

content = content.replace(/catch\(t\)\{i=null\}/g, 'catch(t){console.error(t);i=null}');
content = 'var ARMCoreArm, ARMCoreThumb, GameBoyAdvanceAudio, GameBoyAdvanceVideo, GameBoyAdvanceInterruptHandler, GameBoyAdvanceKeypad, GameBoyAdvanceGPIO, GameBoyAdvanceSoftwareRenderer, GameBoyAdvanceIO, GameBoyAdvanceMMU, GameBoyAdvance;\n' + content;

fs.writeFileSync(filePath, content, 'utf8');
console.log('Patched react-gbajs.js');
