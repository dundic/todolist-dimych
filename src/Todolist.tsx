import {TodolistHeader} from './TodolistHeader.tsx';
import {Task} from './Task.tsx';
import {TodolistFilter} from './TodolistFilter.tsx';
import {TodolistType} from './App.tsx';
import {useState} from 'react';

type TodolistProps = {
    todolist: TodolistType
    onDelete: (id: TodolistType['id']) => void
}

export function Todolist(props: TodolistProps){
    const [counter, setCounter] = useState(0)
    console.log('rerendering todolist', props.todolist.title)
    console.log( counter, props.todolist.title)



    return (
            <div>
                <TodolistHeader headerTitle={props.todolist.title} tasksCount={props.todolist.tasks.length}/>
                <button onClick={() => props.onDelete(props.todolist.id)}>delete</button>
                <span onClick={() => {
                    setCounter(counter + 1)
                }}>{counter}</span>
                <ul>
                    {props.todolist.tasks.map((el) =>
                            <Task key={el.id} task={el}/>
                    )}
                </ul>
                <TodolistFilter/>
            </div>
    )
}