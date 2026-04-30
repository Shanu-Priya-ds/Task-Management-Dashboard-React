import type { TaskItemProps } from "../../types";
import { getFormattedDate } from "../../utils/taskUtils";

function TaskItem({ task, onEdit, onDelete }: TaskItemProps) {

    const handleDelete = () => {
        console.log(task.id);
        onDelete(task.id);
    }

    const handleEdit = () => {
        console.log(task.id);
        onEdit(task);
    }

    let priorityClassName = ""
    if (task.priority === "low")
        priorityClassName = "text-green-500";
    else if (task.priority === "high")
        priorityClassName = "text-red-500";
    else
        priorityClassName = "text-orange-300"

    return (<div className="flex justify-between border m-3 p-4 rounded-xl">
        <div className="flex flex-col gap-3 min-w-0 mr-6">
            <h4 className="font-bold truncate text-start" title={task.title}>{task.title}</h4>
            <p className="break-words line-clamp-3 text-start" title={task.description}>{task.description}</p>
            <p className="flex gap-5 text-xs ">
                <span className={priorityClassName}>Priority: {task.priority}</span>
                <span>Due: {getFormattedDate(task.dueDate)}</span>
                <span>Status: {task.status}</span>
            </p>
        </div>
        <div className="flex gap-5 items- self-start">
            <button onClick={handleEdit}>Edit</button>
            <button onClick={handleDelete}>Delete</button>
        </div>
    </div>);
}

export default TaskItem;