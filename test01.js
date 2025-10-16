//CommonJS
let iota = require('./iota.js');
const { showSmile } = require('./iotb.js');

console.log(iota.info);

iota.funcA();

console.log(iota.funcB(10,20));

showSmile();