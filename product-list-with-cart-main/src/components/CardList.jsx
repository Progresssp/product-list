import Card from "./Card";
import products from "../../data.json";

const CardList = ({ cart, onAddItem, onIncrement,
  onDecrement}) => {

  return (
    <div className="card-list">
      {products.map((product) => {

        return (
          <Card
            key={product.name}
            image={product.image}
            name={product.name}
            category={product.category}
            price={product.price}
            onAddItem={onAddItem}
            cart={cart}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
          />
        );
      })}
    </div>
  );
};

export default CardList;