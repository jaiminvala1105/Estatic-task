# Task Management App

A simple, modern Task Management application built with React (Vite) and Node.js (Express).

## Project Overview
This application is designed to help users organize their daily tasks. It features a clean, responsive user interface and a robust backend API.

### Key Features
- **Task Management**: Create, Read, Update, and Delete (CRUD) tasks.
- **Status Tracking**: Mark tasks as completed or active.
- **Data Persistence**: Tasks are saved to a local JSON file, ensuring data isn't lost when the server restarts.
- **Modern UI**: Built with React and styled using CSS variables and glassmorphism effects for a premium feel.

## Technical Architecture

### Backend (Node.js + Express)
- **Server**: `server.js` initializes the Express app and middleware (CORS, Body Parser).
- **API Routes**: `routes/tasks.js` handles all HTTP requests (GET, POST, PUT, DELETE).
- **Data Storage**: `data/tasks.json` acts as a lightweight, file-based database. This approach avoids the complexity of setting up a full database server (like MongoDB) for this specific assignment, while still providing persistence.

### Frontend (React + Vite)
- **Component Structure**:
    - `App.jsx`: Main container handling routing (Login vs Home).
    - `Login.jsx`: Simple authentication interface.
    - `Home.jsx`: Dashboard combining the task list and add form.
    - `TaskForm.jsx`: Form to create new tasks.
    - `TaskList.jsx` & `TaskItem.jsx`: Renders the list of tasks with interactive controls.
- **Styling**: `index.css` contains global styles and component-specific classes, utilizing CSS variables for consistent theming.

## Installation & Running

### 1. Setup Backend
Open a terminal and navigate to the `server` directory:
```bash
cd server
npm install
npm run dev
```
The server will start on `http://localhost:5000`.

### 2. Setup Frontend
Open a new terminal and navigate to the `client` directory:
```bash
cd client
npm install
npm run dev
```
The client will start on `http://localhost:5173`.

### 3. Usage
Open your browser and go to `http://localhost:5173`.
- **Login**: Enter any username and password (mock login).
- **Add Task**: Use the top form to create a task.
- **Edit/Delete**: Use the buttons on each task card.
