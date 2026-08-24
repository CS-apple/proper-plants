import React from 'react'
import './DisplayCart.css'
import CreateCartItem from './CreateCartItem';

//need to create cart cards
export default function DisplayCart({
  cart,
  addToCart,
  decriment
}) {
    if(!cart) return"please select an item";
    // console.log(cart)
  const activeCart = cart.map((cartItem)=>{
    return (
    <li key = {cartItem.id}>
      <p className="cartText"><span>{cartItem.image}</span>{cartItem.name}</p>
      <div className="change">
        <button
        onClick={(e)=>{decriment(cartItem)}}
        >-</button>

        <p>{cartItem.count}</p>
        
        <button
        onClick={(e)=>{addToCart(cartItem)}}
        >+</button>
      </div>
    </li>
    )})
  return   (
 <ul>{activeCart}</ul>
  )
}
