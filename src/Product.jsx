import './Product.css';
import Price from './Price.jsx';
export default function Product({title, idx}){
    let oldPrice= ["123", "789", "980", "658"];
    let newPrice= ["987", "1000", "1200", "890"];
    let description = [""]
    return (
        <div className= "box">
            <h4>{title}</h4>
            <p>{description[idx]}</p>
            <Price oldPrice= {oldPrice[idx]} newPrice= {newPrice[idx]}/>
        </div>

    );
}