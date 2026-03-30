import {useState} from "react" 



export default function LikeButton(){
    let [isLiked, setisLiked]= useState(false);
    let toggleButton =()=>{
        setisLiked(!isLiked);
    }

        let likestyle= {color: "red"};

    return(
        <div>
            <h3 onClick = {toggleButton}>
                {isLiked ?
                  (<i class="fa-solid fa-heart" style={likestyle}></i>)
                  :(<i className="fa-regular fa-heart"></i>)
                }
            </h3>
        </div>
    );
}