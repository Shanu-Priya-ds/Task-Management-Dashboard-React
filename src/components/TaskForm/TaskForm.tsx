import type { Task, TaskFormProps, TaskPriority, TaskStatus } from "../../types";

function TaskForm({ task: task, addorUpdateTask }: TaskFormProps) {
    let title = "Add Task"
    if (task) {
        //edit
        title = "Edit task";
    } else {
        //add new task

    }
    //pass dummy data
    let newOrUpdatedTask: Task = {
        id: "1",
        title: "title 1",
        description: "",
        status: 'in-progress' as TaskStatus,
        priority: 'low' as TaskPriority,
        dueDate: "3-5-2026"
    };

    function handleAddOrUpdate() {
        addorUpdateTask(newOrUpdatedTask)// pass new data
    }
    return (<div className="border py-5 m-5 px-20 rounded-xl">
        <h2 className="p-5">{title}</h2>
        <form className="flex flex-col gap-3 ">
            <input className="bg-gray-800 rounded-sm" type="text" placeholder="Task Name">{ }</input>
            <textarea placeholder="Description" rows={6} className="bg-gray-800 rounded-sm ">{ }</textarea>
            <input type="datetime" className="bg-gray-800 rounded-sm "></input>
            <div className="flex flex-col gap-1 items-start p-2">
                <div className="flex gap-10">
                    <div className="flex gap-2">
                        <label >Status</label>
                        <select name="status" className="bg-gray-800 rounded-sm p-1 text-sm" >
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>

                        </select>
                    </div>
                    <div className="flex gap-2">
                        <label>Priority</label>
                        <select name="priority" className="bg-gray-800 rounded-sm p-1 text-sm">
                            <option value="high">High</option>
                            <option value="medium">Medium</option>
                            <option value="low">Low</option>
                        </select>
                    </div>
                </div>
            </div>
            <button type="submit" className="bg-gray-800 rounded-sm" onClick={handleAddOrUpdate}>Submit</button>
        </form>
    </div>);
}

export default TaskForm;