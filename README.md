# TaskFlow Dashboard

A responsive task dashboard built with React, React Router, and plain CSS. Integrates with [JSONPlaceholder](https://jsonplaceholder.typicode.com/guide/) for mock CRUD operations.

## Tech Stack
- React (Vite)
- React Router DOM
- Plain CSS (no UI library)
- Fetch API

## Features
- List first 10 tasks (`GET /todos?_limit=10`)
- Add task (`POST /todos`) — input & button disabled while request is in flight
- Toggle complete/incomplete (`PATCH /todos/:id`) with strikethrough on completed items
- Delete task (`DELETE /todos/:id`)
- Task details page (`/tasks/:id`) — Task ID, User ID, Title, Status, placeholder Description, Back & Delete buttons
- Loading, Error (with Retry), and Empty states
- Fully responsive (mobile / tablet / desktop)

Since JSONPlaceholder is a mock API, `POST`/`PATCH`/`DELETE` calls succeed but don't persist server-side. The app updates local state optimistically so the UI reflects every change immediately.

## Getting Started

\`\`\`bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
\`\`\`

The app runs at http://localhost:5173

### Build for production
\`\`\`bash
npm run build
npm run preview
\`\`\`

## Project Structure
\`\`\`
src/
  api/todos.js             # fetch wrappers for JSONPlaceholder endpoints
  context/TaskContext.jsx  # shared task state (list, CRUD actions) via Context API
  components/              # Header, AddTaskForm, TaskList, TaskItem, StateViews
  pages/                   # Dashboard, TaskDetails
  App.jsx                  # routes
  main.jsx                 # entry point, wraps App in BrowserRouter
\`\`\`
