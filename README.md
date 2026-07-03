# Online Course Management

This repository contains a simple online course management scaffold with a Flask backend and a React frontend.

## Backend

- `backend/app/` contains Flask application code and route blueprints.
- `backend/run.py` starts the Flask app.
- `backend/requirements.txt` lists Python dependencies.
- `backend/Dockerfile` builds the backend container.

## Frontend

- `frontend/src/` contains React components and pages.
- `frontend/src/App.jsx` is the React app entry component.
- `frontend/src/services/api.js` contains API helper functions.

## API Endpoints

### Authentication

- `POST /api/register`
- `POST /api/login`
- `GET /api/profile?user_id=<id>`

### Courses

- `GET /api/courses`
- `GET /api/courses/<id>`
- `POST /api/courses`
- `PUT /api/courses/<id>`
- `DELETE /api/courses/<id>`

### Enrollment

- `POST /api/enroll`
- `GET /api/mycourses?user_id=<id>`

## Docker Compose

Run both services with:

```bash
docker compose up --build
```

Then open:
- Backend: http://localhost:5000
- Frontend: http://localhost:3000
