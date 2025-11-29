const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const User = require('../src/models/User');
const Quiz = require('../src/models/Quiz');
const Attempt = require('../src/models/Attempt');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await User.deleteMany({});
    await Quiz.deleteMany({});
    await Attempt.deleteMany({});
    console.log('Cleared existing data');

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@quiz.com',
      passwordHash: 'admin123',
      isAdmin: true
    });

    const user = await User.create({
      name: 'John Doe',
      email: 'john@doe.com',
      passwordHash: 'password123',
      isAdmin: false
    });

    const quizzes = await Quiz.create([
      {
        title: 'JavaScript Fundamentals',
        description: 'Test your knowledge of core JavaScript concepts',
        timePerQuestion: 30,
        createdBy: admin._id,
        questions: [
          {
            text: 'What is the correct way to declare a constant in JavaScript?',
            options: [
              { id: 'a', text: 'var x = 10;' },
              { id: 'b', text: 'let x = 10;' },
              { id: 'c', text: 'const x = 10;' },
              { id: 'd', text: 'constant x = 10;' }
            ],
            correctOptionId: 'c',
            points: 10
          },
          {
            text: 'Which method adds an element to the end of an array?',
            options: [
              { id: 'a', text: 'push()' },
              { id: 'b', text: 'pop()' },
              { id: 'c', text: 'shift()' },
              { id: 'd', text: 'unshift()' }
            ],
            correctOptionId: 'a',
            points: 10
          },
          {
            text: 'What does "===" check in JavaScript?',
            options: [
              { id: 'a', text: 'Only value' },
              { id: 'b', text: 'Only type' },
              { id: 'c', text: 'Both value and type' },
              { id: 'd', text: 'Neither value nor type' }
            ],
            correctOptionId: 'c',
            points: 15
          }
        ]
      },
      {
        title: 'React Hooks Mastery',
        description: 'Deep dive into React hooks and best practices',
        timePerQuestion: 25,
        createdBy: admin._id,
        questions: [
          {
            text: 'Which hook is used for side effects in React?',
            options: [
              { id: 'a', text: 'useState' },
              { id: 'b', text: 'useEffect' },
              { id: 'c', text: 'useContext' },
              { id: 'd', text: 'useReducer' }
            ],
            correctOptionId: 'b',
            points: 10
          },
          {
            text: 'What does useState return?',
            options: [
              { id: 'a', text: 'A state value' },
              { id: 'b', text: 'A setter function' },
              { id: 'c', text: 'An array with state and setter' },
              { id: 'd', text: 'An object' }
            ],
            correctOptionId: 'c',
            points: 10
          }
        ]
      },
      {
        title: 'Node.js Essentials',
        description: 'Backend development with Node.js and Express',
        timePerQuestion: 35,
        createdBy: admin._id,
        questions: [
          {
            text: 'What is middleware in Express?',
            options: [
              { id: 'a', text: 'A database connector' },
              { id: 'b', text: 'Functions that execute during request-response cycle' },
              { id: 'c', text: 'A routing mechanism' },
              { id: 'd', text: 'A template engine' }
            ],
            correctOptionId: 'b',
            points: 15
          },
          {
            text: 'Which module is used for file operations in Node.js?',
            options: [
              { id: 'a', text: 'http' },
              { id: 'b', text: 'path' },
              { id: 'c', text: 'fs' },
              { id: 'd', text: 'os' }
            ],
            correctOptionId: 'c',
            points: 10
          }
        ]
      }
    ]);

    console.log('Seeded quizzes:', quizzes.length);

    const sampleAttempts = [];
    for (let i = 0; i < 10; i++) {
      sampleAttempts.push({
        userId: user._id,
        quizId: quizzes[0]._id,
        userName: `User${i + 1}`,
        answers: [],
        score: Math.floor(Math.random() * 60),
        maxScore: 60,
        startedAt: new Date(Date.now() - Math.random() * 86400000),
        finishedAt: new Date()
      });
    }
    await Attempt.create(sampleAttempts);

    console.log('✅ Database seeded successfully!');
    console.log('\nLogin credentials:');
    console.log('Admin: admin@quiz.com / admin123');
    console.log('User: john@doe.com / password123');
    
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();