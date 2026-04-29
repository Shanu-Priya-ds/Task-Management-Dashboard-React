import { useState, useEffect } from "react";
import type { Task, TaskFormProps, TaskPriority, TaskStatus } from "../../types";

interface TaskFormData{
    id: string;
    title: string;
    description: string;
    status: string;
    priority: string;
    dueDate:string;
}

function TaskForm({ task: task, addorUpdateTask }: TaskFormProps) {
    const defaultTaskObj = {
        id: "",
        title: "",
        description: "",
        status: "in-progress",
        priority: "low",
        dueDate: ""
    }
    const [formData, setFormData] = useState<TaskFormData>(defaultTaskObj);

    useEffect(() => {
        setFormData({
            id: task ? task.id : "",
            title: task ? task.title : "",
            description: task ? task.description : "",
            status: task ? task.status as string : "in-progress",
            priority: task ? task.priority as string : "low",
            dueDate: task ? task.dueDate : ""
        });
    }, [task]);

    let heading = "Add Task";
    if (task) {
        heading = "Edit task";
    }
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); //to prevent the default behaviour of page refresh onsubmit

           
        // retrieve the formdata from the event. 
        // Here formdata need not be in state, as this component doesnt have any UI render based on any input field
       // let formData = new FormData(e.currentTarget);
        let prevFormData = {...formData};

        const newOrUpdatedTask: Task = {
            id: task?.id ?? crypto.randomUUID(),
            title: formData.title as string,
            description: formData.description as string,
            status: formData.status as TaskStatus,
            priority: formData.priority as TaskPriority,
            dueDate: formData.dueDate as string,
        }
        console.log(formData);

        addorUpdateTask(newOrUpdatedTask)// callback the parent function to add the task to the list
        if(!task){
            setFormData(defaultTaskObj);
        }
    
    }


    const handleUpdateFormData =(event:React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>)=>{
        console.log(event.target);
        const {name, value} = event.target;
        const newData:TaskFormData = {...formData};
        newData[name as keyof TaskFormData] = value;
        setFormData(newData);
      
    }

// const handleChange = (event: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLTextAreaElement>) => {
//     const {name, value} = event.target
//     const newData = {...formData}
//     newData[name] = value
//     console.log(newData)
//     setFormData(newData)
// }

    return (<div className="border py-5 m-5 px-20 rounded-xl">
        <h2 className="p-5">{heading}</h2>
        <form className="flex flex-col gap-3 " onSubmit={handleSubmit}>
            <input name="title" value={formData.title} onChange={handleUpdateFormData}  className="bg-gray-800 rounded-sm" type="text" placeholder="Task Name">{ }</input>
            <textarea name="description" onChange={handleUpdateFormData}  value={formData.description} placeholder="Description" rows={6} className="bg-gray-800 rounded-sm ">{ }</textarea>
            <input type="datetime-local" name="dueDate" value={formData.dueDate} onChange={handleUpdateFormData} className="bg-gray-800 rounded-sm "></input>
            <div className="flex flex-col gap-1 items-start p-2">
                <div className="flex gap-10">
                    <div className="flex gap-2">
                        <label >Status</label>
                        <select name="status" value={formData.status} onChange={handleUpdateFormData}  className="bg-gray-800 rounded-sm p-1 text-sm" >
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>

                        </select>
                    </div>
                    <div className="flex gap-2">
                        <label>Priority</label>
                        <select name="priority" onChange={handleUpdateFormData}  value={ formData.priority} className="bg-gray-800 rounded-sm p-1 text-sm">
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