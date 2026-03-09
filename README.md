# Tournament Management Backend API

A backend system built with Node.js, Express, and MySQL for managing gaming tournaments.  
This project demonstrates REST API development, JWT authentication, middleware usage, and relational database design.

## Features

- User Registration
- User Login with JWT Authentication
- Create Tournament (Protected Route)
- Join Tournament
- View All Tournaments
- View Tournament Participants

## Tech Stack

- Node.js
- Express.js
- MySQL
- JWT (JSON Web Token)
- REST APIs

## Project Structure

tournament-management-api
│
├── config
│ └── db.js
│
├── controllers
│ ├── authController.js
│ └── tournamentController.js
│
├── middleware
│ └── authMiddleware.js
│
├── routes
│ ├── authRoutes.js
│ └── tournamentRoutes.js
│
├── server.js
└── package.json


## API Endpoints

### Authentication

POST /api/auth/register  
POST /api/auth/login  

### Tournaments

POST /api/tournaments/create  
GET /api/tournaments  
POST /api/tournaments/join  
GET /api/tournaments/:tournamentId/participants  

---

## Setup Instructions

1. Clone the repository
  git clone https://github.com/Aryan756-web/tournament-management-api.git

2. Install dependencies
   npm install

3. Configure MySQL database
  Create a database named: tournament_db

4. Run the server
   npm run dev

   Server runs on: http://localhost:5000

## Author

Aryan Karadkar

   

