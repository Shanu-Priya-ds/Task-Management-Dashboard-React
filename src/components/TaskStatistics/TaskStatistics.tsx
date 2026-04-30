import type { TaskStatisticsProps } from "../../types";

/**
 * Displays task count statistics derived from the currently filtered list.
 *
 * Props:
 * - total: number — total tasks in the filtered view
 * - completed: number — tasks with status "completed"
 * - Pending: number — tasks with status "pending"
 * - high: number — tasks with priority "high"
 * - medium: number — tasks with priority "medium"
 * - low: number — tasks with priority "low"
 */
function TaskStatistics({total, completed, Pending, high, medium, low}: TaskStatisticsProps){
    return (<section className="border p-5 m-5 rounded-xl">
        <h2>Statistics</h2>
        <div className="flex flex-wrap gap-30">
        <div>
            <h4>Total</h4>
            <span>{total}</span>
        </div>
        <div>
            <h4>Completed</h4>
            <span>{completed}</span>
        </div>
        <div>
            <h4>Pending</h4>
            <span>{Pending}</span>
        </div>
        <div>
            <h4>High</h4>
            <span>{high}</span>
        </div>
        <div>
            <h4>Medium</h4>
            <span>{medium}</span>
        </div>
        <div>
            <h4>Low</h4>
            <span>{low}</span>
        </div>
        </div>
    </section>);
}

export default TaskStatistics;
