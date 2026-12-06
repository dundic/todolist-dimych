import {TodolistHeader} from './TodolistHeader.tsx';
import {Task} from './Task.tsx';
import {TodolistFilter} from './TodolistFilter.tsx';



type TodolistProps = {
    title: string
}

export function Todolist(props: TodolistProps){

    return (
                <div>
                    <TodolistHeader headerTitle={props.title}/>
                    <ul>
                        <Task/>
                        <Task/>
                        <Task/>
                        <Task/>
                        <Task/>
                        <Task/>
                    </ul>
                    <TodolistFilter/>
                </div>
    )
}