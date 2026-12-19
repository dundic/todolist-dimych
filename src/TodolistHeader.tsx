type TodolistHeaderProps = {
    headerTitle: string
    tasksCount?: number
}

export function TodolistHeader(props: TodolistHeaderProps) {

    return <>
        <h3>{props.headerTitle} ({props.tasksCount} tasks )</h3>
        <div>
            <input/>
            <button>+</button>
        </div>
    </>
}