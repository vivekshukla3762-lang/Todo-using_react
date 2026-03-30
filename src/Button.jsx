
 function handleClick(){
      console.log("hello");
 }
 function handleMouseOver(){
    console.log("BYe bro!");
 }
export default function Button(){
    return(
        <div>
            <button onClick= {handleClick}>Click me!</button>
            <p onMouseOver={handleMouseOver}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Corporis exercitationem aut qui voluptatem alias ad harum commodi ipsum! Ipsa pariatur veritatis fugit quos odit, quisquam quia reprehenderit quidem excepturi similique.</p>
            
            
        </div>

    );
}