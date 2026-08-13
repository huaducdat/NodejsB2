const os = require("os");

console.log("Ten he dieu hanh:", os.type());
console.log("Platform:", os.platform());
console.log("Tong RAM:", (os.totalmem() / 1024 / 1024 / 1024).toFixed(2), "GB");
console.log("RAM con trong:", (os.freemem() / 1024 / 1024 / 1024).toFixed(2), "GB");
console.log("So CPU cores:", os.cpus().length);