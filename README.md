# EdVyro – Student Internship Board

A responsive MERN-stack internship portal that helps students discover, explore, filter, and apply for internship opportunities across different technology domains.

## Live Demo

**Live Website:** https://agent-6b1185878e2717b5--student-internship-board.netlify.app/

## Project Overview

EdVyro is designed to provide students with a simple platform to find internship opportunities based on their interests, skills, preferred work mode, and location.

The application provides a user-friendly interface with internship listings, detailed internship information, and an application submission system.

## Features

- Responsive homepage and navigation
- Search internships by title, skill, domain, or location
- Filter internships by domain, work mode, and location
- View detailed internship information
- Validated internship application form
- Duplicate application prevention
- Loading, empty, error, and retry states
- Keyboard-accessible user interface
- Mobile, tablet, and desktop support

## Internship Categories

The platform includes five internship opportunities:

1. Frontend Intern
2. API Engineering Intern
3. UI/UX Intern
4. Data Analyst Intern
5. Security Operations Intern

## Technology Stack

### Frontend
- React.js
- React Router
- Axios
- HTML
- CSS
- Vite

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Testing
- Vitest
- React Testing Library
- Jest DOM

## Project Structure

```text
student-internship-board/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── scripts/
│   ├── tests/
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── test/
│   └── vite.config.js
│
└── README.md
```

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd student-internship-board
```

Install backend dependencies:

```bash
npm install --prefix backend
```

Install frontend dependencies:

```bash
npm install --prefix frontend
```

## Environment Configuration

Create a `.env` file inside the backend directory.

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/student_internship_board
CLIENT_URL=http://localhost:5173
```

For production, configure the appropriate database connection and frontend URL.

Never commit `.env` files or private credentials.

## Database Setup

Start MongoDB Community Server or configure MongoDB Atlas.

Run the seed command:

```bash
npm run seed --prefix backend
```

The database contains five internship records with their original IDs:

- INT-101
- INT-102
- INT-103
- INT-104
- INT-105

## Run the Application

Start the backend:

```bash
npm run dev --prefix backend
```

Start the frontend in another terminal:

```bash
npm run dev --prefix frontend
```

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/internships` | Get internship listings |
| GET | `/api/internships/:id` | Get internship details |
| POST | `/api/applications` | Submit an application |

## Testing

Run backend tests:

```bash
npm test --prefix backend
```

Run frontend tests:

```bash
npm test --prefix frontend
```

Build the frontend:

```bash
npm run build --prefix frontend
```

### Current Test Results

- Backend: 3 tests passed, 0 failed.
- Database seed verification: All five internship IDs verified.
- Frontend build and tests: Pending verification because Windows Application Control blocked the native Rollup binary on the development machine.

## Deployment

The application can be deployed using:

- Frontend: Netlify or Vercel
- Backend: Render
- Database: MongoDB Atlas

Configure the production environment variables before deployment.

## Screenshots

### 1. Homepage

<img width="1917" height="1193" alt="EdVyro Homepage" src="https://github.com/user-attachments/assets/013ff3a9-12dd-4ede-be27-f89b3929fc46" />

### 2. Application Page

<img width="1917" height="1198" alt="EdVyro Application Page" src="https://github.com/user-attachments/assets/988a15e6-ff57-43ed-96df-6690199d0239" />

## Project Objective

The main objective of EdVyro is to create an accessible and responsive internship platform that connects students with practical learning opportunities. It simplifies internship discovery through search and filtering features and provides a structured application process.

## Conclusion

EdVyro Student Internship Board demonstrates the development of a full-stack web application using the MERN technology stack. It combines a responsive React frontend, an Express backend, and MongoDB database integration to provide an organized internship discovery and application experience.

---

**Project Name:** EdVyro – Student Internship Board  
**Project Type:** Full Stack Web Development  
**Technology:** MERN Stack  
**Live Website:** https://agent-6b1185878e2717b5--student-internship-board.netlify.app/
