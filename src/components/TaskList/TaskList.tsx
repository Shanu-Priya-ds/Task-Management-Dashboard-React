import type { TaskListProps } from "../../types";
import TaskItem from "./TaskItem";

function TaskList({tasks,onEdit,onDelete}:TaskListProps){
    return(<>
          {tasks.map((task) => <TaskItem task={task} key={task.id} 
          onEdit={onEdit} onDelete={onDelete} />)}
    </>);
}

export default TaskList;