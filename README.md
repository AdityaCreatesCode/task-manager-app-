# Task Manager App

A full-featured task management application built with **React.js**, **Tailwind CSS**, and **Context API**.

🔗 [Live Demo](https://your-vercel-link.vercel.app) &nbsp;|&nbsp; Built by [Aditya Singh](https://linkedin.com/in/adityasinghweb)

---

## Features

- ✅ Add, complete, edit, and delete tasks
- 🎯 Priority levels — High, Medium, Low
- 📅 Due dates with overdue detection
- 🗂 Category tagging (Development, Design, Testing, etc.)
- 🔍 Filter by status (All / Active / Completed)
- 🔌 REST API integration using custom `useFetch` hook
- 📱 Fully responsive — mobile-first design
- ⚡ Global state with `useReducer` + `Context API`

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | React.js 18 |
| Styling | Tailwind CSS |
| State Management | useReducer + Context API |
| API Integration | Fetch API + async/await (custom hook) |
| Deployment | Vercel |

---

## Project Structure

```
src/
├── components/
│   ├── Header.js        # Progress bar + stats
│   ├── AddTaskForm.js   # Controlled form with validation
│   ├── FilterBar.js     # Status + priority filters
│   ├── TaskCard.js      # Individual task with edit/delete
│   ├── TaskList.js      # Renders filtered task list
│   └── ApiInfo.js       # REST API demo with skeleton loader
├── context/
│   └── TaskContext.js   # Global state (useReducer + Context)
├── hooks/
│   └── useFetch.js      # Custom hook for REST API calls
├── App.js
└── index.js
```

---

## Getting Started

```bash
# Clone the repository
git clone https://github.com/adityasinghweb/task-manager-app.git
cd task-manager-app

# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Key Concepts Used

- **Context API + useReducer** — eliminates prop-drilling across 6 components
- **Custom useFetch hook** — reusable async data fetching with loading and error states
- **Controlled components** — form inputs fully managed by React state
- **Conditional rendering** — skeleton loaders, empty states, overdue indicators
- **Mobile-first CSS** — responsive layout across all screen sizes

---

## Deployment

Deployed on **Vercel** — push to `main` branch triggers automatic deployment.

---

*Made with ❤️ by Aditya Singh · BCA Graduate 2026*
