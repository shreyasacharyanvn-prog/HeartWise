# HeartWise Backend

This is the backend for the HeartWise app, providing secure user authentication and assessment storage.

## Features
- User registration and login with password hashing (bcrypt)
- SQLite database for persistent storage
- REST API endpoints for:
  - Register (`POST /api/register`)
  - Login (`POST /api/login`)
  - Logout (`POST /api/logout`)
  - Save assessment (`POST /api/assessment`)
  - Get assessments (`GET /api/assessments/:userId`)

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
3. The backend will run on `http://localhost:3001` by default.

## API Usage
- Register: `POST /api/register` with `{ username, password }`
- Login: `POST /api/login` with `{ username, password }`
- Save assessment: `POST /api/assessment` with `{ userId, summary, data }`
- Get assessments: `GET /api/assessments/:userId`

## Notes
- Passwords are securely hashed before storage.
- For logout, simply clear the client session/token.
