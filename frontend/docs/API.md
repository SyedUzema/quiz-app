# QuizMaster API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

All authenticated endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `201 Created`
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "isAdmin": false
  }
}
```

---

### Login
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "isAdmin": false
  }
}
```

---

### Guest Login
**POST** `/auth/guest`

**Request Body:**
```json
{
  "name": "Guest User"
}
```

**Response:** `201 Created`
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439012",
    "name": "Guest User",
    "isGuest": true
  }
}
```

---

## Quiz Endpoints

### Get All Quizzes
**GET** `/quizzes`

**Response:** `200 OK`
```json
[
  {
    "_id": "507f1f77bcf86cd799439013",
    "title": "JavaScript Fundamentals",
    "description": "Test your knowledge of core JavaScript concepts",
    "timePerQuestion": 30,
    "questionCount": 5,
    "attemptCount": 127,
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
]
```

---

### Get Quiz by ID
**GET** `/quizzes/:id`

**Response:** `200 OK`
```json
{
  "_id": "507f1f77bcf86cd799439013",
  "title": "JavaScript Fundamentals",
  "description": "Test your knowledge of core JavaScript concepts",
  "timePerQuestion": 30,
  "questions": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "text": "What is the correct way to declare a constant?",
      "options": [
        { "id": "a", "text": "var x = 10;" },
        { "id": "b", "text": "let x = 10;" },
        { "id": "c", "text": "const x = 10;" },
        { "id": "d", "text": "constant x = 10;" }
      ],
      "points": 10
    }
  ]
}
```

**Note:** Correct answers are NOT included in the response to prevent cheating.

---

### Start Quiz Attempt
**POST** `/quizzes/:id/attempt`

**Headers:** Requires authentication

**Response:** `201 Created`
```json
{
  "attemptId": "507f1f77bcf86cd799439015",
  "startedAt": "2024-01-15T10:35:00.000Z",
  "timePerQuestion": 30
}
```

---

### Submit Answer
**POST** `/quizzes/:id/attempt/:attemptId/answer`

**Headers:** Requires authentication

**Request Body:**
```json
{
  "questionId": "507f1f77bcf86cd799439014",
  "selectedOption": "c",
  "timeTaken": 15
}
```

**Response:** `200 OK`
```json
{
  "correct": true,
  "pointsAwarded": 10,
  "totalScore": 10,
  "completed": false
}
```

---

### Get Leaderboard
**GET** `/quizzes/:id/leaderboard`

**Response:** `200 OK`
```json
[
  {
    "rank": 1,
    "userName": "CodeMaster",
    "score": 95,
    "completedAt": "2024-01-15T10:40:00.000Z"
  },
  {
    "rank": 2,
    "userName": "DevNinja",
    "score": 85,
    "completedAt": "2024-01-15T10:42:00.000Z"
  }
]
```

---

## Admin Endpoints

All admin endpoints require authentication and admin privileges.

### Create Quiz
**POST** `/admin/quizzes`

**Headers:** Requires authentication + admin

**Request Body:**
```json
{
  "title": "React Fundamentals",
  "description": "Test your React knowledge",
  "timePerQuestion": 30,
  "questions": [
    {
      "text": "What is JSX?",
      "options": [
        { "id": "a", "text": "JavaScript XML" },
        { "id": "b", "text": "Java Syntax Extension" },
        { "id": "c", "text": "JSON Extension" },
        { "id": "d", "text": "JavaScript Extension" }
      ],
      "correctOptionId": "a",
      "points": 10
    }
  ]
}
```

**Response:** `201 Created`
```json
{
  "_id": "507f1f77bcf86cd799439016",
  "title": "React Fundamentals",
  "description": "Test your React knowledge",
  "timePerQuestion": 30,
  "questions": [...],
  "createdBy": "507f1f77bcf86cd799439011",
  "isActive": true,
  "createdAt": "2024-01-15T11:00:00.000Z"
}
```

---

### Update Quiz
**PUT** `/admin/quizzes/:id`

**Headers:** Requires authentication + admin

**Request Body:** Same as Create Quiz

**Response:** `200 OK`

---

### Delete Quiz (Deactivate)
**DELETE** `/admin/quizzes/:id`

**Headers:** Requires authentication + admin

**Response:** `200 OK`
```json
{
  "message": "Quiz deactivated successfully"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Validation Error",
  "errors": ["Email is required", "Password must be at least 6 characters"]
}
```

### 401 Unauthorized
```json
{
  "message": "Not authorized, invalid token"
}
```

### 403 Forbidden
```json
{
  "message": "Access denied. Admin only."
}
```

### 404 Not Found
```json
{
  "message": "Quiz not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Server Error"
}
```

---

## Socket.IO Events

### Client → Server

**join:quiz**
```javascript
socket.emit('join:quiz', {
  quizId: '507f1f77bcf86cd799439013',
  userName: 'John Doe'
});
```

**score:update**
```javascript
socket.emit('score:update', {
  quizId: '507f1f77bcf86cd799439013',
  score: 50,
  userName: 'John Doe'
});
```

### Server → Client

**leaderboard:update**
```javascript
socket.on('leaderboard:update', (data) => {
  // data: { userName: 'John Doe', score: 50, timestamp: 1642242000000 }
});
```

**user:joined**
```javascript
socket.on('user:joined', (data) => {
  // data: { userName: 'John Doe', participantCount: 5 }
});
```

**user:left**
```javascript
socket.on('user:left', (data) => {
  // data: { userName: 'John Doe', participantCount: 4 }
});
```