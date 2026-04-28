import TaskFilter from "../TaskFilter/TaskFilter";
import TaskForm from "../TaskForm/TaskForm";
import TaskList from "../TaskList/TaskList";
import TaskStatistics from "../TaskStatistics/TaskStatistics";

function Dashboard(){
    return(<>
        <TaskStatistics></TaskStatistics>
        <TaskForm></TaskForm>
        <TaskFilter></TaskFilter>
        <TaskList></TaskList>
    </>);
}

export default Dashboard;