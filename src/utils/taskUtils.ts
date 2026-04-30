import type { SearchProps, Task } from "../types";



export function getTasksByStatus(taskList: Task[], status: string): Task[] {
    return taskList.filter(task => task.status === status);
}

export function getTaksByPriority(taskList: Task[], priority: string): Task[] {
    return taskList.filter(task => task.priority === priority);
}

export function getFilteredTask(taskList: Task[], filterOptions: SearchProps): Task[] {
    return taskList.filter((task) => (filterOptions.status ? task.status === filterOptions.status : true) &&
        (filterOptions.priority ? task.priority === filterOptions.priority : true) &&
        (filterOptions.search ? task.title.toLowerCase().includes(filterOptions.search.toLowerCase()) : true));
}

export function removeTaskFromList(taskList: Task[], taskIdToBeDeleted: string): Task[] {
    return taskList.filter(taskItem => taskItem.id !== taskIdToBeDeleted);
}

export function updateTaskList(taskList: Task[], taskToUpdate: Task): Task[] {
    return taskList.map(task => task.id === taskToUpdate.id ? taskToUpdate : task);
}

export function isTaskExist(taskList: Task[], taskToUpdate: Task): boolean {
    const updatedTaskList = taskList.filter(taskItem => taskItem.id !== taskToUpdate.id &&
        taskItem.title.toLowerCase() === taskToUpdate.title.toLowerCase());
    return updatedTaskList.length > 0 ? true : false;
}

export function isDueDateValid(dueDate: string, originalDueDate?: string): boolean {
    const isPast = dueDate && new Date(dueDate) < new Date();
    const isChanged = !originalDueDate || originalDueDate !== dueDate;
    return !(isPast && isChanged);
}

export function getFormattedDate(dateString:string){//ISO date string
    return new Date(dateString).toLocaleTimeString("en-US",{
        year: "numeric",
        month :"short",
        day: "numeric",
        hour:"2-digit",
        minute:"2-digit"
    });
}