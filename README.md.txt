# Job Application Tracker

A full stack web app to track job applications through every stage of a job search, from wishlist to offer. Built with Java, Spring Boot and React.

**Live demo:** _add link after deployment_

## Features

- Register and log in with JWT authentication
- Add, edit and delete job applications
- Kanban board: drag applications between Wishlist, Applied, Interview, Offer and Rejected
- Dashboard with a count for each stage
- Each user sees only their own data
- Input validation and clear error messages
- Unit tests for the service layer

## Tech stack

**Backend:** Java, Spring Boot, Spring Security, JWT, Spring Data JPA (Hibernate), MySQL, JUnit 5, Mockito
**Frontend:** React, Vite, Tailwind CSS, Axios, React Router

## API overview

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Create an account |
| POST | /api/auth/login | Log in and get a token |
| GET | /api/applications | List your applications (optional `?status=`) |
| POST | /api/applications | Add an application |
| PUT | /api/applications/{id} | Update an application |
| DELETE | /api/applications/{id} | Delete an application |
| GET | /api/applications/stats | Counts per stage |

## Run locally

**Requirements:** JDK, Maven, MySQL, Node.js

1. Create a MySQL database named `jobtracker`.
2. In `backend/src/main/resources`, create `application-local.properties`:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=YOUR_PASSWORD
   jwt.secret=A_RANDOM_TEXT_OF_AT_LEAST_32_CHARACTERS
   ```
3. Start the backend:
   ```
   cd backend
   mvn spring-boot:run
   ```
4. Start the frontend:
   ```
   cd frontend
   npm install
   npm run dev
   ```
5. Open http://localhost:5173

## Screenshots

_Add screenshots of the login page and the board here._

## Author

Abhijeet


**Live demo:** https://job-application-tracker-khaki-pi.vercel.app

> The backend runs on a free plan, so the first request after a period of inactivity can take up to a minute.

![Login](docs/login.png)
![Board](docs/board.png)