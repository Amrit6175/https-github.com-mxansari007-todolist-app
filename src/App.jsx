import {useState} from 'react';

export function App() {

  let [tasks, setTask] = useState([]);
  let [input,setInput] = useState("");

  function updateTask(index){
      tasks[index].status = "done"
    
    const updatedTasks = tasks.map((task,i) =>{

      if(i == index){
        return {...task, status:'done'}
      }
      return task;
    })
    setTask(updatedTasks);
  }




  function deleteTask(index){

    const updatedTasks = tasks.filter((task,i)=>{return index!==i})


    setTask(updatedTasks)

  }


  return (

      <div>

        <h1>Todo List App</h1>
          <input type="text" onChange={(event)=>{setInput(event.target.value)}}  placeholder="Enter your task"/>
          <button onClick={()=>{
            setTask([...tasks,{title:input,status:'pending'}])
            console.log(tasks)
          }}>Add Task</button>

          <ul>
            {tasks.map((task,index)=><li key={index}>
              {task.title} {task.status} 
              <button onClick={()=>{
                updateTask(index)}}>done</button>
                <button onClick={()=>deleteTask(index)}>Delete</button>
              </li>)}
          </ul>
      </div>
  )
}




