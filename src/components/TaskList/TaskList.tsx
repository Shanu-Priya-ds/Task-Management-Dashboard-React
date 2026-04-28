import type { TaskListProps } from "../../types";
import TaskItem from "./TaskItem";

function TaskList({tasks,onEdit,onDelete}:TaskListProps){
    return(<section className="border py-5 m-5 px-20 rounded-xl">
            <h2>Tasks</h2>
          {tasks.map((task) => <TaskItem task={task} key={task.id} 
          onEdit={onEdit} onDelete={onDelete} />)}
          </section>
          );
}

export default TaskList;