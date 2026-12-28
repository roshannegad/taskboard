# TaskBoard

A simple task management app built with React and FastAPI.
Create tasks, mark them as done, and delete them. Data is stored in a SQLite database.
![TaskBoard screenshot](screenshots/home.png)

## Features

- Add new tasks
- Mark tasks as done / not done
- Delete tasks
- Tasks are saved in a database, so they stay after a restart

## Tech Stack

- **Frontend:** React (Vite)
- **Backend:** Python, FastAPI
- **Database:** SQLite (via SQLModel)

## Project Structure

```
taskboard-app/
├── taskboard/          # Backend (FastAPI)
│   └── main.py
├── taskboard-react/    # Frontend (React + Vite)
│   └── src/App.jsx
└── README.md
```

## Getting Started

### Requirements

- Python 3.10+
- Node.js (LTS)

### 1. Run the backend

```
cd taskboard
pip install fastapi uvicorn sqlmodel
uvicorn main:app --reload
```

The API runs at http://127.0.0.1:8000
Interactive API docs: http://127.0.0.1:8000/docs

### 2. Run the frontend

Open a second terminal:

```
cd taskboard-react
npm install
npm run dev
```

The app runs at http://localhost:5173

> Both servers must be running at the same time.

## API Endpoints

| Method | Endpoint       | Description        |
|--------|----------------|--------------------|
| GET    | /              | Health check       |
| GET    | /tasks         | List all tasks     |
| POST   | /tasks         | Create a task      |
| PUT    | /tasks/{id}    | Update a task      |
| DELETE | /tasks/{id}    | Delete a task      |

## Future Improvements

- Task description and due date
- User login
- Deploy the app online

## Author

Ali