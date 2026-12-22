import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App'



createRoot(document.getElementById('root')!)
        .render(<App/>)

// let intervalId: number | undefined

// function RefExample() {
//     const ref = useRef<number | undefined>(undefined)
//     const [seconds, setSeconds] = useState(1)
//
//     const handleStart = () => {
//         if(ref.current) return
//      const intervalId = setInterval(() => {
//             setSeconds((prev) => prev + 1);
//         }, 1000)
//         ref.current = intervalId
//     }
//     const handleStop = () => {
//         clearInterval(ref.current)
//         ref.current = undefined
//     }
//
//     return <div>
//         <button onClick={handleStart}>start
//         </button>
//         <button onClick={handleStop}>stop</button>
//
//
//         <hr/>
//         {seconds}
//
//     </div>
// }


// function ExampleArray() {
//     const [tasks, setTasks] = useState([1, 2, 3])
//
//     console.log('Example rendering')
//     return <div>
//         {
//             tasks.map((task, i) => <h3 key={i}>{task}</h3>)}
//         <button onClick={()=>{
//             setTasks([...tasks, Math.random()])
//         }}>inc
//         </button>
//     </div>
// }




















