import React from 'react';


const Cart = ({
  cart,
  onDeleteItem,
  orderTotal,
  onConfirmOrder,
}) => {
  
  return (
    <div className='cart'>
      { cart.length === 0 ?
       (
       <><h3>Your Cart(0)</h3>
      <img src="assets/images/illustration-empty-cart.svg" alt="" className='empty-cart'/>
      <p className='cart-p'><strong>Your added items will appear here</strong></p>
      </>) 
       : 
       (
        <>
       <>
  <h3>Your Cart ({cart.length})</h3>

  {cart.map((item, index) => (
    <div key={index} className='cart-items'>
      <div>
        <p className="itemname"><strong>{item.name}</strong></p>
      <div><span className='item-count'>{item.count}x</span>
      <span className='item-price'>  @ ${item.price.toFixed(2)}</span>
      <span>
        <strong className='item-price-total'>${(item.price * item.count).toFixed(2)}</strong>
      </span></div>
      </div>
      <div>
        <button className='remove-icon' onClick={() => onDeleteItem(index)}> <img src="assets/images/icon-remove-item.svg"/></button>
      </div>

    </div>
  ))}
  

  <div className='order-total-div'>
    <p>Order Total</p>
    <h3><strong>${orderTotal.toFixed(2)}</strong></h3>
  </div>
  <div className='carbonneutral-div'><p>
    <img src="assets/images/icon-carbon-neutral.svg" alt="" />
    This is a <strong>carbon-neutral</strong> delivery
  </p></div>
  

  <button  onClick={() =>  {
    console.log("Confirm clicked");
    onConfirmOrder();
  }} className='confirm-order-btn'>
    Confirm Order
  </button>
</>
      </>
       )}
    </div>
  );
}

export default Cart;
