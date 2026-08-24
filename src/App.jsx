import { useState } from "react";
import  PLANTS  from "./data.js";
import PlantCard from "./PlantCard/PlantCard.jsx";
import DisplayCart from "./Cart/DisplayCart.jsx";

// console.log("working?");
//lets start by just getting our plants on the screen 
//when add to cart button is clicked, setcart and set count for new item 
//set cart needs to take an object and add it to a copy of the original array
export default function App() {
  const [cart, setCart] = useState([]);
  const [count,] = useState(0);

function addToCart(plant){
  const inCart = cart.find((item)=> item.id===plant.id);
  //check if plant id is in cart 
  if (inCart){
    //loop through cart 
    //check if item in cart matches plant id
    //if so count = count +1
    //else, just copy the cart item 
    setCart(cart.map((item)=>{
      if(item.id === plant.id){
        return {...item,
        count: item.count + 1}
        } else {
          return item;
        }
    }))
    console.log(cart)
  }else {
    const item = {
      ...plant, 
      count: count+1}
    setCart([...cart, item]);
    }
}
//function to decrement 
//count -1 
//if count is 0 or less than 1  remove from from cart 
function decriment(plant){
      const lessItem = cart.map((item)=>{
      if(item.id === plant.id){
        return {...item,
        count: item.count - 1}
        } else {
          return item;
        }
    })
    setCart(
      lessItem.filter((item)=> item.count > 0)
    )
}


  return (<>
    <h1>Proper Plants</h1>
    <main>
      <section>
        <h2>Plants</h2>
          <PlantCard 
          plants = {PLANTS} 
          cart={cart} 
          addToCart={addToCart} 
          />
      </section>
      <section>
        <h2>Cart</h2>
          <DisplayCart 
          cart = {cart}
          addToCart={addToCart}
          decriment={decriment}  
          />
      </section>
    </main>
  </>);
}
