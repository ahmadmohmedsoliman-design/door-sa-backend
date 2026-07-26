# Door-SA Backend

Backend API for the Door-SA platform, built with Node.js, Express, and MongoDB.

## Features
- MVC Architecture
- JWT Authentication & Authorization
- Role-based Access Control (Admin, Company, User)
- Security (Helmet, XSS, Mongo Sanitize, HPP, Rate Limiting)
- API Documentation with Swagger
- File Uploads with Multer
- Global Error Handling

## Installation

1. Clone the repository
2. Install dependencies
   ```bash
   npm install
   ```
3. Configure environment variables in `.env`
4. Run in development mode
   ```bash
   npm run dev
   ```
5. Run in production mode
   ```bash
   npm start
   ```

## API Documentation
Once the server is running, visit: `http://localhost:5000/api-docs`
