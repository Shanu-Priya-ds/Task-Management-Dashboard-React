# Task Dashboard

A React + TypeScript task management app built with Vite and Tailwind CSS.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── components/
│   ├── Dashboard/        # Root layout — owns task list and filter state
│   ├── TaskFilter/       # Status, priority, and search filter controls
│   ├── TaskForm/         # Add / Edit task form with validation
│   ├── TaskList/         # Renders the filtered list of TaskItems
│   └── TaskStatistics/   # Displays task counts from the filtered list
├── types/
│   └── index.ts          # Shared TypeScript types and interfaces
└── utils/
    └── taskUtils.ts      # Pure utility functions for filtering, CRUD, validation
```

## Component Props

### `TaskForm`
| Prop | Type | Description |
|---|---|---|
| `task` | `Task \| undefined` | If provided, form is in edit mode pre-filled with task data |
| `addorUpdateTask` | `(task: Task) => boolean` | Callback to add or update a task; returns false to signal failure |

### `TaskList`
| Prop | Type | Description |
|---|---|---|
| `tasks` | `Task[]` | Pre-filtered list of tasks to render |
| `onEdit` | `(task: Task) => void` | Called when Edit is clicked on a task |
| `onDelete` | `(taskId: string) => void` | Called when Delete is clicked on a task |

### `TaskItem`
| Prop | Type | Description |
|---|---|---|
| `task` | `Task` | Task data to display |
| `onEdit` | `(task: Task) => void` | Bubbled up from TaskList |
| `onDelete` | `(taskId: string) => void` | Bubbled up from TaskList |

### `TaskFilter`
| Prop | Type | Description |
|---|---|---|
| `onFilterChange` | `(filter: SearchProps) => void` | Called whenever status, priority, or search changes |

### `TaskStatistics`
| Prop | Type | Description |
|---|---|---|
| `total` | `number` | Total tasks in filtered view |
| `completed` | `number` | Count of completed tasks |
| `Pending` | `number` | Count of pending tasks |
| `high` | `number` | Count of high priority tasks |
| `medium` | `number` | Count of medium priority tasks |
| `low` | `number` | Count of low priority tasks |

## Key Design Decisions

- **Single source of truth**: `taskList` state lives in Dashboard; `filteredList` is derived during render — no sync issues between two list states.
- **Filter state**: `filters` state in Dashboard triggers re-renders; `TaskFilter` owns its own UI state and passes changes up via callback.
- **Due date validation**: Past dates are blocked on add. On edit, past dates are only blocked if the date was changed from the original.

## Reflection

### How I Implemented React and TypeScript Features

**React hooks used:**
- `useState` — manages task list, filter state, edit state, form fields, and inline error messages
- `useEffect` — syncs the form fields when the `task` prop changes (edit mode), and moves focus to the title input when editing
- `useRef` — holds a direct DOM reference to the title input to programmatically call `.focus()` without triggering a re-render

**TypeScript features used:**
- Interfaces and union types (`TaskStatus`, `TaskPriority`) to enforce valid values across the app
- Generic `useState<T>` to type state explicitly (e.g. `useState<SearchProps>({})`)
- `keyof` to safely index objects with dynamic keys in form and filter handlers (e.g. `newData[name as keyof TaskFormData]`)
- Optional props (`task?: Task`) to reuse `TaskForm` for both add and edit modes
- Return type annotations on callbacks (e.g. `addorUpdateTask: (task: Task) => boolean`) to communicate success/failure

---

### Challenges Encountered and How I Overcame Them

**1. Form not updating when editing a task**
The initial `useState` value is only read once on mount — changing the `task` prop did not update the form fields. Solved by adding a `useEffect` that watches `[task]` and calls `setFormData` with the new values whenever the prop changes.

**2. Filter logic returning no results**
The original filter condition checked `task.status` (always truthy) instead of `filterOptions.status`. This caused every task to be excluded when no filter was active. Fixed by inverting the guard: `!filterOptions.status || task.status === filterOptions.status`.

**3. Keeping filtered list in sync with add/edit/delete**
An earlier approach used a separate `filteredList` state, which went stale after task mutations. Solved by deriving `filteredList` as a plain variable during render — it always recomputes from the current `taskList` and `filters`, so all operations stay in sync automatically.

**4. Due date validation on edit**
Comparing `new Date()` objects with `===` always returns `false` (object reference comparison). Solved by comparing the raw date strings instead, and only blocking submission when the date was actually changed from the original.

---

### Component Composition and State Management Approach

The app follows a **top-down data flow** with Dashboard as the single owner of shared state:

```
Dashboard (taskList, filters)
├── TaskFilter     — owns its own UI state, sends filter changes up via onFilterChange
├── TaskStatistics — receives computed counts as props, purely presentational
├── TaskList       — receives filtered tasks as props
│   └── TaskItem   — purely presentational, bubbles edit/delete events up
└── TaskForm       — owns its own form field state, calls addorUpdateTask on submit
```

**Principles applied:**
- **Lift state up** — any state shared between siblings (task list, filters) lives in Dashboard
- **Derived state over duplicate state** — `filteredList` and statistics are computed during render rather than stored in additional state, avoiding sync bugs
- **Local state stays local** — form field state, due date error, and filter UI state each stay in the component that owns them
- **Callbacks for upward communication** — child components never mutate shared state directly; they call handler props passed down from Dashboard
