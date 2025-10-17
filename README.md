# Alumni Hackathon Backend

A comprehensive Node.js + Express backend for an Alumni Connection and Hackathon platform with MongoDB, featuring authentication, real-time messaging, mentorship, job postings, and gamification.

## 🚀 Features

- **Authentication & Authorization**
  - JWT-based authentication
  - OAuth integration (Google, LinkedIn)
  - Role-based access control (admin, student, alumni, mentor)
  - Email verification and password reset

- **User Management**
  - Complete user profiles with skills, experience, and social links
  - Profile completion tracking
  - User search and filtering
  - Avatar upload with Cloudinary

- **Hackathon Management**
  - Create and manage hackathons
  - Team registration and formation
  - Project submission system
  - Judging and scoring system
  - Leaderboards

- **Project Management**
  - Submit projects to hackathons
  - Team collaboration
  - File uploads
  - Public project gallery
  - Like and view tracking

- **Real-time Messaging**
  - 1-to-1 and group messaging
  - Socket.io integration
  - Message reactions and replies
  - Typing indicators
  - Message read status

- **Mentorship System**
  - Mentor-mentee matching
  - Session scheduling
  - Progress tracking
  - Rating and feedback system

- **Jobs & Internships**
  - Job posting and application system
  - Application tracking
  - Company profiles
  - Advanced filtering

- **Forum/Discussion Board**
  - Category-based discussions
  - Comments and replies
  - Like system
  - Question/Answer format
  - Moderation tools

- **Gamification**
  - Points and levels system
  - Badges and achievements
  - Leaderboards (weekly, monthly, all-time)
  - Activity streaks

- **Admin Panel**
  - User management
  - Content moderation
  - Analytics and reports
  - System configuration

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- Cloudinary account (for file uploads)
- Email service (Gmail, SendGrid, etc.)
- OAuth apps (Google, LinkedIn) - optional

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd alumni-hackathon-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit the `.env` file with your configuration:
   ```env
   # Server Configuration
   NODE_ENV=development
   PORT=5000
   HOST=localhost

   # Database
   MONGODB_URI=mongodb://localhost:27017/alumni_hackathon_db

   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRE=7d
   JWT_REFRESH_SECRET=your_refresh_token_secret_here
   JWT_REFRESH_EXPIRE=30d

   # OAuth Configuration (Optional)
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   LINKEDIN_CLIENT_ID=your_linkedin_client_id
   LINKEDIN_CLIENT_SECRET=your_linkedin_client_secret

   # Email Configuration
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   EMAIL_FROM=noreply@alumnihackathon.com

   # Cloudinary Configuration
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret

   # Client URL (for email links)
   CLIENT_URL=http://localhost:3000
   ```

4. **Start MongoDB**
   ```bash
   # Using MongoDB service
   sudo systemctl start mongod
   
   # Or using Docker
   docker run -d -p 27017:27017 --name mongodb mongo:latest
   ```

5. **Run the application**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## 🔧 Configuration

### Database Setup

The application will automatically create the necessary collections and indexes when it starts. No manual database setup is required.

### OAuth Setup (Optional)

1. **Google OAuth:**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add authorized redirect URI: `http://localhost:5000/api/auth/google/callback`

