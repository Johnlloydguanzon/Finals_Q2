# Finals_Q2 — React Todo App (Vite + TypeScript)

## Setup & Execution

```bash
cd Finals_Q2
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

> Make sure Finals_Q1 (the backend) is running first on `http://localhost:5000`.

## Architectural Patterns

- **React Router v6**: Two routes — `/` (TodoPage) and `/about` (AboutPage), wrapped in a persistent Layout with Navbar.
- **TodoContext**: Centralizes all CRUD operations and syncs with the backend API. State is only updated *after* a successful 2xx response.
- **ThemeContext**: Global theme switching (Light / Dark / Ocean) applied via CSS custom properties.
- **useTodos Hook**: Custom hook that wraps `useContext(TodoContext)` with a safety guard.
- **react-hook-form**: Used in `AddTodoForm` and `EditTodoModal` for uncontrolled, performant form handling.
- **Immutability**: State is never mutated directly — always uses `map`, `filter`, or spread to produce new arrays.

## Technical Debt Fixes

### Bug 1 — Defective filter logic (ID vs Title mismatch)
```ts
// ❌ Before (broken): filters by title instead of id
setTodos(prev => prev.filter(t => t.title !== id))

// ✅ After (fixed): correctly filters by id
setTodos(prev => prev.filter(t => t.id !== id))
```

### Bug 2 — Defective update logic (filter used instead of map)
```ts
// ❌ Before (broken): filter removes non-matching items instead of updating
const updated = todos.filter(t => t.id === id ? { ...t, ...updates } : t)

// ✅ After (fixed): map correctly replaces the matching item
setTodos(prev => prev.map(t => (t.id === id ? updated : t)))
```

### Bug 3 — Defective reconciliation (array index used as key)
```tsx
// ❌ Before (broken): index as key causes React reconciliation bugs
{todos.map((t, index) => <li key={index}>{t.title}</li>)}

// ✅ After (fixed): stable unique GUID used as key
{todos.map(todo => <TodoItem key={todo.id} todo={todo} />)}
```
