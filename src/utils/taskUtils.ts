import type { SearchProps, Task } from "../types";

/** Returns tasks matching the given status. */
export function getTasksByStatus(taskList: Task[], status: string): Task[] {
    return taskList.filter(task => task.status === status);
}

/** Returns tasks matching the given priority. */
export function getTaksByPriority(taskList: Task[], priority: string): Task[] {
    return taskList.filter(task => task.priority === priority);
}

/** Filters tasks by status, priority, and title search term. Omitted filters are ignored. */
export function getFilteredTask(taskList: Task[], filterOptions: SearchProps): Task[] {
    return taskList.filter((task) => (filterOptions.status ? task.status === filterOptions.status : true) &&
        (filterOptions.priority ? task.priority === filterOptions.priority : true) &&
        (filterOptions.search ? task.title.toLowerCase().includes(filterOptions.search.toLowerCase()) : true));
}

/** Returns the list with the specified task removed. */
export function removeTaskFromList(taskList: Task[], taskIdToBeDeleted: string): Task[] {
    return taskList.filter(taskItem => taskItem.id !== taskIdToBeDeleted);
}

/** Replaces the matching task in the list by id. */
export function updateTaskList(taskList: Task[], taskToUpdate: Task): Task[] {
    return taskList.map(task => task.id === taskToUpdate.id ? taskToUpdate : task);
}

/** Returns true if another task with the same title (case-insensitive) already exists. */
export function isTaskExist(taskList: Task[], taskToUpdate: Task): boolean {
    const updatedTaskList = taskList.filter(taskItem => taskItem.id !== taskToUpdate.id &&
        taskItem.title.toLowerCase() === taskToUpdate.title.toLowerCase());
    return updatedTaskList.length > 0 ? true : false;
}

/**
 * Returns true if the due date is valid for saving.
 * For add: rejects past dates.
 * For edit: rejects past dates only if the date was changed from the original.
 */
export function isDueDateValid(dueDate: string, originalDueDate?: string): boolean {
    const isPast = dueDate && new Date(dueDate) < new Date();
    const isChanged = !originalDueDate || originalDueDate !== dueDate;
    return !(isPast && isChanged);
}

/** Formats an ISO date string into a human-readable locale string. */
export function getFormattedDate(dateString:string){
    return new Date(dateString).toLocaleTimeString("en-US",{
        year: "numeric",
        month :"short",
        day: "numeric",
        hour:"2-digit",
        minute:"2-digit"
    });
}
