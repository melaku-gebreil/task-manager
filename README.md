# ✅ TaskManager — Full-Stack Task Management Application

A complete CRUD task management app built with **React.js**, **Node.js + Express.js**, and **MongoDB**.

---

## 📌 Project Overview

TaskManager lets users create, view, update, delete, and search tasks — each with a title, description, status (Pending / Completed), and due date. It is structured as a decoupled frontend + REST API backend.

**Key features:**
- View all tasks in a sortable table
- Add tasks via a modal form with validation
- Edit any field inline via modal
- Delete tasks with a confirmation dialog
- Toggle status (Pending ↔ Completed) with one click
- Search tasks by title (debounced, real-time)
- Stats bar: Total / Pending / Completed / Overdue counts
- Overdue tasks highlighted in the table
- Toast notifications for all actions

---

## 🗂 Project Structure

```
task-manager/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection (Mongoose)
│   ├── middleware/
│   │   └── errorHandler.js    # Global Express error handler
│   ├── models/
│   │   └── Task.js            # Mongoose Task schema/model
│   ├── routes/
│   │   └── tasks.js           # GET, POST, PUT, DELETE /api/tasks
│   ├── .env.example           # Environment variable template
│   ├── package.json
│   └── server.js              # Express app entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Modal.js        # Reusable accessible modal
    │   │   ├── SearchBar.js    # Debounced search input
    │   │   ├── StatsBar.js     # Summary stat cards
    │   │   ├── TaskForm.js     # Add/Edit form with validation
    │   │   └── TaskTable.js    # Tasks table with actions
    │   ├── hooks/
    │   │   └── useTasks.js     # Custom hook: all state + API calls
    │   ├── services/
    │   │   └── taskService.js  # Axios API calls
    │   ├── App.js              # Root component
    │   ├── index.js            # React entry point
    │   └── index.css           # Tailwind directives
    ├── package.json
    └── tailwind.config.js
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+
- **npm** v9+
- **MongoDB** — either:
  - [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free cloud, recommended)
  - Local MongoDB installation

---

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/task-manager.git
cd task-manager
```

---

### 2. Set up the Backend

```bash
cd backend
npm install
```

Create your `.env` file:

```bash
cp .env.example .env
```

Edit `.env` and fill in your MongoDB URI:

```env
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/taskmanager
PORT=5000
CLIENT_ORIGIN=http://localhost:3000
```

> **Security note:** Never commit `.env` to GitHub. It is already in `.gitignore`.

Start the backend server:

```bash
# Development (auto-restart on change)
npm run dev

# Production
npm start
```

The API will be available at `http://localhost:5000`.

---

### 3. Set up the Frontend

```bash
cd ../frontend
npm install
npm start
```

The React app will open at `http://localhost:3000`.

> The `"proxy": "http://localhost:5000"` in `frontend/package.json` routes all `/api/*` calls to the backend automatically during development.

---

## 🔌 API Reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint          | Description                         | Body                                     |
|--------|-------------------|-------------------------------------|------------------------------------------|
| GET    | `/tasks`          | Get all tasks                       | —                                        |
| GET    | `/tasks?search=x` | Search tasks by title               | —                                        |
| GET    | `/tasks/:id`      | Get a single task                   | —                                        |
| POST   | `/tasks`          | Create a new task                   | `{ title, description, dueDate, status? }` |
| PUT    | `/tasks/:id`      | Update a task (any field)           | `{ title?, description?, dueDate?, status? }` |
| DELETE | `/tasks/:id`      | Delete a task                       | —                                        |
| GET    | `/health`         | Health check                        | —                                        |

### Response format

All endpoints return:
```json
{
  "success": true,
  "data": { ... }
}
```

Errors:
```json
{
  "success": false,
  "message": "Error description"
}
```

---

## 🗄 Database Schema

**Collection:** `tasks`

| Field       | Type     | Required | Default   | Notes                          |
|-------------|----------|----------|-----------|--------------------------------|
| `_id`       | ObjectId | Auto     | —         | MongoDB primary key            |
| `title`     | String   | ✅       | —         | Max 200 chars                  |
| `description`| String  | ✅       | —         | Max 2000 chars                 |
| `status`    | String   | —        | "Pending" | Enum: `"Pending"`, `"Completed"` |
| `dueDate`   | Date     | ✅       | —         | ISO 8601 date                  |
| `createdAt` | Date     | Auto     | now()     | Added by `timestamps: true`    |
| `updatedAt` | Date     | Auto     | now()     | Updated on every save          |

**Indexes:**
- Text index on `title` for search
- Regular index on `status` for filtering

**Sample document:**
```json
{
  "_id": "664a1f2b3c4d5e6f7a8b9c0d",
  "title": "Prepare quarterly report",
  "description": "Compile Q2 metrics and prepare slides for the board meeting.",
  "status": "Pending",
  "dueDate": "2026-06-30T00:00:00.000Z",
  "createdAt": "2026-06-20T09:00:00.000Z",
  "updatedAt": "2026-06-20T09:00:00.000Z"
}
```

---

## 🛠 Technologies Used

| Layer     | Technology              | Purpose                              |
|-----------|-------------------------|--------------------------------------|
| Frontend  | React.js 18             | UI component library                 |
| Frontend  | Tailwind CSS 3          | Utility-first styling                |
| Frontend  | Axios                   | HTTP client for API calls            |
| Frontend  | react-toastify          | Toast notifications                  |
| Backend   | Node.js                 | JavaScript runtime                   |
| Backend   | Express.js 4            | HTTP server & routing                |
| Backend   | Mongoose 8              | MongoDB ODM (schema, validation)     |
| Database  | MongoDB                 | NoSQL document database              |
| Dev tools | nodemon                 | Auto-restart on file change          |
| Dev tools | dotenv                  | Environment variable management      |

---

## ⚡ Challenges & Solutions

| Challenge | Solution |
|---|---|
| CORS errors between React (3000) and Express (5000) | Added `cors` middleware with explicit `CLIENT_ORIGIN` env var; used CRA `proxy` for dev |
| Race conditions on rapid search typing | Debounced `fetchTasks` with `setTimeout` + cleanup in `useEffect` |
| Showing meaningful validation errors from Mongoose | Centralized `errorHandler.js` middleware maps `ValidationError` to readable messages |
| Overdue task detection | Compared `dueDate < new Date()` client-side, highlighted in red with warning icon |
| Status toggle UX | Made the status badge itself a button — one click toggles, no form needed |

---

## 📄 License

MIT — free to use and modify.
