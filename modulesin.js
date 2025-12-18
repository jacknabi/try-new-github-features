const os = require('os');

// Get information about the current user
const userInfo = os.userInfo();
console.log('User Info:', userInfo);

// Get the system uptime in seconds
const uptime = os.uptime();
console.log('System Uptime (seconds):', uptime);

// Get information about the operating system
console.log('OS Type:', os.type());
console.log('OS Platform:', os.platform());
console.log('OS Release:', os.release());

// Get total and free memory
console.log('Total Memory (bytes):', os.totalmem());
console.log('Free Memory (bytes):', os.freemem());

// Get CPU information
console.log('CPU Info:', os.cpus());

// Get network interfaces
console.log('Network Interfaces:', os.networkInterfaces());