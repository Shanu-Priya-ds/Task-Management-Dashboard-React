import type { Task, TaskFormProps, TaskPriority, TaskStatus } from "../../types";



function TaskForm({ task: task, addorUpdateTask }: TaskFormProps) {

    let heading = "Add Task";
    if (task) {
        heading = "Edit task";
    }
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); //to prevent the default behaviour of page refresh onsubmit
       
        // retrieve the formdata from the event. 
        // Here formdata need not be in state, as this component doesnt have any UI render based on any input field
        let formData = new FormData(e.currentTarget);
       
        const newOrUpdatedTask: Task = {
            id: task?.id ?? crypto.randomUUID(),
            title: formData.get("title") as string,
            description: formData.get("description") as string,
            status: formData.get("status") as TaskStatus,
            priority: formData.get("priority") as TaskPriority,
            dueDate: formData.get("dueDate") as string,
        }
        console.log(Object.fromEntries(formData));

        addorUpdateTask(newOrUpdatedTask)// callback the parent function to add the task to the list
    }
    return (<div className="border py-5 m-5 px-20 rounded-xl">
        <h2 className="p-5">{heading}</h2>
        <form className="flex flex-col gap-3 " onSubmit={handleSubmit}>
            <input name="title" value={task && task.title} className="bg-gray-800 rounded-sm" type="text" placeholder="Task Name">{ }</input>
            <textarea name="description" value={task && task.description} placeholder="Description" rows={6} className="bg-gray-800 rounded-sm ">{ }</textarea>
            <input type="datetime-local" name="dueDate" value={task && task.dueDate} className="bg-gray-800 rounded-sm "></input>
            <div className="flex flex-col gap-1 items-start p-2">
                <div className="flex gap-10">
                    <div className="flex gap-2">
                        <label >Status</label>
                        <select name="status" value={task && task.status} className="bg-gray-800 rounded-sm p-1 text-sm" >
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>

                        </select>
                    </div>
                    <div className="flex gap-2">
                        <label>Priority</label>
                        <select name="priority" value={task && task.priority} className="bg-gray-800 rounded-sm p-1 text-sm">
                            <option value="high">High</option>
                            <option value="medium">Medium</option>
                            <option value="low">Low</option>
                        </select>
                    </div>
                </div>
            </div>
            <button type="submit" className="bg-gray-800 rounded-sm" >Submit</button>
        </form>
    </div>);
}

export default TaskForm;