# Todo List App

A simple React + Vite todo list application using Tailwind CSS and shadcn/ui components.

## Features

- Add new todos using a dialog form
- Edit existing todos with pre-filled form fields
- Change todo status via dropdown menu
- Mark todos as completed with distinct completed UI
- Delete todos from the list
- Paginate todos using `offset` and `limit`
- Search by title and filter by status
- Use a separate `mockData` file for todo data

## Technologies

- React
- Vite
- Tailwind CSS
- shadcn/ui
- Radix UI primitives
- lucide-react icons

## Project structure

- `src/App.jsx` — main application and pagination logic
- `src/components/Form.jsx` — dialog form for adding and editing todos
- `src/components/TodoItem.jsx` — todo card with dropdown status menu and actions
- `src/mockData.js` — mock todo dataset
- `src/components/ui/` — shadcn-style reusable UI components

## Run locally

```bash
npm install
npm run dev
```

Then open the local Vite URL in your browser.

## Notes

- No database persistence is implemented; all todos are stored in React state.
- Editing and status updates are reflected immediately in the UI.
