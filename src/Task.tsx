import {TaskType} from './App.tsx';

type TaskProps = {
    task: TaskType,
    // todolistId: TodolistType[]
    onTaskStatusChange: (taskId: TaskType['id'], status: boolean) => void
}

export function Task(props: TaskProps) {

    return <li>
        <input type="checkbox" checked={props.task.isDone} onChange={(e)=>{
            props.onTaskStatusChange(props.task.id,e.currentTarget.checked)
        }}/> <span>{props.task.title}</span>
    </li>
}
