import type { TaskListProps } from "../../types";
import TaskItem from "./TaskItem";

/**
 * Renders the list of tasks.
 *
 * Props:
 * - tasks: Task[] — array of tasks to display (pre-filtered by Dashboard)
 * - onEdit: (task: Task) => void — called when the user clicks Edit on a task
 * - onDelete: (taskId: string) => void — called when the user clicks Delete on a task
 */
function TaskList({tasks, onEdit, onDelete}: TaskListProps){
    return(<section className="border py-5 m-5 px-10 rounded-xl">
            <h2>Tasks</h2>
          {tasks.length === 0
            ? <p className="text-gray-400 text-sm p-3">No tasks found.</p>
            : tasks.map((task) => <TaskItem task={task} key={task.id}
                onEdit={onEdit} onDelete={onDelete} />)}
          </section>
          );
}

export default TaskList;
