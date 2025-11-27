const getStoredCart=()=>{
    const localStorageString = localStorage.getItem('cart');
    if(localStorageString){
        return JSON.parse(localStorageString);
    }
    return [];
}

const saveCarttoLS = cart=>{
    const cartStringified = JSON.stringify(cart);
    localStorage.setItem('cart', cartStringified);
}
const addToLS = id=>{
    const cart = getStoredCart();
    cart.push(id);
    saveCarttoLS(cart);


}
export {addToLS, getStoredCart}