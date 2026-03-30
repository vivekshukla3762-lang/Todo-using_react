import { v4 as uuidv4 } from 'uuid';
import {useState} from "react";

export  default function Todo(){   // unique key for each task (array of objects ke format mein)
    let [todo, setTodo]= useState([{task: "sample task", id: uuidv4()}]); // passing todo task as an array
    let [newTodo, setnewTodo]= useState(""); // initialize with empty task
    let updateTodo= (event)=>{
        // console.log("your todo value is updated");
        setnewTodo(event.target.value);
    }
    let addnewTask= ()=>{
        setTodo([...todo, {task: newTodo ,id: uuidv4()} ]);
    }
        let deleteTodo =(id) =>{
            setTodo(todo.filter((prevtodos) => prevtodos.id!= id));
            // console.log(id);

        }
    return (
        <div>
            <h2>Todo Task!</h2>
            <input placeholder="input your task" value={newTodo} onChange={updateTodo}></input>
            <br></br>
            <button onClick= {addnewTask}> Add Task</button>
            <br></br> <br></br> <br></br>
            <hr/>
            <h3>Your tasks</h3>
             <ul>{todo.map((tod) =>{
                return <li key ={tod.id}> 
                 <span>{tod.task}</span>
                &nbsp; &nbsp; &nbsp;
                <button onClick= {() =>deleteTodo(tod.id)}>Delete</button>
                
                </li>
                  

             })
                }
                
             </ul>
        </div>
    );
}