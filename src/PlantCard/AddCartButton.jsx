import React from 'react'
//check if cart has any items, if not set the cart to the item 
//if the cart has items, filter for the specific item 
    //if found increase item count by 1
    //else copy cart and add item to the end
export default function AddCartButton({
  plant,
  cart,
  addToCart}) {
    //check for item in cart using find
  return (
    <button onClick = {() => {
      // console.log(plant)
      addToCart(plant )

      }}>
        Add to cart 
    </button>
  )
}
