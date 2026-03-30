 
  import {useState} from "react"

//  console.log(count+1);
//  let co= [count, setCount];
    function init(){
      console.log("init is executed");
       return Math.random();
    }
    
   export default function Counter(){
     const [count, setCount] = useState(init);  // part is used for initialization
     // you can also pass function reference inside useState for initialize 

     console.log("below part is executed after click");
    let inCount = () =>{

        setCount( count => count+1); // this part is main because it actually renders function after event happening
        setCount(count => count+1); // you are using updater function like a callback (old value -> new)
        console.log(` value of count inside function ${count}`); // change count value after re- renders
        
        // setCount(25);  if state variable value becomes constant not changed after rendering then render process automatically stop even after event happening
    }
   
    return(
        <div>
         <h3>Count= {count}</h3>
         <button onClick= {inCount}>Incr Count</button>

          </div>

    );
}
