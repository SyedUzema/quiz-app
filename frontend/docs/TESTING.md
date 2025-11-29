# QuizMaster Testing Guide

## Manual Testing Procedures

### 1. Authentication Testing

#### Register New User
1. Navigate to `/auth`
2. Click "Don't have an account? Sign up"
3. Fill in name, email, and password
4. Click "Sign Up"
5. ✅ Should redirect to quiz list
6. ✅ Should see welcome message with your name

#### Login
1. Navigate to `/auth`
2. Enter email and password
3. Click "Log In"
4. ✅ Should redirect to quiz list

#### Guest Login
1. Navigate to `/auth`
2. Click "Continue as Guest"
3. Enter your name
4. ✅ Should redirect to quiz list

#### Logout
1. From quiz list, click logout icon
2. ✅ Should redirect to auth page
3. ✅ Token should be removed from localStorage

---

### 2. Quiz Functionality Testing

#### Taking a Quiz
1. From quiz list, click "Start Quiz" on any quiz
2. ✅ Should see first question
3. ✅ Timer should start counting down
4. ✅ Progress bar should show 1/N questions
5. Select an answer
6. ✅ Should auto-advance to next question after brief delay
7. ✅ Score should update if answer was correct

#### Timer Auto-Advance
1. Start a quiz
2. Wait for timer to reach 0 without selecting an answer
3. ✅ Should auto-advance to next question
4. ✅ Should receive 0 points for that question

#### Quiz Completion
1. Complete all questions in a quiz
2. ✅ Should navigate to results page
3. ✅ Should show total score and percentage
4. ✅ Should show correct/incorrect breakdown
5. ✅ Should display your rank

---

### 3. Real-Time Leaderboard Testing

#### Setup
- Open two browser windows (or use incognito mode)
- Login as different users in each window

#### Test Procedure
1. Start the same quiz in both windows
2. Answer questions at different speeds
3. ✅ Leaderboard should update in real-time in both windows
4. ✅ Both users should see each other's scores updating
5. ✅ Rankings should update correctly

---

### 4. Admin Functionality Testing

#### Creating a Quiz (Admin Only)
1. Login as admin (admin@quiz.com / admin123)
2. Click "Create New Quiz" button
3. Fill in quiz details:
   - Title
   - Description
   - Time per question
4. Add questions with 4 options each
5. Select correct answer for each question
6. ✅ Should be able to add multiple questions
7. ✅ Should be able to remove questions
8. Click "Create Quiz"
9. ✅ Should redirect to quiz list
10. ✅ New quiz should appear in the list

#### Validation Testing
1. Try to create quiz without title
2. ✅ Should show error message
3. Try to create quiz with empty question
4. ✅ Should show error message
5. Try to create quiz with empty options
6. ✅ Should show error message

---

### 5. Responsive Design Testing

#### Mobile Testing
1. Open app on mobile device or use browser DevTools
2. Test all screens:
   - Auth page
   - Quiz list
   - Quiz player
   - Results page
3. ✅ UI should be readable and functional
4. ✅ Buttons should be easily clickable
5. ✅ Leaderboard should scroll on mobile

#### Desktop Testing
1. Test on desktop browser
2. ✅ Layout should use available space well
3. ✅ Side-by-side layout (quiz + leaderboard) should work

---

### 6. Error Handling Testing

#### Network Errors
1. Disconnect internet
2. Try to start a quiz
3. ✅ Should show appropriate error message
4. Reconnect internet
5. ✅ Should be able to retry

#### Invalid Quiz ID
1. Navigate to `/quiz/invalid-id`
2. ✅ Should redirect to quiz list or show error

#### Session Expiration
1. Login and get token
2. Manually delete token from localStorage
3. Try to start a quiz
4. ✅ Should redirect to auth page

---

## Automated Testing

### Running Backend Tests
```bash
cd backend
npm test
```

### Test Coverage
```bash
cd backend
npm run test:coverage
```

### Current Test Suites

#### Scoring Utility Tests
- ✅ Awards full points for correct answer within time
- ✅ Awards zero points for incorrect answer
- ✅ Awards reduced points for correct answer over time
- ✅ Handles null/undefined selected options

---

## Load Testing (Optional)

### Concurrent Users Test
1. Use a tool like Artillery or k6
2. Simulate 50-100 concurrent users
3. Monitor:
   - Response times
   - Socket.IO connections
   - Database performance
   - Memory usage

### Example Artillery Config
```yaml
config:
  target: 'http://localhost:5000'
  phases:
    - duration: 60
      arrivalRate: 10
scenarios:
  - flow:
      - post:
          url: '/api/auth/guest'
          json:
            name: 'LoadTestUser'
      - get:
          url: '/api/quizzes'
```

---

## Bug Reporting

When reporting bugs, include:
1. Steps to reproduce
2. Expected behavior
3. Actual behavior
4. Browser/device information
5. Screenshots if applicable
6. Console error messages

---

## Performance Benchmarks

### Expected Performance
- API response time: < 200ms (local)
- Quiz load time: < 1s
- Socket.IO latency: < 100ms
- Leaderboard update: < 500ms

### Monitoring
- Check browser DevTools Network tab
- Monitor backend console for slow queries
- Use `console.time()` for critical operations