import { useEffect, useState } from "react";
import Bottle from "./Bottle";
import './bottles.css';
import {addToLS, getStoredCart} from '../utility/bottle.js';

const Bottles =()=>{
    const [bottles, setBottles]=useState([]);
    const [addtocart, setAddtoCart]=useState([]);
    useEffect(()=>{
        fetch('bottles.json')
        .then(res=>res.json())
        .then(data=>setBottles(data))

    },[])

    //load cart from local storage
    useEffect(()=>{
        
        if(bottles.length){
            const getStoredcarts = getStoredCart();
            const savedCart =[];
            for(const id of getStoredcarts){
                
                const bottle = bottles.find(bottle=> bottle.id === id);
                if(bottle){
                    savedCart.push(bottle);
                }
            }
            setAddtoCart(savedCart);
        }
    },[bottles])

    const handleAddtoCart =bottle=>{
        console.log('added to shopping cart')
        const newBottle = [...addtocart, bottle];
        setAddtoCart(newBottle);
        addToLS(bottle.id);
    }

    return(
        <div>
            <h3>Bottles Here: {bottles.length}</h3>
            <div>
                <h3>Cart: {addtocart.length}</h3>
                {
                    addtocart.map(bottle=>
                    <li className="cart-element" key={bottle.id}>{bottle.name}
                    <img className="cart-img" src={bottle.img} alt="" />
                    </li>)
                }
            </div>
           <div className="bottles-container">
             {
                bottles.map(bottle=>
                <Bottle handleAddtoCart={handleAddtoCart} key={bottle.id} bottle={bottle}></Bottle>)
            }
           </div>
        </div>
    )
}

export default Bottles;