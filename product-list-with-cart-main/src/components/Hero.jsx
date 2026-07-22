import React from 'react';
import CardList from './CardList';
import '../styles/globals.css'
import Cart from './Cart';
import { useState } from 'react'
import ConfirmModal from "./ConfirmModal";

const Hero = () => {
    const [cart, setCart] = useState([])
    const [showConfirmation, setShowConfirmation] = useState(false);
   
  function addItem(product){
    setCart(prevCart => {
    const existingItem = prevCart.find
    (item => item.name === product.name);

    if (existingItem) {
      return prevCart.map(item =>
        item.name === product.name
          ? { ...item, count: item.count + 1 }
          : item
      );
    }

    return [...prevCart, { ...product, count: 1 }];
  })}
  function incrementItem(product) {
  addItem(product);
} 
function decrementItem(product) {
  const existingItem = cart.find(
    item => item.name === product.name
  );

  if (!existingItem) return;

  if (existingItem.count === 1) {
    setCart(prevCart =>
      prevCart.filter(item => item.name !== product.name)
    );
  } else {
    setCart(prevCart =>
      prevCart.map(item =>
        item.name === product.name
          ? { ...item, count: item.count - 1 }
          : item
      )
    );
  }
}
  function deleteItem(deleteIndex){
    setCart(prevCart => prevCart.filter((product, index) => index !== deleteIndex))
  }
  const orderTotal = cart.reduce((total, item) => {
  return total + item.price * item.count;
}, 0);

  return (
    <>
    <section className='set-flex'>
      <div>
     <h1>Desserts</h1>
        <CardList cart={cart} onAddItem={addItem} onIncrement={incrementItem}
  onDecrement={decrementItem}/>
    </div>
    <div>
        <Cart cart={cart} onDeleteItem={deleteItem}  orderTotal={orderTotal} onConfirmOrder={() => {
  console.log("Setting showConfirmation");
  setShowConfirmation(true);
}}/>
    </div>
    </section>
    <p>{showConfirmation ? "Modal Open" : "Modal Closed"}</p>
    {showConfirmation && (
  <ConfirmModal
    cart={cart}
    orderTotal={orderTotal}
    onNewOrder={() => {
      setCart([]);
      setShowConfirmation(false);
    }}
  />
)}
    </>
  );
}

export default Hero;
