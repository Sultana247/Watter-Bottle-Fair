import './bottle.css';
const Bottle =({bottle, handleAddtoCart})=>{
    const {name, seller, price, stock, img}= bottle;
    
    return(
        <div className='bottle'>
            <h3>Bottle: {name}</h3>
            <img src={img} alt="" />
            <p>Price: ${price}</p>
            <button onClick={()=>handleAddtoCart(bottle)}>Add to Cart</button>
        </div>
    )
}

export default Bottle;