import React from 'react'
import './PlantCard.css'

function AddToCart(){
    // need a on click function for our button 
    //button checks cart for item id
    //if found, increase count by 1 
    //else add id to cart array with value 1
    //this should just return a plant id, name 
    //we could use the target to access the key from the li an use that to filter plants and return  
}
export default function PlantCard({plants}) {
   
// here we want to create our plant cards 

    const plantCard = plants.map((plant)=>{
        // console.log(plant);
        return(
        <li className="card" key={plant.id}>
            <p>{plant.image}</p>
            <h3>{plant.name}</h3>
            <button onClick={(e)=>{
                console.log(e.target)
                console.log("clicked "+ plant.id)
            }}>Add to card </button>
        </li>)
    })
    
console.log(plantCard)
  return (
        <ul> {plantCard} </ul>
  )
}
