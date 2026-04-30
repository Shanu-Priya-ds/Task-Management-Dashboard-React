import { useState } from "react";
import type { SearchProps, Task } from "../../types";
import TaskFilter from "../TaskFilter/TaskFilter";
import TaskForm from "../TaskForm/TaskForm";
import TaskList from "../TaskList/TaskList";
import TaskStatistics from "../TaskStatistics/TaskStatistics";

import { getTasksByStatus, getTaksByPriority, getFilteredTask, removeTaskFromList, updateTaskList, isTaskExist } from "../../utils/taskUtils"

/** Seed data loaded on first render. */
const initialTaskList: Task[] = [
    {
        id: "1",
        title: "KBA",
        description: "Knowledge based assessment on basic react",
        status: "pending",
        priority: "medium",
        dueDate: "5/29/2026"
    },
    {
        id: "2",
        title: "Task 2",
        description: "Learn React and complete the assignments",
        status: "pending",
        priority: "low",
        dueDate: "6/05/2026"
    },
    {
        id: "3",
        title: "SBA",
        description: "Create Task Management App",
        status: "pending",
        priority: "high",
        dueDate: "4/27/2026"
    }
];

/**
 * Root layout component. Owns task list state and filter state.
 * Derives the filtered view and passes it down to TaskList and TaskStatistics.
 *
 * Props: none — this is the top-level page component.
 */
function Dashboard() {

    const [taskList, setTaskList] = useState(initialTaskList);
    const [filters, setFilters] = useState<SearchProps>({});
    const [taskToBeEdited, setTaskToBeEdited] = useState<Task | undefined>(undefined);

    // Derived — recomputes on every render when taskList or filters change.
    const filteredList = getFilteredTask(taskList, filters);

    /** Sets the task to be edited, which pre-fills the TaskForm. */
    const handleEditTask = (task: Task) => {
        setTaskToBeEdited(task);
    }

    /** Removes a task from the list by id. */
    const handleDeleteTask = (taskIdToBeDeleted: string) => {
        let updatedList = removeTaskFromList(taskList, taskIdToBeDeleted);
        setTaskList(updatedList);
    }

    /**
     * Adds a new task or updates an existing one.
     * Returns false if a duplicate title is detected.
     */
    const handleFormSubmit = (task: Task): boolean => {
        if (isTaskExist(taskList, task)) {
            return false;
        }
        const isEdit = taskList.some(t => t.id === task.id);
        if (isEdit) {
            setTaskList(prevTaskList => updateTaskList(prevTaskList, task));
        } else {
            setTaskList(prevTaskList => [...prevTaskList, task]);
        }
        setTaskToBeEdited(undefined);
        return true;
    }

    /** Stores the latest filter values to trigger a re-render and recompute filteredList. */
    const handleFilter = (filter: SearchProps) => {
        setFilters(filter);
    }

    // Statistics are derived from filteredList so they reflect the active filter.
    let totalTasks = filteredList.length;
    let completedTasks = getTasksByStatus(filteredList, "completed").length;
    let pendingTasks = getTasksByStatus(filteredList, "pending").length;
    let highPriorityTasks = getTaksByPriority(filteredList, "high").length;
    let mediumPriorityTask = getTaksByPriority(filteredList, "medium").length;
    let lowPriorityTask = getTaksByPriority(filteredList, "low").length;

    return (<section>
        <h1>Task Management Dashboard</h1>
        <TaskFilter onFilterChange={handleFilter}></TaskFilter>
        <TaskStatistics total={totalTasks} completed={completedTasks}
            Pending={pendingTasks} high={highPriorityTasks}
            medium={mediumPriorityTask} low={lowPriorityTask}></TaskStatistics>
        <TaskList tasks={filteredList} onEdit={handleEditTask} onDelete={handleDeleteTask}></TaskList>
        <TaskForm task={taskToBeEdited} addorUpdateTask={handleFormSubmit}></TaskForm>
    </section>);
}


export default Dashboard;
