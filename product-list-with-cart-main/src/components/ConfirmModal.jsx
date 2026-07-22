import React from 'react';

const ConfirmModal = ({ cart, orderTotal, onNewOrder }) => {
  return (
    <>
    <div className="modal-overlay">
        <div className="confirm-modal">
    <img src="assets/images/icon-order-confirmed.svg" alt=""/>
    <div className='order-confirmed-div'><h2>Order Confirmed</h2>
    <p>We hope you enjoy your food!</p></div>

    {cart.map((item, index) => (
  <section key={index} className='confirm-order-section'>
    <div className='confirm-order-div'><div className='confirm-items'>
         <div>
      <img src={item.image.thumbnail} alt={item.name} />
    </div>

    <div>
      <p><strong>{item.name}</strong></p>
      <span className='confirm-item-span-count'><strong>{item.count}x</strong></span>
      <span className='confirm-item-span'> @ ${item.price.toFixed(2)}</span>
    </div>
    </div>
   
    <span>
      <strong>${(item.price * item.count).toFixed(2)}</strong>
    </span></div>
    
  </section>
))}
<div className='confirm-order-total'>
  <p>Order Total</p>
  <h3><strong>${orderTotal.toFixed(2)}</strong></h3>
</div>
<button onClick={onNewOrder} className='start-new-order-btn'>
  Start New Order
</button>
    </div></div>
    
</>
  );
}

export default ConfirmModal;
