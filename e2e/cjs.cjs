const { createTrip } = require("2ch-trip");
const verify = require("./verify.cjs");

exports.result = verify("CommonJS", createTrip);

console.log(exports.result);
