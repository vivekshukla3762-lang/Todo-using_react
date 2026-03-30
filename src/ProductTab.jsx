import Product from './Product.jsx';

export default function ProductTab(){
    // let styles ={display: flex, flexWrap: nowrap }
    return (
        <div >
            <Product title="Logitech Mx-Master" idx={0} />
            <Product title="Apple pencil" idx={1}/>
            <Product title="Boat bluetooth" idx={2} />
            <Product title="Zebronics Headphone" idx={3}/>
        </div>

    );
}