import React from 'react'

export default function CreateCartItem({
    cart, 
    setCart,
    count,
    setCount,
}) {
  const cartCard = cart.map((item)=>
    <li>
        <p>{item.image}</p>
        <p>{item.name}</p>
        <div>
            <button>-</button>
            <span></span>
            <button>+</button>
        </div>
    </li>
)
    return (
    <div>CreateCartItem</div>
  )
}
