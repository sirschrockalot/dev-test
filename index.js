const os = require('os');

console.log(`Hello from Node.js ${process.version}!`);
console.log(`Running on ${os.platform()} (${os.arch()})`);
console.log(`Home directory: ${os.homedir()}`);
console.log(`Environment is ready for development.`);
