# Technical Assessment (Mid–Senior)

## Objective
Build a simple user management application.

## Backend (choose ONE)
- Java (Spring Boot) OR
- Node.js (Express / Next.js API)

### Requirements
- Create API to add and list users
- Use MySQL or PostgreSQL (or in-memory)
- Basic validation and error handling

## Frontend
- Use Next.js
- Display users from API
- Simple form to add user

## Database
- Provide SQL schema for users table

## CI/CD
- In this README, explain how you would set up CI/CD using Git and Azure DevOps

## Rules
- Time limit: 90 minutes
- No AI tools allowed
- You will explain your code live


# Dev's Instructions
## User Management App

Technology stack used:
- Node.js/Express REST API backend 
- Next.js React frontend
- In memory Database

## Quick Start

1. **Install dependencies**
```
make install
```


- Backend API: http://localhost:4000/v1
- Frontend: http://localhost:3000





## API Endpoints
- **GET /v1/list-users** — list users
- **POST /v1/add-users** — add user (`name`, `email` required)


## Environment Variables

To run this project, you will need to add the following environment variables to your .env file

`NEXT_PUBLIC_API`

## SQL Schema 
```
CREATE TABLE users (
    id SERIAL PRIMARY KEY, -- MySQL: AUTO_INCREMENT
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE
);
```

## CI/CD
To set up a CI/CD , create a pipeline to:
1. Install depemdencies. `npm install` in both backend & frontend
2. Build and test both
3. Deploy to your server/cloud e.g Netlify

Use variables for any sensitive credentials.


