import {TodolistHeader} from './TodolistHeader.tsx';
import {Task} from './Task.tsx';
import {filterValueType, TodolistFilter} from './TodolistFilter.tsx';
import {TaskType, TodolistType} from './App.tsx';
import {useState} from 'react';

type TodolistProps = {
    todolist: TodolistType
    onDelete: (id: TodolistType['id']) => void
    onTaskStatusChange: (todolistId: TodolistType['id'], taskId: TaskType['id'], status: boolean) => void
}

export function Todolist(props: TodolistProps){
    const [counter, setCounter] = useState(0)
    console.log('rerendering todolist ' + props.todolist.title)
    const [filterValue, setFilterValue] = useState<filterValueType >('all')

    const handleFilterChange = (filterValue: filterValueType ) => {
        setFilterValue(filterValue)
    }

    return (
            <div>
                <TodolistHeader headerTitle={props.todolist.title} tasksCount={props.todolist.tasks.length}/>
                <button onClick={() => props.onDelete(props.todolist.id)}>delete</button>
                <span onClick={() => {
                    setCounter(counter + 1)
                }}>{counter}</span>
                <ul>
                    {props.todolist.tasks
                            .filter(t => filterValue === 'active' ? !t.isDone : filterValue === 'completed' ? t.isDone : t)
                            .map((t) =>
                            <Task key={t.id}
                                  task={t}
                                  onTaskStatusChange={(taskId: TaskType['id'], status: boolean) => {
                                      props.onTaskStatusChange(props.todolist.id, taskId, status)
                                  }}
                            />
                    )}
                </ul>
                <TodolistFilter filterValue={filterValue} onFilterChange={handleFilterChange}/>
            </div>
    )
}