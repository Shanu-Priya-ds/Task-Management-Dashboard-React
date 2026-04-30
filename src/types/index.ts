export type TaskStatus = 'pending' | 'in-progress' | 'completed';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
    id: string;
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    dueDate: string;
}

export interface TaskFilterProps {
    onFilterChange: (filter: SearchProps) => void;
}

export interface TaskFormProps {
    addorUpdateTask: (task: Task) => boolean;
    task?: Task;//needed for edit, if no task, it's an add task
}

export interface TaskListProps {
    tasks: Task[];
    onEdit: (task: Task) => void;
    onDelete: (taskId: string) => void;
}

export interface TaskItemProps {
    task: Task;
    onEdit: (task: Task) => void;
    onDelete: (taskId: string) => void;
}

export interface TaskStatisticsProps {
    total: number;
    completed: number;
    Pending: number;
    high: number
    medium: number;
    low: number;
}

export type SearchProps = {
    status?: TaskStatus;
    priority?: TaskPriority;
    search?: string
}