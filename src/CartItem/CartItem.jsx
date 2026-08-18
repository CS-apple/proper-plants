import React from 'react'
import './CartItem.css'

//need to create cart cards
export default function CartItem({cart}) {
    if(!cart) return"please select an item";
    //so cart is essentially an array of objects with a plant id and count
    //here we should receieve a plant id & name to render
    //check if plant is already in cart
    //if so update plant number, else render card for plant 
    const cartItem = cart.map((item)=>
    (
        <li></li>
    ));
  return   (
    <ul>{cartItem}</ul>
  )
}
