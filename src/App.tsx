import './App.css'
import {Todolist} from './Todolist.tsx';
import {ChangeEvent, KeyboardEvent, useEffect, useRef, useState} from 'react';

function uuid() {
    return crypto.randomUUID()
}

const todolistsFromServer = [
    {
        id: uuid(),
        title: 'что купить',
        tasks: [
            {id: uuid(), title: 'молоко', isDone: true},
            {id: uuid(), title: 'хлеб', isDone: false},
            {id: uuid(), title: 'яйца', isDone: false},
        ]
    },
    {
        id: uuid(),
        title: 'что выучить',
        tasks: [
            {id: uuid(), title: 'HTML&CSS', isDone: true},
            {id: uuid(), title: 'JS', isDone: true},
            {id: uuid(), title: 'React', isDone: false},
        ]
    },
    {
        id: uuid(),
        title: 'тренировка',
        tasks: [
            {id: uuid(), title: 'разминка', isDone: true},
            {id: uuid(), title: 'отжимания', isDone: false},
        ]
    }
];

export type TodolistType = typeof todolistsFromServer [number]
export type TaskType = typeof todolistsFromServer [number]['tasks'][number]

function App() {
    console.log('App rendering')
    const newTodolistTaskStatusInputRef = useRef<HTMLInputElement>(null);
    const [todolists, setTodolists] = useState<null | TodolistType[]>(null)
    const [newTodolistTitle, setNewTodolistTitle] = useState('')

    useEffect(() => {
        setTimeout(() => {
            setTodolists(todolistsFromServer)
        }, 1000)
    }, [])

    const handleDeleteTodolist = (id: TodolistType['id']) => {
        if (!todolists) return;

        const newTodolistsArray = todolists.filter((tl) => tl.id !== id)
        setTodolists(newTodolistsArray)
    }

    const handleRefreshClick = () => {
        setTodolists(null)//чтобы no todolists менялся на Loading...
        setTimeout(() => {
            setTodolists(todolistsFromServer)
        }, 1000)
    }

    const handleAddTodolistClick = () => {
        if (!todolists) return;

        if(!newTodolistTaskStatusInputRef.current)  return;

            const  newTodolist: TodolistType= {
                id: uuid(),
                title: newTodolistTitle,
                tasks: [{id: uuid(), title: 'new task', isDone: newTodolistTaskStatusInputRef.current.checked}]
            }

            const newTodolists = [newTodolist, ...todolists]
            setTodolists(newTodolists)
            setNewTodolistTitle('')
            newTodolistTaskStatusInputRef.current.checked = false;//мое
    }
    const handleNewTodolistTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setNewTodolistTitle(e.currentTarget.value)
    }
    const handleNewTodolistTitleKeyUp = (e: KeyboardEvent<HTMLInputElement>) => {
        if(e.key === 'Enter') {
            handleAddTodolistClick()
        }
    }

    const changeTaskStatus = (todolistId: TodolistType['id'], taskId: TaskType['id'], status: boolean) => {
        if (!todolists) return;//дописал от чата
        const newTodolists = todolists.map(tl => tl.id !== todolistId
                ? tl
                : {
                ...tl,
                    tasks: tl.tasks.map(t => t.id !== taskId
                            ? t
                            : {...t, isDone: status}
                    )
                })
        setTodolists(newTodolists)
    }

    return (
            <>
                <h1>Todolist:</h1>
                <button onClick={handleRefreshClick}>Refresh</button>
                <hr/>
                <input value={newTodolistTitle}
                       onChange={handleNewTodolistTitleChange}
                       onKeyUp={handleNewTodolistTitleKeyUp}
                />
                <input type='checkbox' ref={newTodolistTaskStatusInputRef} />
                <button onClick={handleAddTodolistClick}>add new todolist</button>
                {false}{true}{null}{undefined}{undefined}
                <hr/>
                {!todolists && <span>Loading...</span>}
                {todolists && todolists.length === 0 && <span>No todolists</span>}
                {
                        todolists && todolists.map(tl => <div key={tl.id} style={{
                            border: '1px solid black',
                            padding: '5px',
                            margin: '3px',
                            background: 'lightyellow'
                        }}>
                            {/*<button onClick={() => handleDeleteTodolistClick(tl.id)}>delete</button>*/}
                            <Todolist todolist={tl}
                                      onDelete={handleDeleteTodolist}
                                      onTaskStatusChange={changeTaskStatus}
                            />
                        </div>)
                }
            </>
    )
}

export default App







