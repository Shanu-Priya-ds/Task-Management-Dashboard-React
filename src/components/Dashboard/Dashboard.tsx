import { useState } from "react";
import type { SearchProps, Task } from "../../types";
import TaskFilter from "../TaskFilter/TaskFilter";
import TaskForm from "../TaskForm/TaskForm";
import TaskList from "../TaskList/TaskList";
import TaskStatistics from "../TaskStatistics/TaskStatistics";

function Dashboard() {

    const initialTaskList: Task[] = [{
        id: "1",
        title: "KBA",
        description: "Knowledge based assessment on basic react",
        status: "pending",
        priority: 'medium',
        dueDate: "5/29/2026"
    },

    {
        id: "2",
        title: "Task 2",
        description: "Learn React and complete the assignments",
        status: "pending",
        priority: 'low',
        dueDate: "6/05/2026"
    },

    {
        id: "3",
        title: "SBA",
        description: "Create Task Management App",
        status: "pending",
        priority: 'high',
        dueDate: "4/27/2026"
    }];

    const [taskList, setTaskList] = useState(initialTaskList);
    const [taskToBeEdited, setTaskToBeEdited] = useState<Task | undefined>(undefined);

    //let taskTobeEdited: Task | undefined = undefined;
    const handleEditTask = (task: Task) => {
        console.log("Dashboard component: Edit Task ", task.title);
        //taskTobeEdited = task;
        setTaskToBeEdited(task);
    }

    const handleDeleteTask = (taskIdToBeDeleted:string) => {
        console.log("Dashboard handles delete task :", taskIdToBeDeleted);
        let filteredList = taskList.filter(taskItem=> taskItem.id !== taskIdToBeDeleted);
        setTaskList(filteredList);
    }

    const handleFormSubmit = (task: Task) => {
        const isEdit = taskList.some(t => t.id === task.id);
        if (isEdit) {
            setTaskList(prevTaskList => prevTaskList.map(t => t.id === task.id ? task : t));
        } else {
            setTaskList(prevTaskList => [...prevTaskList, task]);
        }
        setTaskToBeEdited(undefined);
    }

    const handleFilter = (filter: SearchProps) => {

    }

    //TODO: calculate the values
    let totalTasks = 0;
    let completedTasks = 0;
    let pendingTasks = 0;
    let highPriorityTasks = 0;
    let mediumPriorityTask = 0;
    let lowPriorityTask = 0;

    return (<section>
        <h1>Task Management Dashboard</h1>
        <TaskFilter onFilterChange={handleFilter}></TaskFilter>
        <TaskStatistics total={totalTasks} completed={completedTasks}
            Pending={pendingTasks} high={highPriorityTasks}
            medium={mediumPriorityTask} low={lowPriorityTask}></TaskStatistics>
        <TaskList tasks={taskList} onEdit={handleEditTask} onDelete={handleDeleteTask}></TaskList>
        <TaskForm task={taskToBeEdited} addorUpdateTask={handleFormSubmit}></TaskForm>
    </section>);
}


export default Dashboard;