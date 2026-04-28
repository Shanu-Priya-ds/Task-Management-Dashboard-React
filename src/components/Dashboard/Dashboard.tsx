import type { Task } from "../../types";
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

    let taskTobeEdited:Task;
    const handleEditTask = (task:Task)=>{
        taskTobeEdited = task;
    }

    const handleDeleteTask =()=>{
        
    }

    const handleFormSubmit=(task:Task)=>{
        //check if task is already present for edit form
    }

    return (<>
        <TaskStatistics></TaskStatistics>
        <TaskForm task={taskTobeEdited} addorUpdateTask={handleFormSubmit}></TaskForm>
        <TaskFilter></TaskFilter>
        <TaskList tasks={initialTaskList} onEdit={handleEditTask} onDelete={handleDeleteTask}></TaskList>
    </>);
}

export default Dashboard;