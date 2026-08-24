import React from 'react';

import './PlantCard.css';

import AddCartButton from "./AddCartButton"

export default function PlantCard({
    plants,
    cart,
    addToCart,
}) {
   
// here we want to create our plant cards 

    const plantCard = plants.map((plant)=>{
        // console.log(plant);
        return(
        <li className="card" key={plant.id}>
            <p>{plant.image}</p>
            <h3>{plant.name}</h3>
            <AddCartButton 
            plant={plant} 
            addToCart = {addToCart}/>

        </li>)
    })
    
// console.log(plantCard)
  return (
        <ul> {plantCard} </ul>
  )
}
