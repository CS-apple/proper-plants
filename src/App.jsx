import { useState } from "react";
import  PLANTS  from "./data.js";
import PlantCard from "./PlantCard/PlantCard.jsx";
import CartItem from "./CartItem/CartItem.jsx";

console.log("working?");
//lets start by just getting our plants on the screen 


export default function App() {
  const [cart, setCart] = useState(null);

  return (<>
    <h1>Proper Plants</h1>
    <main>
      <section>
        <h2>Plants</h2>
          <PlantCard plants = {PLANTS} cart={cart, setCart} />
      </section>
      <section>
        <h2>Cart</h2>
          <CartItem cart = {cart} onCart = {(id) => setCart(id)} />
      </section>
    </main>
  </>);
}