2. **LinkedIn OAuth:**
   - Go to [LinkedIn Developers](https://www.linkedin.com/developers/)
   - Create a new app
   - Add authorized redirect URI: `http://localhost:5000/api/auth/linkedin/callback`

### Cloudinary Setup

1. Sign up at [Cloudinary](https://cloudinary.com/)
2. Get your cloud name, API key, and API secret from the dashboard
3. Add them to your `.env` file

### Email Setup

For Gmail:
1. Enable 2-factor authentication
2. Generate an app password
3. Use the app password in `EMAIL_PASS`

For other providers, update the `EMAIL_HOST` and `EMAIL_PORT` accordingly.

## 📚 API Documentation

### Authentication Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/verify-email/:token` - Verify email
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `GET /api/auth/google` - Google OAuth login
- `GET /api/auth/linkedin` - LinkedIn OAuth login

### User Endpoints

- `GET /api/users` - Get all users (with filtering)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user profile
- `POST /api/users/:id/avatar` - Upload avatar
- `GET /api/users/stats` - Get user statistics

### Hackathon Endpoints

- `GET /api/hackathons` - Get all hackathons
- `GET /api/hackathons/:id` - Get hackathon by ID
- `POST /api/hackathons` - Create hackathon (admin only)
- `PUT /api/hackathons/:id` - Update hackathon (admin only)
- `DELETE /api/hackathons/:id` - Delete hackathon (admin only)
- `GET /api/hackathons/:id/projects` - Get hackathon projects
- `GET /api/hackathons/:id/leaderboard` - Get hackathon leaderboard

### Project Endpoints

- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `POST /api/projects/:id/submit` - Submit project
- `POST /api/projects/:id/like` - Like/unlike project

### Messaging Endpoints

- `GET /api/messages/conversations` - Get user conversations
- `GET /api/messages/user/:userId` - Get conversation with user
- `GET /api/messages/group/:groupId` - Get group messages
- `POST /api/messages` - Send message
- `PUT /api/messages/:id` - Edit message
- `DELETE /api/messages/:id` - Delete message

### Mentorship Endpoints

- `GET /api/mentorship/mentors` - Get available mentors
- `GET /api/mentorship/requests` - Get mentorship requests
- `POST /api/mentorship/request` - Send mentorship request
- `POST /api/mentorship/:id/accept` - Accept mentorship request
- `POST /api/mentorship/:id/reject` - Reject mentorship request

### Job Endpoints

- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/:id` - Get job by ID
- `POST /api/jobs` - Create job posting
- `PUT /api/jobs/:id` - Update job posting
- `POST /api/jobs/:id/apply` - Apply for job

### Forum Endpoints

- `GET /api/forum` - Get forum posts
- `GET /api/forum/:id` - Get forum post by ID
- `POST /api/forum` - Create forum post
- `PUT /api/forum/:id` - Update forum post
- `POST /api/forum/:id/comments` - Add comment
- `POST /api/forum/:id/like` - Like/unlike post

### Gamification Endpoints

- `GET /api/gamification/leaderboard` - Get leaderboard
- `GET /api/gamification/user/:userId/points` - Get user points
- `GET /api/gamification/badges` - Get all badges
- `GET /api/gamification/achievements` - Get all achievements

### Admin Endpoints

- `GET /api/admin/dashboard` - Get dashboard statistics
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id/role` - Update user role
- `GET /api/admin/reports` - Generate reports

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting
- CORS protection
- Helmet security headers
- Input validation and sanitization
- File upload restrictions
- SQL injection protection (MongoDB)

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

## 📦 Deployment

### Using PM2 (Recommended)

1. Install PM2 globally:
   ```bash
   npm install -g pm2
   ```

2. Create ecosystem file:
   ```bash
   pm2 init
   ```

3. Update ecosystem.config.js:
   ```javascript
   module.exports = {
     apps: [{
       name: 'alumni-hackathon-backend',
       script: 'server.js',
       instances: 'max',
       exec_mode: 'cluster',
       env: {
         NODE_ENV: 'production',
         PORT: 5000
       }
     }]
   };
   ```

4. Start the application:
   ```bash
   pm2 start ecosystem.config.js
   ```

### Using Docker

1. Create Dockerfile:
   ```dockerfile
   FROM node:16-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci --only=production
   COPY . .
   EXPOSE 5000
   CMD ["npm", "start"]
   ```

2. Build and run:
   ```bash
   docker build -t alumni-hackathon-backend .
   docker run -p 5000:5000 --env-file .env alumni-hackathon-backend
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Contact the development team

## 🙏 Acknowledgments

- Express.js team for the amazing framework
- MongoDB team for the database
- Socket.io team for real-time functionality
- All contributors and testers

---

**Happy Coding! 🚀**
