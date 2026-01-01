const http = require('http');

console.log('Testing MERQ DHS setup...');

// Test backend
http.get('http://localhost:3000', (res) => {
  console.log(`✅ Backend API: ${res.statusCode}`);
}).on('error', (err) => {
  console.log('❌ Backend API not running');
});

// Test web dashboard
http.get('http://localhost:3001', (res) => {
  console.log(`✅ Web Dashboard: ${res.statusCode}`);
}).on('error', (err) => {
  console.log('❌ Web Dashboard not running');
});

console.log('\nTo run full test: npm test');