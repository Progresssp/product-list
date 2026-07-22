

const Card = ({
  image,
  name,
  category,
  price,
  cart,
  onAddItem,
  onIncrement,
  onDecrement,
}) => {
  const cartItem = cart.find(item => item.name === name);
  const count = cartItem ? cartItem.count : 0;
    
    function Increment() {
  onIncrement({
    image,
    name,
    category,
    price,
  });
}
    function Decrement() {
  onDecrement({
    image,
    name,
    category,
    price,
  });
}
 

  return (
    <div className="item-card">
      <div className="image">
        <img src={image.desktop} alt={name} className="dessert-img" onClick={Increment} />

        { count === 0? (
         <button className="add-to-cart-btn"  onClick={() => {
    onAddItem({
      image,
      name,
      category,
      price,
      quantity: 1,
    });
  }}><img src="assets/images/icon-add-to-cart.svg" className="icon-add-to-cart" alt=""/>Add to Cart</button>
        ): (<button className="count-btn"><img src="/assets/images/icon-decrement-quantity.svg" alt="" onClick={Decrement} className="decrement-btn"/>{count}<img src="/assets/images/icon-increment-quantity.svg" alt="" onClick={Increment} className="increment-btn"/></button>)}
      </div>
      <div className="dessert-details">
        <p className="dessert-category">{category}</p>
      <p className="dessert-name">{name}</p>
      <p className="dessert-price"><strong>${price.toFixed(2)}</strong></p>
      </div>
    </div>
  );
};

export default Card;