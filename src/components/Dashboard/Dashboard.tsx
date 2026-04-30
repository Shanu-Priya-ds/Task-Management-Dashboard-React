import { useState } from "react";
import type { SearchProps, Task } from "../../types";
import TaskFilter from "../TaskFilter/TaskFilter";
import TaskForm from "../TaskForm/TaskForm";
import TaskList from "../TaskList/TaskList";
import TaskStatistics from "../TaskStatistics/TaskStatistics";

import { getTasksByStatus, getTaksByPriority, getFilteredTask, removeTaskFromList, updateTaskList, isTaskExist } from "../../utils/taskUtils"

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

function Dashboard() {


    const [taskList, setTaskList] = useState(initialTaskList);
    const [filters, setFilters] = useState<SearchProps>({});
    const [taskToBeEdited, setTaskToBeEdited] = useState<Task | undefined>(undefined);

    const filteredList = getFilteredTask(taskList, filters);
    
    const handleEditTask = (task: Task) => {
        console.log("Dashboard component: Edit Task ", task.title);
        setTaskToBeEdited(task);
    }

    const handleDeleteTask = (taskIdToBeDeleted: string) => {
        console.log("Dashboard handles delete task :", taskIdToBeDeleted);
        let updatedList = removeTaskFromList(taskList, taskIdToBeDeleted);
        setTaskList(updatedList);
    }

    const handleFormSubmit = (task: Task) => {
        console.log("Inside Dashboard:FormSubmit");
        const isEdit = taskList.some(t => t.id === task.id);
        if (isTaskExist(taskList, task)) {
            console.log(`Task with title '${task.title}' already exist`);
            alert(`Task with title '${task.title}' already exist`);
            return false;
        } else {
            if (isEdit) {
                setTaskList(prevTaskList => updateTaskList(prevTaskList, task));
            } else {
                setTaskList(prevTaskList => [...prevTaskList, task]);
            }
            setTaskToBeEdited(undefined);//clear the state
            return true;
        }
    }

    const handleFilter = (filter: SearchProps) => {
        console.log(`Inside Dashboard Component: Filters: ${JSON.stringify(filter)}`)
        setFilters(filter);
    }

    //calculate the Task stats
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