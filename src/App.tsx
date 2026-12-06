import './App.css'
import {Todolist} from './Todolist.tsx';

function App() {
    return (
            <div className="app">
                <Todolist title={'Что купить'}/>
                <Todolist title={'Что выучить'}/>
                <Todolist title={'Что тренировать'}/>
            </div>
    )
}

export default App







