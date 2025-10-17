#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Alumni Hackathon Backend Setup');
console.log('=====================================\n');

// Check if .env exists
const envPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, 'env.example');

if (!fs.existsSync(envPath)) {
  if (fs.existsSync(envExamplePath)) {
    console.log('📋 Creating .env file from env.example...');
    fs.copyFileSync(envExamplePath, envPath);
    console.log('✅ .env file created successfully!\n');
  } else {
    console.log('❌ env.example file not found. Please create .env manually.\n');
  }
} else {
  console.log('✅ .env file already exists.\n');
}

console.log('📋 Next Steps:');
console.log('==============');
console.log('1. Install MongoDB:');
console.log('   - Option A: Download from https://www.mongodb.com/try/download/community');
console.log('   - Option B: Use MongoDB Atlas (cloud) at https://www.mongodb.com/atlas');
console.log('   - Option C: Install Docker and run: docker run -d -p 27017:27017 --name mongodb mongo:latest\n');

console.log('2. Update .env file with your MongoDB connection string:\n');
console.log('   For local MongoDB:');
console.log('   MONGODB_URI=mongodb://localhost:27017/alumni_hackathon_db\n');
console.log('   For MongoDB Atlas:');
console.log('   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/alumni_hackathon_db\n');

console.log('3. Start the server:');
console.log('   npm start\n');

console.log('4. Test the API:');
console.log('   Visit http://localhost:5000/api/health\n');

console.log('🔧 Optional Configuration:');
console.log('==========================');
console.log('- Set up Cloudinary for file uploads');
console.log('- Configure email service for verification emails');
console.log('- Set up OAuth (Google/LinkedIn) for social login');
console.log('- Update JWT secrets for production\n');

console.log('📚 API Documentation:');
console.log('=====================');
console.log('All API endpoints are documented in README.md');
console.log('Main endpoints:');
console.log('- POST /api/auth/register - Register user');
console.log('- POST /api/auth/login - Login user');
console.log('- GET /api/users - Get users');
console.log('- GET /api/hackathons - Get hackathons');
console.log('- And many more...\n');

console.log('Happy coding! 🎉');
