 import {useState} from "react";

export default function LudoBoard(){
    let [moves, setMoves]= useState({blue: 0, yellow: 0, red: 0, green:0});
    // you are passing objects in moves to reduces code length
    // you can also pass array  
        let yelstyle= {backgroundColor: "yellow"};
        function click(){
           moves.blue= moves.blue+1; 
           console.log(`moves.blue = ${moves.blue}`)
         setMoves({...moves}); // set object value through spreading prev obj , (it will create copy of past obj and create new after set new val) 
         console.log(moves); 
        }

    return(
        <div>
            <h3>Game Begins</h3>
            <div>
            <p>Blue Moves ={moves.blue}</p>
            <button style={{backgroundColor : "blue", color:"white"}} onClick= {click}>+1</button>
            <p>Yellow Moves ={moves.yellow}</p>
            <button style={yelstyle}>+1</button>
            <p>Red Moves ={moves.red}</p>
            <button style={{backgroundColor: "red", color: 'black'}}>+1</button>

            <p>Green Moves ={moves.green}</p>
            <button style= {{backgroundColor: "green"}}>+1</button>
            </div>



        </div>


    );
}