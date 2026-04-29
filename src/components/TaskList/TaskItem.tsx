import type { TaskItemProps } from "../../types";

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

    return (<div className="flex justify-between border m-5 p-5 rounded-xl">
        <div className="flex flex-col items-start gap-3">
            <h4 className="font-bold">{task.title}</h4>
            <p>{task.description}</p>
            <p className="flex gap-5 text-xs ">
                <span className={priorityClassName}>Priority: {task.priority}</span>
                <span>Due: {task.dueDate}</span>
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