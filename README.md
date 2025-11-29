# QuizMaster - Real-Time Quiz Application

[![GitHub](https://img.shields.io/badge/GitHub-SyedUzema-blue)](https://github.com/SyedUzema/quiz-app)

[Live Demo](#) | [Documentation](./docs/API.md)

# QuizMaster - Real-Time Quiz Application

A full-stack quiz application with live leaderboards built using React, Node.js, Express, MongoDB, and Socket.IO.

## Features

- Create and manage quizzes with multiple-choice questions
- Timed questions with automatic progression
- Real-time leaderboards using WebSockets
- JWT authentication with guest mode support
- Detailed results with answer breakdown
- Fully responsive design
- Server-side answer validation

## Tech Stack

**Frontend:** React 18, Tailwind CSS, Socket.IO Client, Axios, React Router, Vite

**Backend:** Node.js, Express, Socket.IO, Mongoose (MongoDB)

**Authentication:** JWT

**Testing:** Jest

## Getting Started

### Prerequisites

- Node.js 16+
- MongoDB (Atlas or local)

### Installation

1. Clone the repository
```bash
git clone https://github.com/SyedUzema/quiz-app.git
cd quiz-app
```

2. Install backend dependencies
```bash
cd backend
npm install
```

3. Install frontend dependencies
```bash
cd ../frontend
npm install
```

4. Configure environment variables

Create `backend/.env`:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

5. Seed the database
```bash
cd backend
npm run seed
```

6. Start the application

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

7. Open http://localhost:3000

## Default Login Credentials

- **Admin:** admin@quiz.com / admin123
- **User:** john@doe.com / password123
- Or use guest mode

## Project Structure
```
quiz-app/
├── backend/          # Express API + Socket.IO server
├── frontend/         # React application
└── docs/            # API documentation
```


## License

MIT

## Author

Syed Uzema