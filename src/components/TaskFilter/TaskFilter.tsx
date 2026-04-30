import React, { useState } from "react";
import type { SearchProps, TaskFilterProps } from "../../types";
//import { useState } from react;

function TaskFilter({onFilterChange}:TaskFilterProps){

        const [filterProps, setFilterProps] = useState<SearchProps>({
            status: undefined,
            priority: undefined,
            search: undefined
        })
        const handleFilterChange =(e:React.ChangeEvent<HTMLSelectElement>)=>{
            const {name, value} = e.target;
            let existingFilterProps = {...filterProps};
            const newValue = value==="all" ? undefined: value;
            existingFilterProps[name as keyof SearchProps] = newValue as never;
            setFilterProps(existingFilterProps);
            onFilterChange(existingFilterProps);
        }

        const handlSearchTask=(e:React.KeyboardEvent<HTMLInputElement>)=>{
            const searchText = (e.target as HTMLInputElement).value;
            console.log(`Search Text: ${searchText}`);
            let existingFilterProps = {...filterProps, search:searchText};
            setFilterProps(existingFilterProps);
            onFilterChange(existingFilterProps);
        }
     
       return <div className="flex m-5 rounded">
        <div className="flex flex-col gap-1 items-start p-2">
            <label className="text-xs">Status</label>
            <select onChange={handleFilterChange} name="status" className="bg-gray-800 rounded-sm p-1 text-xs" >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>

            </select>
        </div>
        <div  className="flex flex-col gap-1 items-start p-2">
            <label className="text-xs">Priority</label>
            <select onChange={handleFilterChange} name="priority" className="bg-gray-800 rounded-sm p-1 text-sm">
                <option value="all">All Priorities</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>

            </select>
        </div>
        <input className="bg-gray-800 rounded-sm p-1 text-sm self-end ml-auto" type="text"
         placeholder="Search for Task name" name="search" onKeyUp={handlSearchTask}></input>

    </div>
}

export default TaskFilter;