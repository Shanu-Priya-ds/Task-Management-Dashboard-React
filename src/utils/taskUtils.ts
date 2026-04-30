import type { SearchProps, Task } from "../types";



export  function getTasksByStatus(taskList: Task[], status:string): Task[] {
    return taskList.filter(task => task.status === status);
}

export  function getTaksByPriority(taskList:Task[], priority:string):Task[]{
    return taskList.filter(task => task.priority === priority);
}

export function getFilteredTask(taskList: Task[], filterOptions:SearchProps): Task[] {
   return taskList.filter((task)=> (filterOptions.status ? task.status === filterOptions.status : true) && 
   (filterOptions.priority ? task.priority === filterOptions.priority : true) &&
    (filterOptions.search? task.title.toLowerCase().includes(filterOptions.search.toLowerCase()) : true));
}

export function removeTaskFromList(taskList:Task[], taskIdToBeDeleted:string){
    return taskList.filter(taskItem=> taskItem.id !== taskIdToBeDeleted);
}

export function updateTaskList(taskList:Task[], taskToUpdate:Task){
    return taskList.map(task => task.id === taskToUpdate.id ? taskToUpdate : task);
}