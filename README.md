# Basic To-Do List

A personal task-management web application built with HTML5, CSS3, and vanilla JavaScript, offering full CRUD operations, REST API sync, and offline `localStorage` fallback.

## Features

- **Create tasks** with title and description
- **Edit tasks** via double-click or the edit button
- **Toggle completion** between pending and completed states
- **Delete tasks** individually or clear completed/all tasks in bulk
- **Filter views** across All, Pending, and Completed tasks
- **Offline mode** using `localStorage` fallback when the remote API is unreachable
- **Responsive design** tailored for desktop and mobile viewports

## Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — Gradients, transitions, and responsive media queries (500px mobile breakpoint)
- **JavaScript (ES6+)** — DOM updates, state management, and REST API integration
- **Font Awesome** — UI icons

## Project Structure

```text
ListaDeTrefasBasicas/
├── index.html      # Main HTML layout
├── styles.css      # Styling and responsiveness
├── api.js          # Application logic and API/localStorage sync
└── README.md       # Documentation
```

## Quick Start

1. Clone the repository:
   ```bash
   git clone https://github.com/deusbr/ListaDeTrefasBasicas.git
   cd ListaDeTrefasBasicas
   ```
2. Open `index.html` in a modern browser.

## API Configuration

By default, `api.js` connects to `https://task-manager-api-not39.vercel.app` with a 5-second request timeout and automatic `localStorage` fallback:

- `GET /tasks?sessionId=ID` — Fetch tasks
- `POST /tasks?sessionId=ID` — Create task
- `PUT /tasks/ID?sessionId=ID` — Update task
- `DELETE /tasks/ID?sessionId=ID` — Delete task

## Author

Emerson Almeida ([@deusbr](https://github.com/deusbr))
