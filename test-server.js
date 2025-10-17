#!/usr/bin/env node

const http = require('http');

console.log('🧪 Testing Alumni Hackathon Backend...\n');

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/health',
  method: 'GET'
};

const req = http.request(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      if (response.status === 'OK') {
        console.log('✅ Server is running successfully!');
        console.log('📊 Response:', response);
        console.log('\n🎉 Your Alumni Hackathon Backend is ready!');
        console.log('\n📚 Available endpoints:');
        console.log('- Health: http://localhost:5000/api/health');
        console.log('- Register: POST http://localhost:5000/api/auth/register');
        console.log('- Login: POST http://localhost:5000/api/auth/login');
        console.log('- Users: GET http://localhost:5000/api/users');
        console.log('- Hackathons: GET http://localhost:5000/api/hackathons');
        console.log('- And many more... (see README.md)\n');
      } else {
        console.log('❌ Server responded but with unexpected status');
        console.log('Response:', response);
      }
    } catch (error) {
      console.log('❌ Invalid JSON response');
      console.log('Raw response:', data);
    }
  });
});

req.on('error', (error) => {
  console.log('❌ Server is not running or not accessible');
  console.log('Error:', error.message);
  console.log('\n💡 Make sure:');
  console.log('1. MongoDB is running');
  console.log('2. Server is started with: npm start');
  console.log('3. No firewall blocking port 5000\n');
});

req.setTimeout(5000, () => {
  console.log('❌ Request timeout - server might not be running');
  console.log('\n💡 Try starting the server with: npm start\n');
  req.destroy();
});

req.end();
